import pytest
from unittest.mock import MagicMock, patch
from google.genai.errors import APIError

from backend.indexer import clean_text, chunk_text, load_documents, get_section_from_source
from backend.rag import RAGService
from backend.config import KNOWLEDGE_DIR, settings

def test_clean_text():
    dirty = "Line 1   \r\n\r\n\r\n\r\nLine 2   "
    cleaned = clean_text(dirty)
    assert cleaned == "Line 1\n\nLine 2"

def test_chunk_text():
    words = " ".join([f"word_{i}" for i in range(100)])
    chunks = chunk_text(words, chunk_size=30, overlap=10)
    assert len(chunks) > 1
    assert chunks[0].split()[-10:] == chunks[1].split()[:10]

def test_load_documents():
    docs = load_documents(KNOWLEDGE_DIR)
    assert len(docs) >= 8
    filenames = [d["source"] for d in docs]
    assert "project_evalops.md" in filenames
    assert "project_resume_agent.md" in filenames
    assert "contact_and_socials.md" in filenames
    assert "internships_and_experience.md" in filenames
    assert "certifications_and_achievements.md" in filenames

def test_get_section_from_source():
    assert get_section_from_source("internships_and_experience.md") == "internships"
    assert get_section_from_source("certifications_and_achievements.md") == "certifications"
    assert get_section_from_source("education_and_journey.md") == "education"
    assert get_section_from_source("project_evalops.md") == "projects"
    assert get_section_from_source("technical_skills.md") == "skills"

def test_internship_records_in_knowledge_base():
    docs = load_documents(KNOWLEDGE_DIR)
    internship_doc = next((d for d in docs if d["source"] == "internships_and_experience.md"), None)
    assert internship_doc is not None
    content = internship_doc["content"]
    # Check both verified internship records with exact details
    assert "InternPe" in content
    assert "Python Programming Intern" in content
    assert "Remote" in content
    assert "July 2026" in content
    assert "Skiez Technologies" in content
    assert "Python Intern" in content
    assert "Chengalpattu, Tamil Nadu" in content
    assert "December 2023" in content
    # Ensure no obsolete negative phrasing exists
    assert "does not list any formal completed company internships" not in content

def test_rag_missing_api_key():
    service = RAGService()
    with patch.object(settings, "GEMINI_API_KEY", ""):
        result = service.answer_query("Tell me about EvalOps")
        assert result["error"] == "GEMINI_API_KEY_MISSING"
        assert "GEMINI_API_KEY" in result["answer"]

def test_rag_service_empty_retrieval_fallback():
    service = RAGService()
    service.retrieve = MagicMock(return_value=([], []))
    service.get_gemini_client = MagicMock()

    result = service.answer_query("What is unknown quantum device?")
    assert "verified information" in result["answer"].lower()
    assert result["sources"] == []
    assert result["error"] == "NO_CONTEXT_RETRIEVED"

def test_rag_service_with_context():
    service = RAGService()
    service.retrieve = MagicMock(return_value=(
        ["EvalOps provides deterministic assertions and release gates."],
        [{"source": "project_evalops.md", "title": "Project: EvalOps"}]
    ))

    mock_client = MagicMock()
    mock_resp = MagicMock()
    mock_resp.text = "EvalOps provides deterministic assertions and automated release gates."
    mock_client.models.generate_content.return_value = mock_resp
    service._gemini_client = mock_client

    result = service.answer_query("Tell me about EvalOps.")
    assert "EvalOps" in result["answer"]
    assert "project_evalops.md" in result["sources"]
    assert result.get("error") is None

def test_rag_service_answers_internship_query():
    service = RAGService()
    service.retrieve = MagicMock(return_value=(
        [
            "Ritheshwaran M. has completed two professional Python engineering internships:\n"
            "1. Python Programming Intern — InternPe (Remote), July 2026\n"
            "2. Python Intern — Skiez Technologies India Pvt. Ltd., Chengalpattu, Tamil Nadu, December 2023"
        ],
        [{"source": "internships_and_experience.md", "title": "Work Experience and Internships", "section": "internships"}]
    ))

    mock_client = MagicMock()
    mock_resp = MagicMock()
    mock_resp.text = (
        "Yes. Ritheshwaran has completed two internships: as a Python Programming Intern at InternPe "
        "(Remote) in July 2026, and as a Python Intern at Skiez Technologies India Pvt. Ltd. "
        "(Chengalpattu, Tamil Nadu) in December 2023."
    )
    mock_client.models.generate_content.return_value = mock_resp
    service._gemini_client = mock_client

    result = service.answer_query("Does Ritheshwaran have internship experience?")
    answer = result["answer"]
    assert "InternPe" in answer
    assert "Skiez Technologies" in answer
    assert "Remote" in answer
    assert "Chengalpattu" in answer
    assert "internships_and_experience.md" in result["sources"]

def test_rag_service_supabase_retrieval():
    service = RAGService()
    
    # Mock Gemini embedding call
    mock_gemini = MagicMock()
    mock_emb_resp = MagicMock()
    mock_emb_resp.embeddings = [MagicMock(values=[0.1] * 768)]
    mock_gemini.models.embed_content.return_value = mock_emb_resp
    service._gemini_client = mock_gemini

    # Mock Supabase RPC call
    mock_sb = MagicMock()
    mock_rpc = MagicMock()
    mock_rpc.execute.return_value = MagicMock(data=[
        {
            "id": "chunk_1",
            "content": "Resume Agent utilizes Google ADK and strict anti-hallucination prompting.",
            "source": "project_resume_agent.md",
            "title": "Project: Resume Agent",
            "section": "projects",
            "metadata": {"source": "project_resume_agent.md"}
        }
    ])
    mock_sb.rpc.return_value = mock_rpc
    service._supabase_client = mock_sb

    with patch.object(settings, "SUPABASE_URL", "https://xyz.supabase.co"), \
         patch.object(settings, "SUPABASE_SERVICE_ROLE_KEY", "secret-key"):
        docs, metas = service.retrieve("Tell me about Resume Agent")
        assert len(docs) == 1
        assert "Resume Agent" in docs[0]
        assert metas[0]["source"] == "project_resume_agent.md"
        mock_sb.rpc.assert_called_once_with(
            "match_portfolio_chunks",
            {
                "query_embedding": [0.1] * 768,
                "match_count": settings.TOP_K,
                "similarity_threshold": 0.0
            }
        )

def test_rag_service_supabase_connection_error_fallback(test_temp_dir):
    """When Supabase fails, it should attempt Chroma fallback gracefully without crash."""
    service = RAGService(persist_dir=test_temp_dir, collection_name="fallback_col")

    mock_gemini = MagicMock()
    mock_emb_resp = MagicMock()
    mock_emb_resp.embeddings = [MagicMock(values=[0.1] * 768)]
    mock_gemini.models.embed_content.return_value = mock_emb_resp
    service._gemini_client = mock_gemini

    # Supabase client raises exception
    mock_sb = MagicMock()
    mock_sb.rpc.side_effect = RuntimeError("Supabase connection timeout")
    service._supabase_client = mock_sb

    with patch.object(settings, "SUPABASE_URL", "https://xyz.supabase.co"), \
         patch.object(settings, "SUPABASE_SERVICE_ROLE_KEY", "secret-key"):
        # Should not raise uncaught exception
        docs, metas = service.retrieve("What is EvalOps?")
        assert isinstance(docs, list)
        assert isinstance(metas, list)

def test_rag_service_upstream_api_error():
    service = RAGService()
    service.retrieve = MagicMock(return_value=(
        ["Some context"],
        [{"source": "test.md"}]
    ))

    mock_client = MagicMock()
    mock_client.models.generate_content.side_effect = APIError(
        code=503,
        response_json={"error": "Service Unavailable"}
    )
    service._gemini_client = mock_client

    result = service.answer_query("Hello")
    assert result["error"] == "UPSTREAM_API_ERROR"
    assert "momentarily unavailable" in result["answer"]

def test_reingestion_no_duplicate_records(test_temp_dir):
    from backend.indexer import index_knowledge_base
    import chromadb

    mock_client = MagicMock()
    def mock_embed_call(model, contents, **kwargs):
        resp = MagicMock()
        resp.embeddings = [MagicMock(values=[0.1] * 768) for _ in contents]
        return resp
    mock_client.models.embed_content.side_effect = mock_embed_call

    col_name = "dedup_test_col"
    count1 = index_knowledge_base(
        persist_dir=test_temp_dir,
        collection_name=col_name,
        client=mock_client,
        use_supabase=False
    )
    assert count1 > 0

    chroma_client = chromadb.PersistentClient(path=test_temp_dir)
    col = chroma_client.get_collection(col_name)
    assert col.count() == count1

    # Second run without reset must result in identical vector count
    count2 = index_knowledge_base(
        persist_dir=test_temp_dir,
        collection_name=col_name,
        client=mock_client,
        use_supabase=False
    )
    assert col.count() == count2

def test_embedding_768_dimensional_config():
    """Verify that both indexer and RAG query retrieval explicitly configure output_dimensionality=768."""
    from backend.indexer import generate_embeddings_batch
    from google.genai import types

    # 1. Test indexer embedding batch call
    mock_indexer_client = MagicMock()
    mock_resp = MagicMock()
    mock_resp.embeddings = [MagicMock(values=[0.1] * 768)]
    mock_indexer_client.models.embed_content.return_value = mock_resp

    generate_embeddings_batch(
        client=mock_indexer_client,
        texts=["Sample text chunk"],
        model="gemini-embedding-001",
        output_dimensionality=768
    )

    mock_indexer_client.models.embed_content.assert_called_once()
    _, kwargs = mock_indexer_client.models.embed_content.call_args
    assert kwargs["model"] == "gemini-embedding-001"
    assert kwargs["contents"] == ["Sample text chunk"]
    assert isinstance(kwargs["config"], types.EmbedContentConfig)
    assert kwargs["config"].output_dimensionality == 768

    # 2. Test RAG service query embedding call
    service = RAGService()
    mock_rag_client = MagicMock()
    mock_rag_client.models.embed_content.return_value = mock_resp
    service._gemini_client = mock_rag_client
    service._retrieve_chroma = MagicMock(return_value=(["doc"], [{"source": "test.md"}]))

    service.retrieve("What is Ritheshwaran's background?")
    mock_rag_client.models.embed_content.assert_called_once()
    _, rag_kwargs = mock_rag_client.models.embed_content.call_args
    assert rag_kwargs["model"] == "gemini-embedding-001"
    assert rag_kwargs["contents"] == "What is Ritheshwaran's background?"
    assert isinstance(rag_kwargs["config"], types.EmbedContentConfig)
    assert rag_kwargs["config"].output_dimensionality == 768


def test_chunk_text_preserves_markdown_newlines():
    md_doc = "\n".join([f"- **Item {i}:** " + " ".join(["detail"] * 12) for i in range(10)])
    chunks = chunk_text(md_doc, chunk_size=50, overlap=15)
    assert len(chunks) > 1
    assert "\n" in chunks[0]


def test_rag_chroma_dimension_mismatch_falls_back_to_local_knowledge(test_temp_dir):
    service = RAGService(persist_dir=test_temp_dir, collection_name="dim_mismatch_col")

    mock_gemini = MagicMock()
    mock_emb_resp = MagicMock()
    mock_emb_resp.embeddings = [MagicMock(values=[0.1] * 768)]
    mock_gemini.models.embed_content.return_value = mock_emb_resp
    service._gemini_client = mock_gemini

    # Simulate Chroma throwing dimension mismatch InvalidArgumentError
    service._retrieve_chroma = MagicMock(return_value=([], []))

    with patch.object(settings, "SUPABASE_URL", ""), \
         patch.object(settings, "SUPABASE_SERVICE_ROLE_KEY", ""):
        docs, metas = service.retrieve("Tell me about EvalOps")
        assert len(docs) >= 1
        assert any("EvalOps" in d for d in docs)
        assert any(m.get("source") == "project_evalops.md" for m in metas)


def test_rag_greeting_response():
    service = RAGService()
    service.retrieve = MagicMock(return_value=([], []))
    with patch.object(settings, "GEMINI_API_KEY", "mock-key"):
        res = service.answer_query("hi")
        assert "Rithesh's AI" in res["answer"]
        assert res.get("error") is None


def test_rag_followup_history_expands_retrieval():
    service = RAGService()
    service.retrieve = MagicMock(return_value=(
        ["EvalOps uses Python, FastAPI, Next.js, PostgreSQL, Docker, CI/CD."],
        [{"source": "project_evalops.md", "section": "projects"}]
    ))

    mock_client = MagicMock()
    mock_resp = MagicMock()
    mock_resp.text = "EvalOps uses Python, FastAPI, Next.js, PostgreSQL, Docker, and CI/CD."
    mock_client.models.generate_content.return_value = mock_resp
    service._gemini_client = mock_client

    history = [
        {"sender": "user", "text": "Tell me about EvalOps"},
        {"sender": "assistant", "text": "EvalOps is an LLM evaluation platform."}
    ]
    with patch.object(settings, "GEMINI_API_KEY", "mock-key"):
        res = service.answer_query("What tech stack does it use?", history=history)
        assert "FastAPI" in res["answer"]
        retrieval_arg = service.retrieve.call_args[0][0]
        assert "EvalOps" in retrieval_arg


def test_new_projects_in_knowledge_base():
    docs = load_documents(KNOWLEDGE_DIR)
    filenames = [d["source"] for d in docs]
    assert "project_agentcore.md" in filenames
    assert "project_contextflow.md" in filenames
    assert "project_cariesguard_ai.md" in filenames

    agentcore_doc = next(d for d in docs if d["source"] == "project_agentcore.md")
    assert "LangGraph" in agentcore_doc["content"]
    assert "PostgreSQL" in agentcore_doc["content"]
    assert "does not connect to payment gateways or process real payments" in agentcore_doc["content"].lower()

    contextflow_doc = next(d for d in docs if d["source"] == "project_contextflow.md")
    assert "Cross-Encoder" in contextflow_doc["content"]
    assert "lost-in-the-middle" in contextflow_doc["content"].lower()
    assert "FastAPI" in contextflow_doc["content"]

    caries_doc = next(d for d in docs if d["source"] == "project_cariesguard_ai.md")
    assert "NHANES 2017–18" in caries_doc["content"]
    assert "Logistic Regression" in caries_doc["content"]
    assert "Streamlit" in caries_doc["content"]

    overview_doc = next(d for d in docs if d["source"] == "projects_overview.md")
    assert "1. **AgentCore" in overview_doc["content"]
    assert "2. **ContextFlow**" in overview_doc["content"]
    assert "3. **EvalOps**" in overview_doc["content"]
    assert "4. **CariesGuard AI**" in overview_doc["content"]
    assert "5. **Food Flow**" in overview_doc["content"]


def test_rag_retrieves_contextflow_and_stock_prediction(test_temp_dir):
    service = RAGService(persist_dir=test_temp_dir, collection_name="new_proj_fallback_col")

    mock_gemini = MagicMock()
    mock_emb_resp = MagicMock()
    mock_emb_resp.embeddings = [MagicMock(values=[0.1] * 768)]
    mock_gemini.models.embed_content.return_value = mock_emb_resp
    service._gemini_client = mock_gemini
    service._retrieve_chroma = MagicMock(return_value=([], []))

    with patch.object(settings, "SUPABASE_URL", ""), \
         patch.object(settings, "SUPABASE_SERVICE_ROLE_KEY", ""):
        docs_cf, metas_cf = service.retrieve("What is the lost-in-the-middle problem in ContextFlow?")
        assert any(m.get("source") == "project_contextflow.md" for m in metas_cf)
        assert any("Cross-Encoder" in d for d in docs_cf)

        docs_st, metas_st = service.retrieve("How does the BiLSTM stock prediction project work?")
        assert any(m.get("source") == "project_stock_market_prediction.md" for m in metas_st)
        assert any("yfinance" in d for d in docs_st)

        docs_cmp, metas_cmp = service.retrieve("What is the difference between EvalOps and ContextFlow?")
        cmp_sources = {m.get("source") for m in metas_cmp}
        assert "project_evalops.md" in cmp_sources
        assert "project_contextflow.md" in cmp_sources


def test_rag_stream_query_emits_chunks_incrementally():
    service = RAGService()
    service.retrieve = MagicMock(return_value=(
        ["EvalOps provides deterministic release gates."],
        [{"source": "project_evalops.md", "section": "projects"}]
    ))

    mock_client = MagicMock()
    mock_client.models.generate_content_stream.return_value = iter([
        MagicMock(text="EvalOps "),
        MagicMock(text="uses deterministic "),
        MagicMock(text="release gates.")
    ])
    service._gemini_client = mock_client

    with patch.object(settings, "GEMINI_API_KEY", "mock-key"):
        events = list(service.stream_query("Tell me about EvalOps."))
        assert events[0] == {"event": "meta", "data": {"sources": ["project_evalops.md"]}}
        chunks = [e["data"]["text"] for e in events if e["event"] == "chunk"]
        assert chunks == ["EvalOps ", "uses deterministic ", "release gates."]
        assert events[-1] == {"event": "done", "data": {"sources": ["project_evalops.md"]}}



