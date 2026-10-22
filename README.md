# Ritheshwaran M. — Developer Portfolio & AI Assistant

A modern, production-conscious developer portfolio showcasing AI Engineering, LLM Application Development, and full-stack software systems. Features an integrated RAG-powered AI Chatbot built with Google Gemini API, FastAPI, and ChromaDB.

---

## 🏗 Architecture Overview

```
┌────────────────────────────────┐         HTTP JSON          ┌──────────────────────────────────┐
│        Frontend (React)        │ ─────────────────────────> │         Backend (FastAPI)        │
│  - React 19 + TypeScript       │ <───────────────────────── │  - FastAPI + Pydantic            │
│  - Tailwind CSS 4              │    /api/chat (POST)        │  - Google GenAI SDK (Gemini)     │
│  - Framer Motion animations    │                            │  - In-memory IP rate limiter     │
│  - Floating AI Chat Widget     │                            └────────────────┬─────────────────┘
└────────────────────────────────┘                                             │
                                                                               │ Vector similarity search
                                                                               ▼
                                                              ┌──────────────────────────────────┐
                                                              │       Vector Store (ChromaDB)    │
                                                              │  - Persistent storage            │
                                                              │  - text-embedding-004 vectors    │
                                                              │  - Metadata with source tags     │
                                                              └──────────────────────────────────┘
```

- **Frontend**: React 19, TypeScript, Vite, Tailwind CSS 4, Framer Motion, Lucide React icons. Deployed on **Vercel**.
- **Backend API**: Python 3.10+, FastAPI, Pydantic, Uvicorn.
- **LLM & Embeddings**: Google Gemini API via official `google-genai` SDK (`gemini-2.5-flash` for reasoning/answers, `text-embedding-004` for vector embeddings).
- **Vector Database**: Persistent ChromaDB with cosine distance indexing.
- **Grounding & Guardrails**: System instructions enforce strict factual adherence to retrieved portfolio documents.

---

## 📁 Repository Structure

```
.
├── backend/
│   ├── data/chroma/               # ChromaDB persistent vector storage (git-ignored)
│   ├── knowledge/                 # Ground truth portfolio knowledge base
│   │   ├── summary_and_bio.md
│   │   ├── education_and_journey.md
│   │   ├── technical_skills.md
│   │   ├── internships_and_experience.md
│   │   ├── project_evalops.md
│   │   ├── project_resume_agent.md
│   │   ├── project_neural_hallucination_mirror.md
│   │   ├── project_sentiment_classifier.md
│   │   ├── project_foodflow.md
│   │   ├── project_smart_file_organiser.md
│   │   └── contact_and_socials.md
│   ├── tests/                     # Pytest suite with mocked Gemini calls
│   │   ├── conftest.py
│   │   ├── test_chat.py
│   │   ├── test_health.py
│   │   └── test_rag.py
│   ├── .env.example               # Backend environment template
│   ├── config.py                  # Pydantic & environment configuration
│   ├── indexer.py                 # CLI script to chunk & embed knowledge base
│   ├── main.py                    # FastAPI application & endpoints
│   ├── rag.py                     # Retrieval & Gemini generation service
│   └── requirements.txt           # Python dependencies
├── src/
│   ├── components/
│   │   ├── Chatbot.tsx            # Floating AI chat widget
│   │   ├── Hero.tsx
│   │   ├── Projects.tsx
│   │   ├── Skills.tsx
│   │   └── ...
│   ├── data/                      # Structured portfolio constants
│   └── App.tsx
├── .env.example                   # Frontend environment template
└── package.json
```

---

## 🚀 Local Development Setup

### 1. Prerequisites
- **Node.js**: v18 or later
- **Python**: 3.10 or later
- **Google Gemini API Key**: [AI Studio](https://aistudio.google.com/app/apikey)

### 2. Backend Setup
1. Open a terminal in the project directory:
   ```bash
   cd backend
   ```
2. Create and activate a Python virtual environment (optional but recommended):
   ```bash
   python -m venv venv
   # On Windows:
   .\venv\Scripts\activate
   # On macOS/Linux:
   source venv/bin/activate
   ```
3. Install dependencies:
   ```bash
   pip install -r requirements.txt
   ```
4. Copy environment configuration:
   ```bash
   cp .env.example .env
   ```
5. Edit `.env` and add your `GEMINI_API_KEY`:
   ```ini
   GEMINI_API_KEY=your_actual_gemini_api_key_here
   GEMINI_MODEL=gemini-2.5-flash
   GEMINI_EMBEDDING_MODEL=text-embedding-004
   CHROMA_PERSIST_DIR=./data/chroma
   FRONTEND_ORIGINS=http://localhost:5173,http://localhost:3000,http://127.0.0.1:5173
   ```
6. **Index the Knowledge Base**:
   Run the offline indexer once to chunk the knowledge files, generate embeddings, and populate ChromaDB:
   ```bash
   python -m backend.indexer
   ```
7. Start the FastAPI development server:
   ```bash
   uvicorn backend.main:app --host 127.0.0.1 --port 8000 --reload
   ```
   The backend API will be live at `http://127.0.0.1:8000`. You can inspect documentation at `http://127.0.0.1:8000/docs`.

### 3. Frontend Setup
1. In a separate terminal at the project root:
   ```bash
   npm install
   ```
2. (Optional) Create `.env` to configure the backend API endpoint:
   ```ini
   VITE_API_BASE_URL=http://localhost:8000
   ```
   *(Defaults to `http://localhost:8000` automatically if not set)*
3. Start the Vite dev server:
   ```bash
   npm run dev
   ```
4. Open `http://localhost:5173` in your browser. The floating **Chat with AI** button will appear in the bottom right corner.

---

## 🧪 Testing

### Backend Test Suite
Automated pytest tests run with mocked Gemini API responses so no live API quota or active secret key is required:
```bash
python -m pytest backend/tests -v
```
Checks:
- `GET /health` returns 200, valid structure, and no leaked credentials.
- `POST /api/chat` handles valid queries, empty messages, long payloads (>1000 chars), and rate limiting.
- RAG service handles chunking, clean text normalization, ChromaDB retrieval, upstream API failures, and empty collection fallbacks.

### Frontend Quality Checks
```bash
# Type check & bundle build
npm run build

# Oxlint validation
npm run lint
```

---

## 🌐 Production Deployment Guide

### Recommended Backend Hosting
Because ChromaDB stores its index on a durable persistent disk or via a client-server architecture:
- **Recommended Platform**: [Render](https://render.com), [Railway](https://railway.app), or [Fly.io] running a Docker container or Python service with a persistent volume attached to `backend/data/chroma`.
- **Serverless Notice**: If hosting on ephemeral serverless (e.g. AWS Lambda or Vercel Python Functions), the local disk resets between cold starts. In that scenario, configure `CHROMA_HOST` to connect to a hosted Chroma service or an external persistent vector service.

### Backend Environment Variables
Configure these in your production host dashboard:
- `GEMINI_API_KEY`: Your private Google Gemini API key.
- `GEMINI_MODEL`: `gemini-2.5-flash`
- `GEMINI_EMBEDDING_MODEL`: `text-embedding-004`
- `FRONTEND_ORIGINS`: Comma-separated allowed URLs (e.g. `https://ritheshwaran-portfolio.vercel.app`).
- `CHROMA_PERSIST_DIR`: `./data/chroma` (or mounted volume path).

### Frontend Deployment (Vercel)
In your Vercel Project Settings -> **Environment Variables**:
- `VITE_API_BASE_URL`: `https://your-deployed-backend-domain.com` (do not include trailing slash).
- Re-deploy to apply the updated environment variable.
