from unittest.mock import patch
from backend.config import settings

def test_health_endpoint_basic(client):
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
    assert "SUPABASE_SERVICE_ROLE_KEY" not in str(data)

def test_api_health_alias(client):
    response = client.get("/api/health")
    assert response.status_code == 200
    assert response.json()["status"] == "healthy"

def test_health_vector_store_reporting(client):
    # When Supabase is configured
    with patch.object(settings, "SUPABASE_URL", "https://xyz.supabase.co"), \
         patch.object(settings, "SUPABASE_SERVICE_ROLE_KEY", "secret-key"):
        response = client.get("/health")
        assert response.status_code == 200
        assert response.json()["vector_store"] == "Supabase pgvector"

    # When Supabase is not configured (Chroma fallback)
    with patch.object(settings, "SUPABASE_URL", ""), \
         patch.object(settings, "SUPABASE_SERVICE_ROLE_KEY", ""):
        response = client.get("/health")
        assert response.status_code == 200
        assert response.json()["vector_store"] == "ChromaDB (Local Fallback)"

def test_health_cors_headers(client):
    response = client.get(
        "/health",
        headers={"Origin": "https://my-portfolio.vercel.app"}
    )
    assert response.status_code == 200
    assert response.headers.get("access-control-allow-origin") == "https://my-portfolio.vercel.app"
