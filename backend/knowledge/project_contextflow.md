# Project: ContextFlow

## Overview
- **Title**: ContextFlow
- **Category**: AI Engineering · RAG Optimization
- **Tagline**: Context optimization system for Retrieval-Augmented Generation (RAG) pipelines that scores, reranks, and prunes retrieved context before LLM generation.
- **Technologies Used**: Python, FastAPI, Sentence Transformers, Cross-Encoder, RAG, Pytest, Ruff
- **Repository Status**: Repository link is not yet publicly linked on the portfolio.

## Purpose & Problem Solved
Standard vector search in RAG pipelines often returns noisy, redundant, or marginally relevant chunks alongside useful ones. Sending all retrieved chunks indiscriminately to a language model causes two issues:
1. **Context Dilution & Token Waste**: Irrelevant text increases prompt size, latency, and API cost while distracting the model.
2. **The Lost-in-the-Middle Problem**: Research and practical LLM behavior show that language models attend best to information near the beginning or end of a long prompt and often miss or underuse relevant facts buried in the middle of large, noisy context blocks.

Ritheshwaran built ContextFlow to sit between retrieval and generation in a RAG pipeline—filtering out low-relevance chunks and placing the highest-signal context at the top before calling the LLM.

## How It Works & Technical Workflow
1. **Candidate Context Ingestion**: Accepts a user query and a list of candidate context chunks from an existing RAG retriever via a FastAPI REST endpoint.
2. **Semantic Relevance Scoring**: Evaluates semantic similarity between the query and candidate chunks using Sentence Transformers.
3. **Cross-Encoder Reranking**: Passes `(query, chunk)` pairs through a Cross-Encoder model so full cross-attention scores each pair jointly, yielding much sharper relevance ranking than independent bi-encoder embeddings alone.
4. **Context Pruning**: Filters out chunks falling below relevance thresholds or exceeding context limits so only high-value passages remain.
5. **Optimized Output Delivery**: Returns the pruned, reranked context ready for clean LLM prompt assembly.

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
- Exact latency benchmarks, dataset accuracy percentages, and a public GitHub/deployment URL are not claimed because they are not published in the portfolio records.
