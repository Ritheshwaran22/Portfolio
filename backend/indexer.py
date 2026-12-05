import os
import sys
import glob
import hashlib
from pathlib import Path
from typing import List, Dict, Any, Optional

from google import genai
from google.genai import types
from backend.config import settings, KNOWLEDGE_DIR

# Optional imports handled gracefully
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

def clean_text(text: str) -> str:
    """Normalize line endings and excess whitespace."""
    lines = [line.strip() for line in text.splitlines()]
    cleaned_lines = []
    prev_blank = False
    for line in lines:
        if not line:
            if not prev_blank:
                cleaned_lines.append("")
                prev_blank = True
        else:
            cleaned_lines.append(line)
            prev_blank = False
    return "\n".join(cleaned_lines).strip()

def chunk_text(text: str, chunk_size: int = 500, overlap: int = 100) -> List[str]:
    """Split text into overlapping chunks while preserving Markdown structure."""
    stripped = text.strip()
    if not stripped:
        return []

    words = stripped.split()
    if len(words) <= chunk_size:
        return [stripped]

    # Single-line or unbroken text: word-window chunking with exact overlap
    if "\n" not in stripped:
        chunks = []
        start = 0
        while start < len(words):
            end = min(start + chunk_size, len(words))
            chunks.append(" ".join(words[start:end]))
            if end >= len(words):
                break
            start += max(1, chunk_size - overlap)
        return chunks

    # Multi-line Markdown: group lines/paragraphs up to chunk_size words
    lines = stripped.splitlines()
    chunks = []
    current_lines: List[str] = []
    current_words = 0

    for line in lines:
        line_words = len(line.split())
        if current_lines and current_words + line_words > chunk_size:
            chunks.append("\n".join(current_lines).strip())
            # Carry trailing lines up to `overlap` words for continuity
            overlap_lines: List[str] = []
            overlap_words = 0
            for prev_line in reversed(current_lines):
                pw = len(prev_line.split())
                if overlap_words + pw > overlap and overlap_lines:
                    break
                overlap_lines.insert(0, prev_line)
                overlap_words += pw
                if overlap_words >= overlap:
                    break
            current_lines = overlap_lines
            current_words = overlap_words

        current_lines.append(line)
        current_words += line_words

    if current_lines:
        final_chunk = "\n".join(current_lines).strip()
        if final_chunk:
            chunks.append(final_chunk)

    return chunks

def load_documents(knowledge_dir: Path) -> List[Dict[str, Any]]:
    """Load all markdown documents from knowledge directory."""
    docs = []
    pattern = str(knowledge_dir / "*.md")
    files = sorted(glob.glob(pattern))
    for filepath in files:
        path_obj = Path(filepath)
        with open(filepath, "r", encoding="utf-8") as f:
            content = f.read()
        cleaned = clean_text(content)
        # Extract title from first line if starts with #
        lines = cleaned.splitlines()
        title = lines[0].replace("#", "").strip() if lines and lines[0].startswith("#") else path_obj.stem
        docs.append({
            "source": path_obj.name,
            "title": title,
            "content": cleaned,
            "path": str(path_obj)
        })
    return docs

def get_gemini_client(api_key: Optional[str] = None) -> genai.Client:
    key = api_key or settings.GEMINI_API_KEY
    if not key:
        raise ValueError("GEMINI_API_KEY is not configured.")
    return genai.Client(api_key=key)

def generate_embeddings_batch(
    client: genai.Client,
    texts: List[str],
    model: Optional[str] = None,
    output_dimensionality: Optional[int] = None
) -> List[List[float]]:
    """Generate vector embeddings for a list of texts using Gemini API."""
    model_name = model or settings.GEMINI_EMBEDDING_MODEL
    dim = output_dimensionality if output_dimensionality is not None else settings.EMBEDDING_DIMENSION
    config = types.EmbedContentConfig(
        output_dimensionality=dim,
        task_type="RETRIEVAL_DOCUMENT"
    )
    embeddings = []
    # Process in batches of 10 to stay safely within rate and payload limits
    batch_size = 10
    for i in range(0, len(texts), batch_size):
        batch = texts[i:i + batch_size]
        response = client.models.embed_content(
            model=model_name,
            contents=batch,
            config=config
        )
        for emb in response.embeddings:
            embeddings.append(emb.values)
    return embeddings

def get_section_from_source(source_name: str) -> str:
    """Infer section category from knowledge source filename."""
    s = source_name.lower()
    if "internship" in s or "experience" in s:
        return "internships"
    if "certif" in s or "achievement" in s:
        return "certifications"
    if "education" in s or "journey" in s:
        return "education"
    if s.startswith("project_"):
        return "projects"
    if "skill" in s:
        return "skills"
    if "contact" in s or "social" in s:
        return "contact"
    if "bio" in s or "summary" in s:
        return "bio"
    return "general"

def prepare_knowledge_chunks(knowledge_dir: Optional[Path] = None):
    """Load and chunk documents deterministically."""
    k_dir = knowledge_dir or KNOWLEDGE_DIR
    print(f"[*] Loading knowledge base from: {k_dir}")
    documents = load_documents(k_dir)
    if not documents:
        print("[!] No markdown documents found in knowledge base directory.")
        return [], [], []

    all_chunks = []
    all_metadatas = []
    all_ids = []

    for doc in documents:
        section = get_section_from_source(doc["source"])
        chunks = chunk_text(doc["content"], chunk_size=settings.CHUNK_SIZE, overlap=settings.CHUNK_OVERLAP)
        for idx, chunk in enumerate(chunks):
            chunk_id = hashlib.md5(f"{doc['source']}::chunk_{idx}".encode("utf-8")).hexdigest()
            all_chunks.append(chunk)
            all_metadatas.append({
                "source": doc["source"],
                "title": doc["title"],
                "section": section,
                "chunk_index": idx,
                "total_chunks": len(chunks)
            })
            all_ids.append(chunk_id)

    print(f"[*] Prepared {len(all_chunks)} chunks across {len(documents)} documents.")
    return all_ids, all_chunks, all_metadatas

def index_to_supabase(
    all_ids: List[str],
    all_chunks: List[str],
    all_metadatas: List[Dict[str, Any]],
    embeddings: List[List[float]],
    supabase_url: Optional[str] = None,
    supabase_key: Optional[str] = None,
    table_name: Optional[str] = None,
    reset: bool = False
) -> int:
    """Index chunks and embeddings into Supabase pgvector table."""
    if not HAS_SUPABASE:
        raise ImportError("supabase package is not installed. Run `pip install supabase`.")

    url = supabase_url or settings.SUPABASE_URL
    key = supabase_key or settings.SUPABASE_SERVICE_ROLE_KEY
    table = table_name or settings.SUPABASE_TABLE_NAME

    if not url or not key:
        raise ValueError("SUPABASE_URL or SUPABASE_SERVICE_ROLE_KEY is missing.")

    print(f"[*] Connecting to Supabase project at {url[:30]}...")
    client: Client = create_client(url, key)

    if reset:
        print(f"[*] Reset flag detected: clearing existing rows in '{table}'...")
        try:
            client.table(table).delete().neq("id", "___nonexistent___").execute()
        except Exception as e:
            print(f"[!] Warning during reset: {e}")

    # Build records for insertion
    records = []
    for cid, chunk, meta, emb in zip(all_ids, all_chunks, all_metadatas, embeddings):
        records.append({
            "id": cid,
            "source": meta["source"],
            "title": meta.get("title", ""),
            "section": meta.get("section", "general"),
            "content": chunk,
            "embedding": emb,
            "metadata": meta
        })

    # Upsert in batches of 20 to avoid HTTP request payload limits
    batch_size = 20
    print(f"[*] Upserting {len(records)} records into Supabase table '{table}'...")
    for i in range(0, len(records), batch_size):
        batch = records[i:i + batch_size]
        client.table(table).upsert(batch, on_conflict="id").execute()

    # Clean up stale/orphaned chunks to prevent duplicate or outdated content
    try:
        existing_res = client.table(table).select("id").execute()
        if existing_res.data:
            current_id_set = set(all_ids)
            stale_ids = [row["id"] for row in existing_res.data if row["id"] not in current_id_set]
            if stale_ids:
                print(f"[*] Removing {len(stale_ids)} stale/orphaned chunk(s) from '{table}'...")
                client.table(table).delete().in_("id", stale_ids).execute()
    except Exception as cleanup_err:
        print(f"[!] Warning during stale chunk cleanup: {cleanup_err}")

    # Verify count
    res = client.table(table).select("id", count="exact").execute()
    count = res.count if hasattr(res, "count") and res.count is not None else len(records)
    print(f"[+] Supabase pgvector indexing completed! Total records in '{table}': {count}")
    return len(records)

def index_to_chroma(
    all_ids: List[str],
    all_chunks: List[str],
    all_metadatas: List[Dict[str, Any]],
    embeddings: List[List[float]],
    persist_dir: Optional[str] = None,
    collection_name: Optional[str] = None,
    reset: bool = False
) -> int:
    """Index chunks and embeddings into local ChromaDB."""
    if not HAS_CHROMADB:
        raise ImportError("chromadb is not installed.")

    p_dir = persist_dir or settings.chroma_persist_path
    c_name = collection_name or settings.CHROMA_COLLECTION_NAME

    Path(p_dir).mkdir(parents=True, exist_ok=True)
    chroma_client = chromadb.PersistentClient(path=p_dir)

    if reset:
        try:
            print(f"[*] Reset flag detected: deleting existing Chroma collection '{c_name}'...")
            chroma_client.delete_collection(name=c_name)
        except Exception:
            pass

    collection = chroma_client.get_or_create_collection(
        name=c_name,
        metadata={"hnsw:space": "cosine"}
    )

    # Clean up stale/orphaned chunks
    try:
        existing = collection.get()
        if existing and existing.get("ids"):
            current_id_set = set(all_ids)
            stale_ids = [cid for cid in existing["ids"] if cid not in current_id_set]
            if stale_ids:
                print(f"[*] Removing {len(stale_ids)} stale/orphaned chunk(s) from collection '{c_name}'...")
                collection.delete(ids=stale_ids)
    except Exception as cleanup_err:
        print(f"[!] Warning during stale chunk cleanup: {cleanup_err}")

    print(f"[*] Upserting {len(all_chunks)} chunks into Chroma collection '{c_name}'...")
    collection.upsert(
        ids=all_ids,
        embeddings=embeddings,
        documents=all_chunks,
        metadatas=all_metadatas
    )

    count = collection.count()
    print(f"[+] Chroma indexing completed! Total vectors in collection: {count}")
    return count

def index_knowledge_base(
    knowledge_dir: Optional[Path] = None,
    persist_dir: Optional[str] = None,
    collection_name: Optional[str] = None,
    client: Optional[genai.Client] = None,
    use_supabase: Optional[bool] = None,
    reset: bool = False
) -> int:
    """
    Index all documents.
    If use_supabase is True (or Supabase is configured and not explicitly disabled),
    indexes into Supabase pgvector. Otherwise, falls back to ChromaDB.
    """
    all_ids, all_chunks, all_metadatas = prepare_knowledge_chunks(knowledge_dir)
    if not all_chunks:
        return 0

    if not client:
        try:
            client = get_gemini_client()
        except ValueError as e:
            print(f"[!] Warning: {e}")
            print("[!] Embeddings cannot be generated without GEMINI_API_KEY. Skipping vector embedding.")
            return 0

    print(f"[*] Generating embeddings using model: {settings.GEMINI_EMBEDDING_MODEL} (output_dimensionality={settings.EMBEDDING_DIMENSION})...")
    embeddings = generate_embeddings_batch(
        client=client,
        texts=all_chunks,
        model=settings.GEMINI_EMBEDDING_MODEL,
        output_dimensionality=settings.EMBEDDING_DIMENSION
    )

    # Determine destination: Supabase vs ChromaDB
    target_supabase = use_supabase if use_supabase is not None else settings.is_supabase_configured

    if target_supabase:
        print("[*] Target vector store: Supabase PostgreSQL (pgvector)")
        return index_to_supabase(
            all_ids=all_ids,
            all_chunks=all_chunks,
            all_metadatas=all_metadatas,
            embeddings=embeddings,
            reset=reset
        )
    else:
        print("[*] Target vector store: ChromaDB (Local fallback)")
        return index_to_chroma(
            all_ids=all_ids,
            all_chunks=all_chunks,
            all_metadatas=all_metadatas,
            embeddings=embeddings,
            persist_dir=persist_dir,
            collection_name=collection_name,
            reset=reset
        )

if __name__ == "__main__":
    reset_index = "--reset" in sys.argv
    force_supabase = "--supabase" in sys.argv
    force_chroma = "--chroma" in sys.argv
    target_sb = True if force_supabase else (False if force_chroma else None)

    try:
        indexed_count = index_knowledge_base(use_supabase=target_sb, reset=reset_index)
        sys.exit(0 if indexed_count > 0 else 1)
    except Exception as exc:
        print(f"[x] Error during indexing: {exc}")
        sys.exit(1)
