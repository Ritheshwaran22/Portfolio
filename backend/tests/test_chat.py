from unittest.mock import patch

def test_chat_valid_request(client):
    with patch("backend.main.rag_service.answer_query") as mock_answer:
        mock_answer.return_value = {
            "answer": "EvalOps is an LLM evaluation platform with deterministic release gates.",
            "sources": ["project_evalops.md"]
        }
        response = client.post(
            "/api/chat",
            json={"message": "Tell me about EvalOps."}
        )
        assert response.status_code == 200
        data = response.json()
        assert "EvalOps" in data["answer"]
        assert data["sources"] == ["project_evalops.md"]
        assert data.get("error") is None

def test_chat_alias_route(client):
    with patch("backend.main.rag_service.answer_query") as mock_answer:
        mock_answer.return_value = {
            "answer": "Ritheshwaran is an AI engineer and developer.",
            "sources": ["summary_and_bio.md"]
        }
        response = client.post(
            "/chat",
            json={"message": "Who is Ritheshwaran?"}
        )
        assert response.status_code == 200
        data = response.json()
        assert "Ritheshwaran" in data["answer"]

def test_chat_internship_query(client):
    with patch("backend.main.rag_service.answer_query") as mock_answer:
        mock_answer.return_value = {
            "answer": "Yes, Ritheshwaran completed internships as a Python Programming Intern at InternPe (Remote) in July 2026 and Python Intern at Skiez Technologies India Pvt. Ltd. (Chengalpattu, Tamil Nadu) in December 2023.",
            "sources": ["internships_and_experience.md"]
        }
        response = client.post(
            "/api/chat",
            json={"message": "Does Ritheshwaran have internship experience?"}
        )
        assert response.status_code == 200
        data = response.json()
        assert "InternPe" in data["answer"]
        assert "Skiez Technologies" in data["answer"]
        assert "internships_and_experience.md" in data["sources"]

def test_chat_empty_message(client):
    response = client.post(
        "/api/chat",
        json={"message": "   "}
    )
    assert response.status_code == 400
    assert "empty" in response.json()["detail"].lower()

def test_chat_blank_payload(client):
    response = client.post(
        "/api/chat",
        json={"message": ""}
    )
    assert response.status_code == 422

def test_chat_missing_message_field(client):
    response = client.post(
        "/api/chat",
        json={"wrong_field": "hello"}
    )
    assert response.status_code == 422

def test_chat_excessive_length(client):
    long_msg = "a" * 1500
    response = client.post(
        "/api/chat",
        json={"message": long_msg}
    )
    assert response.status_code == 422

def test_chat_rate_limiting(client):
    with patch("backend.main.rate_limiter.is_allowed", return_value=False):
        response = client.post(
            "/api/chat",
            json={"message": "Hello"}
        )
        assert response.status_code == 429
        assert "Rate limit exceeded" in response.json()["detail"]

def test_chat_cors_preflight_and_origin(client):
    # Test CORS preflight (OPTIONS)
    response = client.options(
        "/api/chat",
        headers={
            "Origin": "https://ritheshwaran-portfolio.vercel.app",
            "Access-Control-Request-Method": "POST",
            "Access-Control-Request-Headers": "content-type"
        }
    )
    assert response.status_code == 200
    assert response.headers.get("access-control-allow-origin") == "https://ritheshwaran-portfolio.vercel.app"

    # Test POST with Vercel preview domain regex match
    with patch("backend.main.rag_service.answer_query") as mock_answer:
        mock_answer.return_value = {"answer": "Hello!", "sources": []}
        post_resp = client.post(
            "/api/chat",
            json={"message": "Hi"},
            headers={"Origin": "https://preview-deploy-123.vercel.app"}
        )
        assert post_resp.status_code == 200
        assert post_resp.headers.get("access-control-allow-origin") == "https://preview-deploy-123.vercel.app"


def test_chat_with_history(client):
    with patch("backend.main.rag_service.answer_query") as mock_answer:
        mock_answer.return_value = {
            "answer": "EvalOps uses FastAPI, Next.js, and PostgreSQL.",
            "sources": ["project_evalops.md"]
        }
        response = client.post(
            "/api/chat",
            json={
                "message": "What tech stack does it use?",
                "history": [
                    {"sender": "user", "text": "Tell me about EvalOps"},
                    {"sender": "assistant", "text": "EvalOps is an LLM evaluation framework."}
                ]
            }
        )
        assert response.status_code == 200
        data = response.json()
        assert "FastAPI" in data["answer"]
        mock_answer.assert_called_once()
        _, kwargs = mock_answer.call_args
        assert len(kwargs["history"]) == 2


def test_chat_stream_sse(client):
    def fake_stream(query, history=None):
        yield {"event": "meta", "data": {"sources": ["project_evalops.md"]}}
        yield {"event": "chunk", "data": {"text": "EvalOps "}}
        yield {"event": "chunk", "data": {"text": "uses deterministic gates."}}
        yield {"event": "done", "data": {"sources": ["project_evalops.md"]}}

    with patch("backend.main.rag_service.stream_query", side_effect=fake_stream):
        with client.stream(
            "POST",
            "/api/chat/stream",
            json={"message": "Tell me about EvalOps."}
        ) as response:
            assert response.status_code == 200
            assert response.headers["content-type"].startswith("text/event-stream")
            body = "".join(response.iter_text())
            assert "event: meta" in body
            assert "event: chunk" in body
            assert "EvalOps " in body
            assert "uses deterministic gates." in body
            assert "event: done" in body


def test_chat_stream_rate_limit(client):
    with patch("backend.main.rate_limiter.is_allowed", return_value=False):
        response = client.post(
            "/api/chat/stream",
            json={"message": "Hello"}
        )
        assert response.status_code == 429
