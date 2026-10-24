-- ==============================================================================
-- Supabase PostgreSQL + pgvector Migration for Ritheshwaran Portfolio Chatbot
-- Free-Tier Compatible Schema & Stored Procedure
-- ==============================================================================

-- 1. Enable pgvector extension (available by default on Supabase free tier)
CREATE EXTENSION IF NOT EXISTS vector;

-- 2. Create the portfolio knowledge chunks table
-- Vector dimension 768 matches Google Gemini text-embedding-004 / gemini-embedding-001
CREATE TABLE IF NOT EXISTS portfolio_knowledge_chunks (
    id TEXT PRIMARY KEY,
    source TEXT NOT NULL,
    title TEXT,
    section TEXT,
    content TEXT NOT NULL,
    embedding VECTOR(768),
    metadata JSONB DEFAULT '{}'::jsonb,
    created_at TIMESTAMPTZ DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- 3. Create HNSW index for fast cosine distance vector similarity search
-- HNSW (Hierarchical Navigable Small World) provides low latency and high recall
CREATE INDEX IF NOT EXISTS portfolio_chunks_embedding_hnsw_idx
ON portfolio_knowledge_chunks
USING hnsw (embedding vector_cosine_ops);

-- Index on section for filtered queries
CREATE INDEX IF NOT EXISTS portfolio_chunks_section_idx
ON portfolio_knowledge_chunks (section);

-- 4. Create vector similarity match function (RPC)
CREATE OR REPLACE FUNCTION match_portfolio_chunks(
    query_embedding VECTOR(768),
    match_count INT DEFAULT 4,
    similarity_threshold FLOAT DEFAULT 0.0
)
RETURNS TABLE (
    id TEXT,
    source TEXT,
    title TEXT,
    section TEXT,
    content TEXT,
    similarity FLOAT,
    metadata JSONB
)
LANGUAGE plpgsql
AS $$
BEGIN
    RETURN QUERY
    SELECT
        pkc.id,
        pkc.source,
        pkc.title,
        pkc.section,
        pkc.content,
        (1 - (pkc.embedding <=> query_embedding))::FLOAT AS similarity,
        pkc.metadata
    FROM portfolio_knowledge_chunks pkc
    WHERE (1 - (pkc.embedding <=> query_embedding)) >= similarity_threshold
    ORDER BY pkc.embedding <=> query_embedding ASC
    LIMIT match_count;
END;
$$;

-- 5. Row Level Security (RLS) Configuration
ALTER TABLE portfolio_knowledge_chunks ENABLE ROW LEVEL SECURITY;

-- Allow public read access (for portfolio queries via API)
DROP POLICY IF EXISTS "Allow public read access on portfolio chunks" ON portfolio_knowledge_chunks;
CREATE POLICY "Allow public read access on portfolio chunks"
ON portfolio_knowledge_chunks
FOR SELECT
TO public
USING (true);

-- Allow full write access for service role (ingestion / indexing script)
DROP POLICY IF EXISTS "Allow service_role full access on portfolio chunks" ON portfolio_knowledge_chunks;
CREATE POLICY "Allow service_role full access on portfolio chunks"
ON portfolio_knowledge_chunks
FOR ALL
TO service_role
USING (true)
WITH CHECK (true);
