# Portfolio Website & Rithesh's AI Assistant

## Overview
- **Project**: Ritheshwaran M. Developer Portfolio & Integrated RAG AI Assistant (`Rithesh's AI`)
- **Purpose**: Personal developer portfolio showcasing AI engineering projects, technical skills, education, internships, and an interactive Retrieval-Augmented Generation (RAG) chatbot grounded strictly in verified portfolio records.

## Architecture & Tech Stack
- **Frontend**: React 19, TypeScript, Vite, Tailwind CSS 4, Framer Motion, Lucide React, and `react-markdown`.
- **Backend API**: Python, FastAPI, Pydantic, Uvicorn, with IP-based rate limiting and CORS configuration.
- **LLM & Embeddings**: Google Gemini API via the official `google-genai` SDK (`gemini-embedding-001` with 768-dimensional embeddings and Gemini generation models).
- **Vector Storage & Retrieval**: Supabase PostgreSQL (`pgvector` HNSW cosine similarity index) with ChromaDB local persistent vector fallback and in-memory hybrid retrieval fallback over verified Markdown knowledge documents.
- **Deployment**: Configured for Vercel frontend and serverless Python API (`api/index.py` + `vercel.json`).
