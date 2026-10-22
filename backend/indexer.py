import os
import sys
import glob
import hashlib
from pathlib import Path
from typing import List, Dict, Any, Optional

import chromadb
from google import genai

from backend.config import settings, KNOWLEDGE_DIR

def clean_text(text: str) -> str:
    """Normalize line endings and excess whitespace."""
    lines = [line.strip() for line in text.splitlines()]
    # Remove excessive blank lines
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
    """Split text into overlapping chunks by words/tokens."""
    words = text.split()
    if not words:
        return []
    if len(words) <= chunk_size:
        return [" ".join(words)]
    
    chunks = []
    start = 0
    while start < len(words):
        end = min(start + chunk_size, len(words))
        chunk = " ".join(words[start:end])
        chunks.append(chunk)
        if end >= len(words):
            break
        start += (chunk_size - overlap)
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
    model: str = "text-embedding-004"
) -> List[List[float]]:
    """Generate vector embeddings for a list of texts using Gemini API."""
    embeddings = []
    # Process in batches of 10 to stay safely within rate and payload limits
    batch_size = 10
    for i in range(0, len(texts), batch_size):
        batch = texts[i:i + batch_size]
        response = client.models.embed_content(
            model=model,
            contents=batch
        )
        for emb in response.embeddings:
            embeddings.append(emb.values)
    return embeddings

def get_section_from_source(source_name: str) -> str:
    """Infer section category from knowledge source filename."""
    s = source_name.lower()
    if "internship" in s or "experience" in s:
        return "internships"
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

def index_knowledge_base(
    knowledge_dir: Optional[Path] = None,
    persist_dir: Optional[str] = None,
    collection_name: Optional[str] = None,
    client: Optional[genai.Client] = None,
    reset: bool = False
) -> int:
    """Index all documents into ChromaDB. Returns count of chunks indexed."""
    k_dir = knowledge_dir or KNOWLEDGE_DIR
    p_dir = persist_dir or settings.chroma_persist_path
    c_name = collection_name or settings.CHROMA_COLLECTION_NAME

    print(f"[*] Loading knowledge base from: {k_dir}")
    documents = load_documents(k_dir)
    if not documents:
        print("[!] No markdown documents found in knowledge base directory.")
        return 0

    all_chunks = []
    all_metadatas = []
    all_ids = []

    for doc in documents:
        section = get_section_from_source(doc["source"])
        chunks = chunk_text(doc["content"], chunk_size=settings.CHUNK_SIZE, overlap=settings.CHUNK_OVERLAP)
        for idx, chunk in enumerate(chunks):
            # Deterministic ID using file and chunk index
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

    # Initialize ChromaDB persistent client
    Path(p_dir).mkdir(parents=True, exist_ok=True)
    chroma_client = chromadb.PersistentClient(path=p_dir)

    if reset:
        try:
            print(f"[*] Reset flag detected: deleting existing collection '{c_name}'...")
            chroma_client.delete_collection(name=c_name)
        except Exception:
            pass

    collection = chroma_client.get_or_create_collection(
        name=c_name,
        metadata={"hnsw:space": "cosine"}
    )

    # Clean up stale/orphaned chunks to prevent duplicate or outdated content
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

    if not client:
        try:
            client = get_gemini_client()
        except ValueError as e:
            print(f"[!] Warning: {e}")
            print("[!] Embeddings cannot be generated without GEMINI_API_KEY. Skipping vector embedding.")
            return 0

    print(f"[*] Generating embeddings using model: {settings.GEMINI_EMBEDDING_MODEL}...")
    embeddings = generate_embeddings_batch(
        client=client,
        texts=all_chunks,
        model=settings.GEMINI_EMBEDDING_MODEL
    )

    print(f"[*] Upserting {len(all_chunks)} chunks into ChromaDB collection '{c_name}'...")
    collection.upsert(
        ids=all_ids,
        embeddings=embeddings,
        documents=all_chunks,
        metadatas=all_metadatas
    )

    count = collection.count()
    print(f"[+] Indexing completed successfully! Total vectors in collection: {count}")
    return len(all_chunks)

if __name__ == "__main__":
    reset_index = "--reset" in sys.argv
    try:
        indexed_count = index_knowledge_base(reset=reset_index)
        sys.exit(0 if indexed_count > 0 else 1)
    except Exception as exc:
        print(f"[x] Error during indexing: {exc}")
        sys.exit(1)
