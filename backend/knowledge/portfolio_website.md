# Portfolio Website & Rithesh's AI Assistant

## Overview
- **Project**: Ritheshwaran M. Developer Portfolio & Integrated RAG AI Assistant (`Rithesh's AI`)
- **Purpose**: Personal developer portfolio showcasing eight AI engineering, machine learning, computer vision, and full-stack software projects, technical skills, education, internships, and an interactive Retrieval-Augmented Generation (RAG) chatbot grounded strictly in verified portfolio records.

## Architecture & Tech Stack
- **Frontend**: React 19, TypeScript, Vite, Tailwind CSS 4, Framer Motion, Lucide React, and `react-markdown`.
- **Backend API**: Python, FastAPI, Pydantic, Uvicorn, with IP-based rate limiting and CORS configuration.
- **LLM & Embeddings**: Google Gemini API via the official `google-genai` SDK (`gemini-embedding-001` with 768-dimensional embeddings and Gemini generation models).
- **Vector Storage & Retrieval**: Supabase PostgreSQL (`pgvector` HNSW cosine similarity index) with ChromaDB local persistent vector fallback and in-memory hybrid retrieval fallback over verified Markdown knowledge documents.
- **Deployment**: Configured for Vercel frontend and serverless Python API (`api/index.py` + `vercel.json`), bundling `backend/knowledge/*.md` for resilient fallback retrieval.

## RAG-Focused Projects in the Portfolio
Ritheshwaran has two major RAG-related works in his portfolio:
1. **ContextFlow**: A dedicated RAG context-optimization system using semantic relevance scoring (Sentence Transformers) and Cross-Encoder reranking via FastAPI to prune irrelevant chunks and mitigate the lost-in-the-middle problem.
2. **Rithesh's AI (This Portfolio Assistant)**: A production RAG chatbot powering this portfolio website using FastAPI, Gemini embeddings/generation, Supabase pgvector, ChromaDB, and local Markdown hybrid retrieval fallback.
