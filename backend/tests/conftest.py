import os
import pytest
import shutil
import tempfile
from fastapi.testclient import TestClient

# Set test environment
os.environ["GEMINI_API_KEY"] = "mock-test-key-12345"
os.environ["GEMINI_MODEL"] = "gemini-2.5-flash"
os.environ["GEMINI_EMBEDDING_MODEL"] = "gemini-embedding-001"
os.environ["EMBEDDING_DIMENSION"] = "768"

@pytest.fixture(scope="session")
def test_temp_dir():
    temp_dir = tempfile.mkdtemp(prefix="test_chroma_")
    yield temp_dir
    shutil.rmtree(temp_dir, ignore_errors=True)

@pytest.fixture
def client():
    from backend.main import app
    return TestClient(app)
