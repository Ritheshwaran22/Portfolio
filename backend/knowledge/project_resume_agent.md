# Project: Resume Agent

## Overview
- **Title**: Resume Agent
- **Category**: AI Application · Full-Stack Development
- **Tagline**: Full-stack AI resume assistant that inspects candidate resumes against target job postings to deliver structured, evidence-based feedback without hallucinating qualifications.
- **GitHub Repository**: https://github.com/Ritheshwaran22/Resume-Agent
- **Technologies Used**: Django, Django REST Framework, React, Google ADK (Agent Development Kit), Gemini API, PyMuPDF (fitz), Pydantic, PostgreSQL, Simple JWT

## Key Features & Architecture
1. **Google ADK Reasoning Agent**:
   - Uses Google ADK reasoning agent architecture with dedicated specialized tools for entity extraction, skill mapping, and requirement overlap analysis.
   - Powered by the Google Gemini API for fast, multimodal comprehension of resume documents.
2. **Strict Anti-Hallucination Prompting**:
   - Enforces strict grounded reasoning: never invents skills, work experiences, certifications, or educational degrees not explicitly stated in the source resume.
   - Highlights gaps honestly rather than generating false positives.
3. **Text Extraction & Ingestion**:
   - PyMuPDF (fitz) stream-based PDF text extraction with file validation, payload sanitization, and size limits.
4. **Structured Output & Data Contracts**:
   - Pydantic schema validation guarantees type-safe structured JSON responses.
   - Categorizes skills into demonstrated capabilities versus missing or weak requirements with informational match indicators.
5. **Career Action Plan**:
   - Provides targeted interview preparation questions categorized by domain.
   - Synthesizes a practical 4-week learning roadmap for candidates to close missing technical competencies.
6. **User Isolation & Security**:
   - Per-user data isolation via Django REST Framework Simple JWT authentication.
   - Secure database storage on PostgreSQL.
