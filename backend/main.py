import json
import time
from collections import defaultdict
from typing import Dict, List, Literal, Optional, Tuple
from fastapi import FastAPI, HTTPException, Request, status
from fastapi.middleware.cors import CORSMiddleware
from fastapi.responses import StreamingResponse
from pydantic import BaseModel, Field
from starlette.concurrency import iterate_in_threadpool

from backend.config import settings
from backend.rag import rag_service

app = FastAPI(
    title="Ritheshwaran Portfolio AI Assistant API",
    description="RAG-powered conversational API for portfolio queries using Gemini and Supabase pgvector",
    version="1.1.0"
)

# Production-ready CORS Middleware setup
# Allows local dev origins + any Vercel preview or production deployment (*.vercel.app)
app.add_middleware(
    CORSMiddleware,
    allow_origins=settings.frontend_origins,
    allow_origin_regex=r"^https?://(localhost|127\.0\.0\.1|0\.0\.0\.0)(:[0-9]+)?$|^https://.*\.vercel\.app$",
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# In-memory IP rate limiter (serverless compatible)
class IPRateLimiter:
    def __init__(self, max_requests: int = 20, window_seconds: int = 60):
        self.max_requests = max_requests
        self.window_seconds = window_seconds
        self.requests = defaultdict(list)

    def is_allowed(self, ip: str) -> bool:
        now = time.time()
        self.requests[ip] = [t for t in self.requests[ip] if now - t < self.window_seconds]
        if len(self.requests[ip]) >= self.max_requests:
            return False
        self.requests[ip].append(now)
        return True

rate_limiter = IPRateLimiter(
    max_requests=settings.RATE_LIMIT_REQUESTS,
    window_seconds=settings.RATE_LIMIT_WINDOW_SECONDS
)

# Request & Response Schemas
class ChatHistoryItem(BaseModel):
    sender: Literal["user", "assistant"]
    text: str = Field(..., min_length=1, max_length=8000)


class ChatRequest(BaseModel):
    message: str = Field(
        ...,
        min_length=1,
        max_length=1000,
        description="User question for the portfolio AI assistant"
    )
    history: List[ChatHistoryItem] = Field(
        default_factory=list,
        max_length=12,
        description="Optional recent conversation turns for follow-up context"
    )

class ChatResponse(BaseModel):
    answer: str
    sources: List[str] = []
    error: Optional[str] = None

class HealthResponse(BaseModel):
    status: str
    version: str
    vector_store: str
    ready: bool

@app.get("/health", response_model=HealthResponse)
@app.get("/api/health", response_model=HealthResponse)
def health_check():
    """Readiness probe without leaking secrets or making unnecessary external API calls."""
    is_ready = bool(settings.GEMINI_API_KEY)
    v_store = "Supabase pgvector" if settings.is_supabase_configured else "ChromaDB (Local Fallback)"
    return HealthResponse(
        status="healthy",
        version="1.1.0",
        vector_store=v_store,
        ready=is_ready
    )

def _prepare_chat_request(payload: ChatRequest, request: Request) -> Tuple[str, List[Dict[str, str]]]:
    """Apply IP rate limiting and input validation consistently across chat endpoints."""
    client_ip = request.client.host if request.client else "unknown"
    forwarded_for = request.headers.get("x-forwarded-for")
    if forwarded_for:
        client_ip = forwarded_for.split(",")[0].strip()

    if not rate_limiter.is_allowed(client_ip):
        raise HTTPException(
            status_code=status.HTTP_429_TOO_MANY_REQUESTS,
            detail="Rate limit exceeded. Please wait a moment before sending another message."
        )

    user_query = payload.message.strip()
    if not user_query:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="Message cannot be empty or contain only whitespace."
        )

    history_payload = [
        {"sender": item.sender, "text": item.text}
        for item in payload.history[-6:]
    ]
    return user_query, history_payload


@app.post("/api/chat", response_model=ChatResponse)
@app.post("/chat", response_model=ChatResponse)
async def chat(payload: ChatRequest, request: Request):
    """Chat endpoint for querying Ritheshwaran's portfolio."""
    user_query, history_payload = _prepare_chat_request(payload, request)

    try:
        if history_payload:
            result = rag_service.answer_query(user_query, history=history_payload)
        else:
            result = rag_service.answer_query(user_query)
        return ChatResponse(
            answer=result["answer"],
            sources=result.get("sources", []),
            error=result.get("error")
        )
    except Exception:
        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail="An error occurred while generating the response."
        )


def _format_sse(event: str, data: Dict) -> str:
    return f"event: {event}\ndata: {json.dumps(data, ensure_ascii=False)}\n\n"


@app.post("/api/chat/stream")
@app.post("/chat/stream")
async def chat_stream(payload: ChatRequest, request: Request):
    """Server-Sent Events (SSE) streaming chat endpoint."""
    user_query, history_payload = _prepare_chat_request(payload, request)

    async def event_generator():
        sync_stream = rag_service.stream_query(
            user_query,
            history=history_payload if history_payload else None
        )
        try:
            async for item in iterate_in_threadpool(sync_stream):
                if await request.is_disconnected():
                    break
                event_name = item.get("event", "chunk")
                event_data = item.get("data", {})
                yield _format_sse(event_name, event_data)
        except Exception as exc:
            yield _format_sse(
                "error",
                {
                    "error": str(exc),
                    "message": "An unexpected error occurred while streaming the response."
                }
            )
        finally:
            if hasattr(sync_stream, "close"):
                try:
                    sync_stream.close()
                except Exception:
                    pass

    return StreamingResponse(
        event_generator(),
        media_type="text/event-stream",
        headers={
            "Cache-Control": "no-cache, no-transform",
            "Connection": "keep-alive",
            "X-Accel-Buffering": "no",
        },
    )

if __name__ == "__main__":
    import uvicorn
    uvicorn.run("backend.main:app", host="0.0.0.0", port=8000, reload=True)
