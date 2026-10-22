def test_health_endpoint(client):
    response = client.get("/health")
    assert response.status_code == 200
    data = response.json()
    assert data["status"] == "healthy"
    assert "version" in data
    assert "vector_store" in data
    assert "ready" in data
    # Ensure no secrets or API keys are exposed
    assert "GEMINI_API_KEY" not in str(data)
    assert "mock-test-key-12345" not in str(data)
