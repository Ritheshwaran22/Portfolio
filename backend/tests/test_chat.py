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

def test_chat_internship_query(client):
    with patch("backend.main.rag_service.answer_query") as mock_answer:
        mock_answer.return_value = {
            "answer": "Yes, Ritheshwaran interned as a Python Programming Intern at InternPe and Python Intern at Skiez Technologies.",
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
