# Project: ContextFlow

## Overview
- **Title**: ContextFlow
- **Category**: AI Engineering · RAG Optimization
- **Tagline**: Context optimization system for Retrieval-Augmented Generation (RAG) pipelines that scores, reranks, and prunes retrieved context before LLM generation.
- **GitHub Repository**: https://github.com/Ritheshwaran22/ContextFlow
- **Technologies Used**: Python, FastAPI, Sentence Transformers, Cross-Encoder, RAG, Pytest, Ruff

## Purpose & Problem Solved
Standard vector search in RAG pipelines often returns noisy, redundant, or marginally relevant chunks alongside useful ones. Sending all retrieved chunks indiscriminately to a language model causes two issues:
1. **Context Dilution & Token Waste**: Irrelevant text increases prompt size, latency, and API cost while distracting the model.
2. **The Lost-in-the-Middle Problem**: Research and practical LLM behavior show that language models attend best to information near the beginning or end of a long prompt and often miss or underuse relevant facts buried in the middle of large, noisy context blocks.

Ritheshwaran built ContextFlow to sit between retrieval and generation in a RAG pipeline—filtering out low-relevance chunks and placing the highest-signal context at the top before calling the LLM.

## How It Works & Technical Workflow
`Input → Embedding Generation → Relevance Scoring → Token Budget Selection → Optimized Context`
1. **Candidate Context Ingestion (Input)**: Accepts a user query, candidate context chunks, and token budget constraints via a FastAPI REST endpoint.
2. **Semantic Relevance Scoring (Embedding Generation)**: Encodes the query and candidate chunks using Sentence Transformers.
3. **Cross-Encoder Reranking (Relevance Scoring)**: Passes `(query, chunk)` pairs through a Cross-Encoder model so full cross-attention scores each pair jointly, yielding sharper relevance ranking than independent bi-encoder embeddings alone.
4. **Token-Budget-Aware Context Selection**: Filters out low-signal chunks and selects the highest-value passages that fit within the configured token budget.
5. **Lost-in-the-Middle Ordering (Optimized Context)**: Orders selected chunks deliberately before sending them to the LLM so crucial facts are not buried in long middle sections.

## Why Each Technology Was Chosen
- **Python**: Primary language for modern NLP/ML tooling and backend AI services.
- **FastAPI**: Chosen for fast, asynchronous REST API serving, automatic OpenAPI/Swagger documentation, and Pydantic request/response schema validation, making ContextFlow easy to plug into any existing RAG pipeline.
- **Sentence Transformers**: Provides clean, modular interfaces for dense semantic relevance scoring.
- **Cross-Encoder**: Chosen over relying solely on bi-encoder cosine similarity because a Cross-Encoder attends across the query and candidate text simultaneously, producing significantly higher ranking precision for reranking.
- **Pytest**: Automated testing to verify ranking, pruning, and API endpoint behavior.
- **Ruff**: Fast linting and static code quality checks.

## Key Features
- Semantic relevance-based context selection.
- Cross-Encoder scoring and reranking.
- Context pruning for existing RAG pipelines.
- REST API integration via FastAPI.
- Automated testing (Pytest) and code quality checks (Ruff).

## EvalOps vs. ContextFlow
- **EvalOps** evaluates and regression-tests LLM *outputs* using deterministic assertions and automated CI/CD release gates before deployment.
- **ContextFlow** optimizes the *inputs* (retrieved context) inside a RAG pipeline before they reach the language model.

## Scope & Limitations
- ContextFlow is a context-optimization and reranking module for RAG pipelines rather than a standalone vector database or end-user chat UI.
- Exact latency benchmarks and dataset accuracy percentages are not claimed because they are not published in the portfolio records.
