import os
from pathlib import Path
from typing import List
from dotenv import load_dotenv

# Base paths
BACKEND_DIR = Path(__file__).resolve().parent
PROJECT_ROOT = BACKEND_DIR.parent
KNOWLEDGE_DIR = BACKEND_DIR / "knowledge"
DEFAULT_DATA_DIR = PROJECT_ROOT / "data" / "chroma"

# Load .env if present in backend or root
load_dotenv(BACKEND_DIR / ".env")
load_dotenv(PROJECT_ROOT / ".env")

class Settings:
    # Gemini API Settings
    GEMINI_API_KEY: str = os.getenv("GEMINI_API_KEY", "")
    GEMINI_MODEL: str = os.getenv("GEMINI_MODEL", "gemini-3.5-flash-lite")
    GEMINI_EMBEDDING_MODEL: str = os.getenv("GEMINI_EMBEDDING_MODEL", "gemini-embedding-001")
    EMBEDDING_DIMENSION: int = int(os.getenv("EMBEDDING_DIMENSION", "768"))

    # Supabase Vector Store Settings (PostgreSQL + pgvector)
    SUPABASE_URL: str = os.getenv("SUPABASE_URL", "")
    SUPABASE_SERVICE_ROLE_KEY: str = os.getenv("SUPABASE_SERVICE_ROLE_KEY", os.getenv("SUPABASE_KEY", ""))
    SUPABASE_TABLE_NAME: str = os.getenv("SUPABASE_TABLE_NAME", "portfolio_knowledge_chunks")

    @property
    def is_supabase_configured(self) -> bool:
        return bool(self.SUPABASE_URL and self.SUPABASE_SERVICE_ROLE_KEY)

    # ChromaDB Vector Store Settings (Local fallback)
    CHROMA_PERSIST_DIR: str = os.getenv("CHROMA_PERSIST_DIR", str(DEFAULT_DATA_DIR))
    CHROMA_COLLECTION_NAME: str = os.getenv("CHROMA_COLLECTION_NAME", "portfolio_knowledge_base")

    @property
    def chroma_persist_path(self) -> str:
        raw_path = self.CHROMA_PERSIST_DIR
        path_obj = Path(raw_path)
        if not path_obj.is_absolute():
            return str((PROJECT_ROOT / path_obj).resolve())
        return str(path_obj.resolve())

    # RAG Settings
    CHUNK_SIZE: int = int(os.getenv("CHUNK_SIZE", "500"))
    CHUNK_OVERLAP: int = int(os.getenv("CHUNK_OVERLAP", "100"))
    TOP_K: int = int(os.getenv("TOP_K", "4"))

    # CORS Settings
    FRONTEND_ORIGINS_RAW: str = os.getenv(
        "FRONTEND_ORIGINS",
        "http://localhost:5173,http://localhost:3000,http://127.0.0.1:5173"
    )

    # Rate Limiting Settings (requests per IP per minute)
    RATE_LIMIT_REQUESTS: int = int(os.getenv("RATE_LIMIT_REQUESTS", "20"))
    RATE_LIMIT_WINDOW_SECONDS: int = int(os.getenv("RATE_LIMIT_WINDOW_SECONDS", "60"))

    @property
    def frontend_origins(self) -> List[str]:
        origins = [orig.strip() for orig in self.FRONTEND_ORIGINS_RAW.split(",") if orig.strip()]
        return origins

settings = Settings()
