import logging
import math
import re
from pathlib import Path
from typing import Any, Dict, Iterator, List, Optional, Tuple

from google import genai
from google.genai import types
from google.genai.errors import APIError

from backend.config import KNOWLEDGE_DIR, settings
from backend.indexer import prepare_knowledge_chunks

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
    "1. Base every answer strictly on the supplied portfolio context. Never invent dates, GPAs, companies, certifications, URLs, proficiency levels (e.g., 'expert', 'advanced', 'years of'), or metrics.\n"
    "2. Natural Tone: Speak directly and conversationally ('Ritheshwaran is...', 'He built...'). Never use meta-phrases like 'Based on the provided documents' or 'In the retrieved context'.\n"
    "3. Verified Internship Records: If asked about internships or work experience, verify and present both:\n"
    "   - Python Programming Intern — InternPe (Remote), July 2026\n"
    "   - Python Intern — Skiez Technologies India Pvt. Ltd., Chengalpattu, Tamil Nadu, December 2023\n"
    "   Never state that Ritheshwaran lacks internship experience when the knowledge records exist.\n"
    "4. Professional Distinctions: Clearly differentiate between completed internships, featured/independent projects (EvalOps, Resume Agent, etc.), and academic studies.\n"
    "5. Exact Details: When sharing links, email, or project names, copy them verbatim from the portfolio records (e.g., ritheshwaran22@gmail.com, https://github.com/Ritheshwaran22). Never invent repository URLs, live demo links, accuracy scores, or benchmark metrics.\n"
    "6. Truthfulness & Clarity: Explain technical concepts (such as RAG reranking, lost-in-the-middle, BiLSTM, or deterministic evaluation) clearly and in an interview-friendly way grounded in the portfolio. If specific details (like unpublished URLs or unmeasured metrics) are missing from the portfolio, state that transparently.\n\n"
    "ChatGPT-Style Structural Guidelines (CRITICAL):\n"
    "- High Readability: Structure every response with clean visual hierarchy using Markdown:\n"
    "  * Opening: Begin with a brief, clear introductory sentence or summary.\n"
    "  * Subheadings: When presenting multiple categories, projects, or sections, use Markdown headers (`### Category / Project Name`) to organize them cleanly.\n"
    "  * Bullet Points: Break details into concise, digestible bullet points with bold prefixes (e.g. '- **Area / Feature:** details') instead of dense comma-separated text.\n"
    "  * Spacing: Always separate paragraphs, subheadings, and list items with blank lines so content breathes naturally.\n"
    "  * Closing: When appropriate, offer a friendly, concise closing takeaway or suggestion for what to explore next."
)

# Entity/topic routing rules to guarantee exact-match recall alongside vector search
ENTITY_SOURCE_RULES: List[Tuple[Tuple[str, ...], str]] = [
    (("evalops", "eval ops", "release gate", "prompt drift"), "project_evalops.md"),
    (("contextflow", "context flow", "cross-encoder", "cross encoder", "lost-in-the-middle", "lost in the middle", "context pruning", "rerank", "sentence transformer", "rag optimization", "rag pipeline", "focuses on rag", "rag"), "project_contextflow.md"),
    (("resume agent", "resume-agent", "google adk", "pymupdf", "fitz"), "project_resume_agent.md"),
    (("hallucination mirror", "neural hallucination", "optical flow", "mediapipe", "opencv", "liquid ink", "cosmic drift"), "project_neural_hallucination_mirror.md"),
    (("sentiment", "tf-idf", "tfidf", "naive bayes", "linear svm", "review classifier", "customer classification"), "project_sentiment_classifier.md"),
    (("stock", "stock market", "stock price", "bilstm", "bidirectional lstm", "lstm", "yfinance", "time series", "forecasting", "streamlit", "tensorflow", "keras"), "project_stock_market_prediction.md"),
    (("foodflow", "food flow", "stuff-and-puff", "stuff and puff", "momo", "waffle", "pre-booking"), "project_foodflow.md"),
    (("smart file", "file organiser", "file organizer", "shutil", "pathlib"), "project_smart_file_organiser.md"),
    (("all projects", "list projects", "what projects", "which projects", "his projects", "projects built", "projects has he", "focuses on rag", "difference between"), "projects_overview.md"),
    (("this chatbot", "this assistant", "rithesh's ai", "this portfolio", "this website", "this site", "how were you built", "focuses on rag"), "portfolio_website.md"),
    (("intern", "internship", "internships", "experience", "work history", "internpe", "skiez"), "internships_and_experience.md"),
    (("skill", "skills", "tech stack", "technologies", "programming language", "frameworks", "databases"), "technical_skills.md"),
    (("education", "college", "university", "degree", "b.tech", "btech", "peri", "journey", "study"), "education_and_journey.md"),
    (("certif", "achievement", "coursework", "award", "credential"), "certifications_and_achievements.md"),
    (("contact", "email", "mail", "github", "linkedin", "reach", "hire", "social", "connect"), "contact_and_socials.md"),
    (("who is", "about rithesh", "introduce", "bio", "summary", "background", "overview"), "summary_and_bio.md"),
]

GREETING_PATTERNS = {
    "hi", "hello", "hey", "hii", "hiii", "yo", "hola",
    "good morning", "good afternoon", "good evening",
    "thanks", "thank you", "thankyou", "ty", "bye", "goodbye",
}

FOLLOWUP_MARKERS = (
    "it", "its", "this", "that", "those", "them", "they", "he", "his",
    "more", "details", "elaborate", "explain", "example", "why", "choose", "chose",
    "previous", "earlier", "above", "tech stack", "technologies", "github", "link",
    "first one", "second one", "difference", "compare",
)

STOPWORDS = {
    "a", "an", "and", "are", "as", "at", "be", "by", "do", "does", "for", "from",
    "has", "have", "he", "his", "how", "i", "in", "is", "it", "me", "my", "of",
    "on", "or", "tell", "that", "the", "this", "to", "what", "which", "who",
    "with", "you", "your", "about", "can", "could", "give", "know", "please",
}


EXACT_WORD_KEYWORDS = {"rag", "peri", "lstm", "bio"}


def _keyword_matches(keyword: str, query_lower: str) -> bool:
    if keyword in EXACT_WORD_KEYWORDS:
        return bool(re.search(rf"\b{re.escape(keyword)}\b", query_lower))
    return keyword in query_lower


def _tokenize(text: str) -> List[str]:
    return [t for t in re.findall(r"[a-z0-9]+", text.lower()) if t not in STOPWORDS]


def _cosine_similarity(a: List[float], b: List[float]) -> float:
    if not a or not b or len(a) != len(b):
        return 0.0
    dot = sum(x * y for x, y in zip(a, b))
    norm_a = math.sqrt(sum(x * x for x in a))
    norm_b = math.sqrt(sum(y * y for y in b))
    if norm_a == 0.0 or norm_b == 0.0:
        return 0.0
    return dot / (norm_a * norm_b)


class RAGService:
    def __init__(
        self,
        persist_dir: Optional[str] = None,
        collection_name: Optional[str] = None,
        client: Optional[genai.Client] = None,
        supabase_client: Optional[Any] = None,
        knowledge_dir: Optional[Path] = None,
    ):
        self.persist_dir = persist_dir or settings.chroma_persist_path
        self.collection_name = collection_name or settings.CHROMA_COLLECTION_NAME
        self.knowledge_dir = knowledge_dir or KNOWLEDGE_DIR
        self._gemini_client = client
        self._supabase_client = supabase_client
        self._chroma_client = None
        self._collection = None
        self._local_chunks_cache: Optional[Tuple[List[str], List[str], List[Dict[str, Any]]]] = None
        self._local_embeddings_cache: Optional[List[List[float]]] = None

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

    def _get_local_knowledge(self) -> Tuple[List[str], List[str], List[Dict[str, Any]]]:
        """Load and cache local Markdown knowledge chunks for fallback and entity supplementation."""
        if self._local_chunks_cache is None:
            if not self.knowledge_dir.exists():
                self._local_chunks_cache = ([], [], [])
            else:
                self._local_chunks_cache = prepare_knowledge_chunks(self.knowledge_dir)
        return self._local_chunks_cache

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
                meta = dict(row.get("metadata") or {})
                meta.setdefault("source", row.get("source", "unknown"))
                meta.setdefault("title", row.get("title", ""))
                meta.setdefault("section", row.get("section", "general"))
                metadatas.append(meta)

        return documents, metadatas

    def _retrieve_chroma(self, query_vector: List[float], top_k: int) -> Tuple[List[str], List[Dict[str, Any]]]:
        """Perform vector similarity search against local ChromaDB."""
        try:
            collection = self.get_chroma_collection()
            if collection is None:
                return [], []
            count = collection.count()
            if count == 0:
                logger.warning("ChromaDB collection is empty.")
                return [], []

            results = collection.query(
                query_embeddings=[query_vector],
                n_results=min(top_k, count),
                include=["documents", "metadatas", "distances"]
            )

            documents = results["documents"][0] if results.get("documents") else []
            metadatas = results["metadatas"][0] if results.get("metadatas") else []
            return documents, metadatas
        except Exception as chroma_err:
            logger.error(f"ChromaDB retrieval error: {chroma_err}", exc_info=True)
            return [], []

    def _retrieve_local_hybrid(
        self,
        query: str,
        query_vector: Optional[List[float]],
        top_k: int
    ) -> Tuple[List[str], List[Dict[str, Any]]]:
        """In-memory hybrid retrieval (embedding cosine + lexical/entity scoring) over local Markdown files."""
        _, all_chunks, all_metadatas = self._get_local_knowledge()
        if not all_chunks:
            return [], []

        query_lower = query.lower()
        query_tokens = _tokenize(query)

        # Compute or reuse local chunk embeddings if Gemini client & query_vector are available
        chunk_embeddings: Optional[List[List[float]]] = None
        if query_vector is not None:
            if self._local_embeddings_cache is not None and len(self._local_embeddings_cache) == len(all_chunks):
                chunk_embeddings = self._local_embeddings_cache
            else:
                try:
                    client = self.get_gemini_client()
                    emb_config = types.EmbedContentConfig(
                        output_dimensionality=settings.EMBEDDING_DIMENSION,
                        task_type="RETRIEVAL_DOCUMENT"
                    )
                    generated: List[List[float]] = []
                    for i in range(0, len(all_chunks), 10):
                        resp = client.models.embed_content(
                            model=settings.GEMINI_EMBEDDING_MODEL,
                            contents=all_chunks[i:i + 10],
                            config=emb_config
                        )
                        generated.extend([emb.values for emb in resp.embeddings])
                    if len(generated) == len(all_chunks):
                        self._local_embeddings_cache = generated
                        chunk_embeddings = generated
                except Exception as emb_err:
                    logger.warning(f"Local fallback embedding skipped, using lexical scoring: {emb_err}")

        # Matched entity target sources
        matched_sources = set()
        for keywords, target_source in ENTITY_SOURCE_RULES:
            if any(_keyword_matches(kw, query_lower) for kw in keywords):
                matched_sources.add(target_source)

        scored: List[Tuple[float, int]] = []
        for idx, (chunk, meta) in enumerate(zip(all_chunks, all_metadatas)):
            chunk_lower = chunk.lower()
            title_lower = (meta.get("title") or "").lower()
            source_name = meta.get("source") or ""

            # 1. Lexical token overlap + title boost
            lexical_hits = sum(1 for tok in query_tokens if tok in chunk_lower)
            title_hits = sum(1 for tok in query_tokens if tok in title_lower)
            lexical_score = (
                (lexical_hits / max(1, len(query_tokens))) * 0.65
                + (title_hits / max(1, len(query_tokens))) * 0.35
            )

            # 2. Entity routing boost
            entity_boost = 0.5 if source_name in matched_sources else 0.0

            # 3. Cosine similarity when embeddings are available
            vec_score = 0.0
            if chunk_embeddings is not None and query_vector is not None:
                vec_score = max(0.0, _cosine_similarity(query_vector, chunk_embeddings[idx]))

            total_score = (vec_score * 0.6 + lexical_score * 0.4 + entity_boost) if chunk_embeddings else (lexical_score + entity_boost)
            scored.append((total_score, idx))

        scored.sort(key=lambda item: item[0], reverse=True)
        selected_indices = [idx for score, idx in scored[:top_k] if score > 0.05]

        # If query has no strong lexical/vector match (e.g., generic overview question),
        # fall back to top scored chunks when embeddings exist, else summary + projects overview
        if not selected_indices and scored:
            if chunk_embeddings is not None:
                selected_indices = [idx for _, idx in scored[:top_k]]
            else:
                default_sources = {"summary_and_bio.md", "projects_overview.md", "technical_skills.md", "internships_and_experience.md"}
                selected_indices = [
                    idx for idx, meta in enumerate(all_metadatas)
                    if meta.get("source") in default_sources
                ][:top_k]

        docs = [all_chunks[i] for i in selected_indices]
        metas = [dict(all_metadatas[i]) for i in selected_indices]
        return docs, metas

    def _supplement_missing_chunks(
        self,
        query: str,
        documents: List[str],
        metadatas: List[Dict[str, Any]],
        max_total: int = 8
    ) -> Tuple[List[str], List[Dict[str, Any]]]:
        """Ensure explicitly named entities or broad overview docs are included if missed by top-k."""
        query_lower = query.lower()
        existing_sources = {m.get("source") for m in metadatas if m.get("source")}
        needed_sources: List[str] = []

        for keywords, target_source in ENTITY_SOURCE_RULES:
            if any(_keyword_matches(kw, query_lower) for kw in keywords) and target_source not in existing_sources:
                if target_source not in needed_sources:
                    needed_sources.append(target_source)

        if not needed_sources:
            return documents, metadatas

        _, all_chunks, all_metadatas = self._get_local_knowledge()
        if not all_chunks:
            return documents, metadatas

        merged_docs = list(documents)
        merged_metas = list(metadatas)

        for target_src in needed_sources:
            for chunk, meta in zip(all_chunks, all_metadatas):
                if meta.get("source") == target_src:
                    merged_docs.append(chunk)
                    merged_metas.append(dict(meta))
                    break
            if len(merged_docs) >= max_total:
                break

        return merged_docs, merged_metas

    def retrieve(self, query: str, top_k: Optional[int] = None) -> Tuple[List[str], List[Dict[str, Any]]]:
        """Generate query embedding and retrieve matching chunks from active vector store."""
        k = top_k or settings.TOP_K
        client = self.get_gemini_client()

        # Embed query text (fall back gracefully if embedding fails transiently)
        query_vector: Optional[List[float]] = None
        emb_config = types.EmbedContentConfig(
            output_dimensionality=settings.EMBEDDING_DIMENSION,
            task_type="RETRIEVAL_QUERY"
        )
        try:
            emb_resp = client.models.embed_content(
                model=settings.GEMINI_EMBEDDING_MODEL,
                contents=query,
                config=emb_config
            )
            query_vector = emb_resp.embeddings[0].values
        except Exception as emb_err:
            logger.error(f"Query embedding failed, falling back to local lexical retrieval: {emb_err}")
            return self._retrieve_local_hybrid(query, None, k)

        docs: List[str] = []
        metas: List[Dict[str, Any]] = []

        # 1. Prefer Supabase if configured
        if settings.is_supabase_configured or self._supabase_client is not None:
            try:
                docs, metas = self._retrieve_supabase(query_vector, k)
            except Exception as sb_err:
                logger.warning(f"Supabase pgvector retrieval unavailable ({type(sb_err).__name__}: {sb_err}). Falling back to local store.")

        # 2. Local ChromaDB fallback
        if not docs:
            docs, metas = self._retrieve_chroma(query_vector, k)

        # 3. In-memory hybrid Markdown fallback if both Supabase and ChromaDB returned nothing
        if not docs:
            logger.info("Using local Markdown hybrid retrieval fallback.")
            docs, metas = self._retrieve_local_hybrid(query, query_vector, k)
            return docs, metas

        # 4. Supplement any explicitly mentioned entity/overview documents missing from vector results
        return self._supplement_missing_chunks(query, docs, metas)

    def _build_retrieval_query(
        self,
        user_message: str,
        history: Optional[List[Dict[str, str]]] = None
    ) -> str:
        """Expand short or pronoun-based follow-up messages with recent conversation context for retrieval."""
        if not history:
            return user_message

        lower_msg = user_message.lower().strip()
        tokens = _tokenize(user_message)
        needs_context = len(tokens) <= 3 or any(
            re.search(rf"\b{re.escape(marker)}\b", lower_msg) for marker in FOLLOWUP_MARKERS
        )
        if not needs_context:
            return user_message

        # Grab last 2 user messages and latest assistant snippet from history for topic continuity
        recent_user_msgs = [
            item.get("text", "").strip()
            for item in history[-6:]
            if item.get("sender") == "user" and item.get("text", "").strip()
        ]
        recent_assistant_msgs = [
            item.get("text", "").strip()
            for item in history[-4:]
            if item.get("sender") == "assistant" and item.get("text", "").strip()
        ]
        if not recent_user_msgs and not recent_assistant_msgs:
            return user_message

        context_parts = recent_user_msgs[-2:]
        if recent_assistant_msgs:
            context_parts.append(recent_assistant_msgs[-1][:200])
        return " ".join(context_parts) + f" {user_message}"

    def _handle_greeting(self, user_message: str) -> Optional[Dict[str, Any]]:
        """Respond cleanly to simple greetings or gratitude without triggering empty-context errors."""
        normalized = re.sub(r"[^a-z\s]", "", user_message.lower()).strip()
        if normalized in GREETING_PATTERNS:
            if normalized in {"thanks", "thank you", "thankyou", "ty"}:
                return {
                    "answer": (
                        "You're welcome! Feel free to ask if you'd like to explore Ritheshwaran's projects "
                        "(like **EvalOps** or **Resume Agent**), technical skills, internships, or contact details."
                    ),
                    "sources": []
                }
            if normalized in {"bye", "goodbye"}:
                return {
                    "answer": (
                        "Goodbye! You can reach Ritheshwaran anytime at **ritheshwaran22@gmail.com** "
                        "or explore his repositories on [GitHub](https://github.com/Ritheshwaran22)."
                    ),
                    "sources": []
                }
            return {
                "answer": (
                    "Hi! I'm **Rithesh's AI**, Ritheshwaran M.'s portfolio assistant.\n\n"
                    "You can ask me about:\n\n"
                    "- **AI & Software Projects:** EvalOps, ContextFlow, Resume Agent, Neural Hallucination Mirror, Sentiment Classifier, Stock Market Price Prediction, FoodFlow, or Smart File Organiser\n"
                    "- **Experience & Education:** His Python internships at InternPe and Skiez Technologies, and his B.Tech in AI & Data Science\n"
                    "- **Technical Skills & Contact:** His Python/LLM/backend stack, GitHub, LinkedIn, or email"
                ),
                "sources": []
            }
        return None

    def _prepare_prompt_and_sources(
        self,
        user_message: str,
        history: Optional[List[Dict[str, str]]] = None
    ) -> Tuple[Optional[str], List[str], Optional[Dict[str, Any]]]:
        """Validate credentials, retrieve relevant chunks, and construct the grounded prompt."""
        if not settings.GEMINI_API_KEY:
            return None, [], {
                "answer": "The AI assistant is currently initializing its backend credentials. Please configure the GEMINI_API_KEY in the backend environment to enable live responses.",
                "sources": [],
                "error": "GEMINI_API_KEY_MISSING"
            }

        retrieval_query = self._build_retrieval_query(user_message, history)
        try:
            chunks, metadatas = self.retrieve(retrieval_query)
        except Exception as e:
            logger.error(f"Error during vector retrieval: {e}", exc_info=True)
            return None, [], {
                "answer": "I encountered an issue searching my portfolio knowledge base. Please try again shortly.",
                "sources": [],
                "error": str(e)
            }

        if not chunks:
            greeting_resp = self._handle_greeting(user_message)
            if greeting_resp is not None:
                return None, [], greeting_resp
            logger.warning(f"No relevant context retrieved for query: '{user_message}'")
            return None, [], {
                "answer": "I don't have enough verified information in my portfolio records to answer that question accurately. You can explore the projects section or reach out directly through the Contact page.",
                "sources": [],
                "error": "NO_CONTEXT_RETRIEVED"
            }

        seen_sources = set()
        sources: List[str] = []
        for meta in metadatas:
            src = meta.get("source") or meta.get("title")
            if src and src not in seen_sources:
                seen_sources.add(src)
                sources.append(src)

        context_text = "\n\n---\n\n".join(
            f"[Source: {meta.get('source', 'Unknown')} | Section: {meta.get('section', 'general')}]\n{chunk}"
            for chunk, meta in zip(chunks, metadatas)
        )

        history_block = ""
        if history:
            recent_turns = []
            for item in history[-6:]:
                sender = "Visitor" if item.get("sender") == "user" else "Assistant"
                text = (item.get("text") or "").strip()
                if text:
                    recent_turns.append(f"{sender}: {text[:500]}")
            if recent_turns:
                history_block = "Recent Conversation:\n" + "\n".join(recent_turns) + "\n\n"

        prompt = (
            f"Retrieved Portfolio Documents:\n{context_text}\n\n"
            f"{history_block}"
            f"User Question: {user_message}\n\n"
            f"Instructions (Deliver an accurate, clean, ChatGPT-style structured response):\n"
            f"- Answer the user's question directly, accurately, and concisely using only verified facts from the retrieved documents.\n"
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
        return prompt, sources, None

    def answer_query(
        self,
        user_message: str,
        history: Optional[List[Dict[str, str]]] = None
    ) -> Dict[str, Any]:
        """End-to-end RAG query flow."""
        prompt, sources, early_response = self._prepare_prompt_and_sources(user_message, history)
        if early_response is not None or prompt is None:
            return early_response or {
                "answer": "I was unable to generate a response. Please try rephrasing your question.",
                "sources": []
            }

        try:
            client = self.get_gemini_client()
            response = client.models.generate_content(
                model=settings.GEMINI_MODEL,
                contents=prompt,
                config=types.GenerateContentConfig(
                    system_instruction=SYSTEM_INSTRUCTION,
                    temperature=0.15,
                )
            )
            answer_text = (getattr(response, "text", None) or "").strip()
            if not answer_text:
                answer_text = "I was unable to generate a response. Please try rephrasing your question."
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

    def stream_query(
        self,
        user_message: str,
        history: Optional[List[Dict[str, str]]] = None
    ) -> Iterator[Dict[str, Any]]:
        """Stream RAG response chunks incrementally from Gemini."""
        prompt, sources, early_response = self._prepare_prompt_and_sources(user_message, history)
        if early_response is not None or prompt is None:
            err_code = (early_response or {}).get("error")
            answer_msg = (early_response or {}).get("answer", "")
            if err_code and err_code != "NO_CONTEXT_RETRIEVED":
                yield {
                    "event": "error",
                    "data": {"error": err_code, "message": answer_msg}
                }
                return
            yield {"event": "meta", "data": {"sources": (early_response or {}).get("sources", [])}}
            if answer_msg:
                yield {"event": "chunk", "data": {"text": answer_msg}}
            yield {"event": "done", "data": {"sources": (early_response or {}).get("sources", [])}}
            return

        yield {"event": "meta", "data": {"sources": sources}}

        stream = None
        emitted_any = False
        try:
            client = self.get_gemini_client()
            stream = client.models.generate_content_stream(
                model=settings.GEMINI_MODEL,
                contents=prompt,
                config=types.GenerateContentConfig(
                    system_instruction=SYSTEM_INSTRUCTION,
                    temperature=0.15,
                )
            )
            for chunk in stream:
                chunk_text = getattr(chunk, "text", None)
                if chunk_text:
                    emitted_any = True
                    yield {"event": "chunk", "data": {"text": chunk_text}}

            if not emitted_any:
                yield {
                    "event": "chunk",
                    "data": {"text": "I was unable to generate a response. Please try rephrasing your question."}
                }
            yield {"event": "done", "data": {"sources": sources}}
        except APIError as api_err:
            logger.error(f"Gemini streaming API error: {api_err}")
            yield {
                "event": "error",
                "data": {
                    "error": "UPSTREAM_API_ERROR",
                    "message": "The AI assistant is momentarily unavailable due to an upstream API issue. Please try again in a few moments."
                }
            }
        except Exception as e:
            logger.error(f"Unexpected error in Gemini streaming: {e}", exc_info=True)
            yield {
                "event": "error",
                "data": {
                    "error": str(e),
                    "message": "An unexpected error occurred while processing your question. Please try again."
                }
            }
        finally:
            if stream is not None and hasattr(stream, "close"):
                try:
                    stream.close()
                except Exception:
                    pass


# Singleton instance
rag_service = RAGService()
