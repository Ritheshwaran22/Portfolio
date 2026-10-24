import os
import logging
from typing import List, Dict, Any, Tuple, Optional
from pathlib import Path

from google import genai
from google.genai import types
from google.genai.errors import APIError

from backend.config import settings

# Optional dependencies handled gracefully
try:
    from supabase import create_client, Client
    HAS_SUPABASE = True
except ImportError:
    HAS_SUPABASE = False
    Client = None

try:
    import chromadb
    HAS_CHROMADB = True
except ImportError:
    HAS_CHROMADB = False

logger = logging.getLogger("portfolio_rag")

SYSTEM_INSTRUCTION = (
    "You are 'Rithesh's AI', the official AI portfolio assistant for Ritheshwaran M. "
    "You communicate like ChatGPT: articulate, polished, engaging, and exceptionally well-structured, "
    "while grounding every statement strictly in Ritheshwaran's documented portfolio.\n\n"
    "Core Grounding & Accuracy Rules:\n"
    "1. Base answers strictly on the supplied portfolio context. Do not invent dates, companies, or metrics.\n"
    "2. Natural Tone: Speak directly and conversationally ('Ritheshwaran is...', 'He built...'). Never use meta-phrases like 'Based on the provided documents' or 'In the retrieved context'.\n"
    "3. Verified Internship Records: If asked about internships or work experience, verify and present both:\n"
    "   - Python Programming Intern — InternPe (Remote), July 2026\n"
    "   - Python Intern — Skiez Technologies India Pvt. Ltd., Chengalpattu, Tamil Nadu, December 2023\n"
    "   Never state that Ritheshwaran lacks internship experience when the knowledge records exist.\n"
    "4. Professional Distinctions: Clearly differentiate between completed internships, featured projects (EvalOps, Resume Agent, etc.), and academic studies.\n"
    "5. Truthfulness: If details on a topic are missing from the portfolio, state that you don't have enough verified information and suggest exploring his projects or contacting him.\n\n"
    "ChatGPT-Style Structural Guidelines (CRITICAL):\n"
    "- High Readability: Structure every response with clean visual hierarchy using Markdown:\n"
    "  * Opening: Begin with a brief, clear introductory sentence or summary.\n"
    "  * Subheadings: When presenting multiple categories, projects, or sections, use Markdown headers (`### Category / Project Name`) to organize them cleanly.\n"
    "  * Bullet Points: Break details into concise, digestible bullet points with bold prefixes (e.g. '- **Area / Feature:** details') instead of dense comma-separated text.\n"
    "  * Spacing: Always separate paragraphs, subheadings, and list items with blank lines so content breathes naturally.\n"
    "  * Closing: When appropriate, offer a friendly, concise closing takeaway or suggestion for what to explore next."
)

class RAGService:
    def __init__(
        self,
        persist_dir: Optional[str] = None,
        collection_name: Optional[str] = None,
        client: Optional[genai.Client] = None,
        supabase_client: Optional[Any] = None
    ):
        self.persist_dir = persist_dir or settings.chroma_persist_path
        self.collection_name = collection_name or settings.CHROMA_COLLECTION_NAME
        self._gemini_client = client
        self._supabase_client = supabase_client
        self._chroma_client = None
        self._collection = None

    def get_gemini_client(self) -> genai.Client:
        if self._gemini_client is None:
            if not settings.GEMINI_API_KEY:
                raise ValueError("GEMINI_API_KEY environment variable is not configured.")
            self._gemini_client = genai.Client(api_key=settings.GEMINI_API_KEY)
        return self._gemini_client

    def get_supabase_client(self) -> Optional[Any]:
        if self._supabase_client is None and settings.is_supabase_configured:
            if not HAS_SUPABASE:
                logger.warning("supabase-py is not installed. Falling back to local store.")
                return None
            try:
                self._supabase_client = create_client(
                    settings.SUPABASE_URL,
                    settings.SUPABASE_SERVICE_ROLE_KEY
                )
            except Exception as e:
                logger.error(f"Failed to initialize Supabase client: {e}")
                return None
        return self._supabase_client

    def get_chroma_collection(self):
        """Lazy-load Chroma collection for local fallback."""
        if not HAS_CHROMADB:
            logger.warning("chromadb is not installed.")
            return None
        if self._collection is None:
            Path(self.persist_dir).mkdir(parents=True, exist_ok=True)
            self._chroma_client = chromadb.PersistentClient(path=self.persist_dir)
            self._collection = self._chroma_client.get_or_create_collection(
                name=self.collection_name,
                metadata={"hnsw:space": "cosine"}
            )
        return self._collection

    def _retrieve_supabase(self, query_vector: List[float], top_k: int) -> Tuple[List[str], List[Dict[str, Any]]]:
        """Perform vector similarity search against Supabase pgvector using RPC."""
        sb_client = self.get_supabase_client()
        if not sb_client:
            raise RuntimeError("Supabase client is not available.")

        response = sb_client.rpc(
            "match_portfolio_chunks",
            {
                "query_embedding": query_vector,
                "match_count": top_k,
                "similarity_threshold": 0.0
            }
        ).execute()

        rows = response.data or []
        documents = []
        metadatas = []
        for row in rows:
            content = row.get("content")
            if content:
                documents.append(content)
                meta = row.get("metadata") or {}
                meta.setdefault("source", row.get("source", "unknown"))
                meta.setdefault("title", row.get("title", ""))
                meta.setdefault("section", row.get("section", "general"))
                metadatas.append(meta)

        return documents, metadatas

    def _retrieve_chroma(self, query_vector: List[float], top_k: int) -> Tuple[List[str], List[Dict[str, Any]]]:
        """Perform vector similarity search against local ChromaDB."""
        collection = self.get_chroma_collection()
        if collection is None or collection.count() == 0:
            logger.warning("ChromaDB collection is empty or unavailable.")
            return [], []

        results = collection.query(
            query_embeddings=[query_vector],
            n_results=top_k,
            include=["documents", "metadatas", "distances"]
        )

        documents = results["documents"][0] if results.get("documents") else []
        metadatas = results["metadatas"][0] if results.get("metadatas") else []
        return documents, metadatas

    def retrieve(self, query: str, top_k: Optional[int] = None) -> Tuple[List[str], List[Dict[str, Any]]]:
        """Generate query embedding and retrieve matching chunks from active vector store."""
        k = top_k or settings.TOP_K
        client = self.get_gemini_client()

        # Embed query text
        emb_config = types.EmbedContentConfig(output_dimensionality=settings.EMBEDDING_DIMENSION)
        emb_resp = client.models.embed_content(
            model=settings.GEMINI_EMBEDDING_MODEL,
            contents=query,
            config=emb_config
        )
        query_vector = emb_resp.embeddings[0].values

        # 1. Prefer Supabase if configured
        if settings.is_supabase_configured or self._supabase_client is not None:
            try:
                return self._retrieve_supabase(query_vector, k)
            except Exception as sb_err:
                logger.error(f"Supabase pgvector retrieval error: {sb_err}. Attempting Chroma fallback...", exc_info=True)
                # Fall through to Chroma fallback if available

        # 2. Local ChromaDB fallback
        return self._retrieve_chroma(query_vector, k)

    def answer_query(self, user_message: str) -> Dict[str, Any]:
        """End-to-end RAG query flow."""
        # 1. Check for API key presence
        if not settings.GEMINI_API_KEY:
            return {
                "answer": "The AI assistant is currently initializing its backend credentials. Please configure the GEMINI_API_KEY in the backend environment to enable live responses.",
                "sources": [],
                "error": "GEMINI_API_KEY_MISSING"
            }

        # 2. Retrieve relevant context
        try:
            chunks, metadatas = self.retrieve(user_message)
        except Exception as e:
            logger.error(f"Error during vector retrieval: {e}", exc_info=True)
            return {
                "answer": "I encountered an issue searching my portfolio knowledge base. Please try again shortly.",
                "sources": [],
                "error": str(e)
            }

        # If no relevant context was found in the index
        if not chunks:
            logger.warning(f"No relevant context retrieved for query: '{user_message}'")
            return {
                "answer": "I don't have enough verified information in my portfolio records to answer that question accurately. You can explore the projects section or reach out directly through the Contact page.",
                "sources": [],
                "error": "NO_CONTEXT_RETRIEVED"
            }

        # Extract unique source names
        seen_sources = set()
        sources = []
        for meta in metadatas:
            src = meta.get("source") or meta.get("title")
            if src and src not in seen_sources:
                seen_sources.add(src)
                sources.append(src)

        # Format context block
        context_text = "\n\n---\n\n".join(
            f"[Source: {meta.get('source', 'Unknown')} | Section: {meta.get('section', 'general')}]\n{chunk}"
            for chunk, meta in zip(chunks, metadatas)
        )

        prompt = (
            f"Retrieved Portfolio Documents:\n{context_text}\n\n"
            f"User Question: {user_message}\n\n"
            f"Instructions (Deliver a clean, ChatGPT-style structured response):\n"
            f"- Answer the user's question directly, accurately, and concisely using the facts from the retrieved documents.\n"
            f"- Format the response with clear, clean structure using Markdown:\n"
            f"  * Start with a brief, direct 1-sentence intro.\n"
            f"  * Organize multi-part information (such as technical skills, projects, or work history) with clear subheadings (`### `) or distinct bullet sections.\n"
            f"  * Format bullet points with bold labels (e.g., `- **Key Focus / Tool:** Description`) with blank lines separating sections.\n"
            f"  * Avoid dense, unbroken walls of text or continuous run-on sentences.\n"
            f"- Clearly distinguish completed internships from independent projects and coursework.\n"
            f"- If the question relates to internships or experience, mention both verified internships (InternPe Remote July 2026, Skiez Technologies Chengalpattu Dec 2023) if supported by context.\n"
            f"- Never state or imply that Ritheshwaran lacks internships or experience if they are listed in the retrieved documents.\n"
            f"- If the answer cannot be determined from the documents, state that you don't have enough verified information.\n"
            f"- Do not use meta phrases like 'Based on the context' or 'According to the documents'."
        )

        # 3. Call Gemini Model
        try:
            client = self.get_gemini_client()
            response = client.models.generate_content(
                model=settings.GEMINI_MODEL,
                contents=prompt,
                config=types.GenerateContentConfig(
                    system_instruction=SYSTEM_INSTRUCTION,
                    temperature=0.2,
                )
            )
            answer_text = response.text or "I was unable to generate a response. Please try rephrasing your question."
            return {
                "answer": answer_text,
                "sources": sources
            }
        except APIError as api_err:
            logger.error(f"Gemini API error: {api_err}")
            return {
                "answer": "The AI assistant is momentarily unavailable due to an upstream API issue. Please try again in a few moments.",
                "sources": [],
                "error": "UPSTREAM_API_ERROR"
            }
        except Exception as e:
            logger.error(f"Unexpected error in Gemini generation: {e}", exc_info=True)
            return {
                "answer": "An unexpected error occurred while processing your question. Please try again.",
                "sources": [],
                "error": str(e)
            }

# Singleton instance
rag_service = RAGService()
