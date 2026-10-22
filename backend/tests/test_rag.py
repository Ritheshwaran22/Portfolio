import pytest
from unittest.mock import MagicMock, patch
from google.genai.errors import APIError

from backend.indexer import clean_text, chunk_text, load_documents
from backend.rag import RAGService
from backend.config import KNOWLEDGE_DIR

def test_clean_text():
    dirty = "Line 1   \r\n\r\n\r\n\r\nLine 2   "
    cleaned = clean_text(dirty)
    assert cleaned == "Line 1\n\nLine 2"

def test_chunk_text():
    words = " ".join([f"word_{i}" for i in range(100)])
    chunks = chunk_text(words, chunk_size=30, overlap=10)
    assert len(chunks) > 1
    # Check that overlap exists
    assert chunks[0].split()[-10:] == chunks[1].split()[:10]

def test_load_documents():
    docs = load_documents(KNOWLEDGE_DIR)
    assert len(docs) >= 6
    filenames = [d["source"] for d in docs]
    assert "project_evalops.md" in filenames
    assert "project_resume_agent.md" in filenames
    assert "contact_and_socials.md" in filenames
    assert "internships_and_experience.md" in filenames

def test_internship_records_in_knowledge_base():
    docs = load_documents(KNOWLEDGE_DIR)
    internship_doc = next((d for d in docs if d["source"] == "internships_and_experience.md"), None)
    assert internship_doc is not None
    content = internship_doc["content"]
    # Check both verified internship companies and roles are present
    assert "InternPe" in content
    assert "Python Programming Intern" in content
    assert "July 2026" in content
    assert "Skiez Technologies" in content
    assert "Python Intern" in content
    assert "December 2023" in content
    # Ensure obsolete negative phrasing is removed
    assert "does not list any formal completed company internships" not in content

def test_rag_service_empty_chroma_fallback(test_temp_dir):
    service = RAGService(persist_dir=test_temp_dir, collection_name="empty_test_col")
    
    mock_client = MagicMock()
    service._gemini_client = mock_client

    result = service.answer_query("What is unknown project?")
    assert "verified information" in result["answer"].lower()
    assert result["sources"] == []
    assert result["error"] == "NO_CONTEXT_RETRIEVED"

def test_rag_service_with_context(test_temp_dir):
    service = RAGService(persist_dir=test_temp_dir, collection_name="populated_test_col")
    
    # Mock retrieval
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

def test_rag_service_answers_internship_query(test_temp_dir):
    service = RAGService(persist_dir=test_temp_dir, collection_name="internship_test_col")
    
    # Mock retrieval returning the canonical internship chunk
    service.retrieve = MagicMock(return_value=(
        [
            "Ritheshwaran M. has completed two professional Python engineering internships:\n"
            "1. Python Programming Intern at InternPe (July 2026)\n"
            "2. Python Intern at Skiez Technologies India Pvt. Ltd. (December 2023)"
        ],
        [{"source": "internships_and_experience.md", "title": "Work Experience and Internships", "section": "internships"}]
    ))

    mock_client = MagicMock()
    mock_resp = MagicMock()
    mock_resp.text = (
        "Yes. Ritheshwaran has internship experience as a Python Programming Intern at InternPe "
        "in July 2026 and as a Python Intern at Skiez Technologies India Pvt. Ltd. in December 2023."
    )
    mock_client.models.generate_content.return_value = mock_resp
    service._gemini_client = mock_client

    result = service.answer_query("Does Ritheshwaran have internship experience?")
    answer = result["answer"]
    assert "InternPe" in answer
    assert "Skiez Technologies" in answer
    assert "internships_and_experience.md" in result["sources"]
    assert "not completed any" not in answer.lower()

def test_reingestion_no_duplicate_records(test_temp_dir):
    from backend.indexer import index_knowledge_base
    import chromadb

    # Mock client with dynamic embeddings matching batch length
    mock_client = MagicMock()
    def mock_embed_call(model, contents):
        resp = MagicMock()
        resp.embeddings = [MagicMock(values=[0.1] * 768) for _ in contents]
        return resp
    mock_client.models.embed_content.side_effect = mock_embed_call

    col_name = "dedup_test_col"
    # First indexing run
    count1 = index_knowledge_base(
        persist_dir=test_temp_dir,
        collection_name=col_name,
        client=mock_client
    )
    assert count1 > 0

    chroma_client = chromadb.PersistentClient(path=test_temp_dir)
    col = chroma_client.get_collection(col_name)
    initial_total = col.count()
    assert initial_total == count1

    # Second indexing run (re-ingestion) without reset
    count2 = index_knowledge_base(
        persist_dir=test_temp_dir,
        collection_name=col_name,
        client=mock_client
    )
    # Total vector count in ChromaDB must remain identical, no duplicates
    assert col.count() == count2

def test_rag_service_upstream_api_error(test_temp_dir):
    service = RAGService(persist_dir=test_temp_dir, collection_name="api_err_col")
    
    service.retrieve = MagicMock(return_value=(
        ["Some context"],
        [{"source": "test.md"}]
    ))

    mock_client = MagicMock()
    mock_client.models.generate_content.side_effect = APIError(code=503, response_json={"error": "Service Unavailable"})
    service._gemini_client = mock_client

    result = service.answer_query("Test question")
    assert "upstream API issue" in result["answer"]
    assert result["error"] == "UPSTREAM_API_ERROR"

