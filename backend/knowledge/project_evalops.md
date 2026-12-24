# Project: EvalOps

## Overview
- **Title**: EvalOps
- **Category**: AI Engineering · LLM Evaluation
- **Tagline**: Continuous LLM evaluation and regression testing framework that executes deterministic checks without requiring an external LLM API key.
- **GitHub Repository**: https://github.com/Ritheshwaran22/EvalOps
- **Live Demo**: https://eval-ops-two.vercel.app
- **Technologies Used**: Python, FastAPI, Next.js, PostgreSQL, Docker, CI/CD, Pytest, Pydantic, SQLAlchemy

## Problem & Value Proposition
Evaluating LLM-powered applications requires systematic validation to ensure model changes, prompt adjustments, or library updates do not cause quality regressions. EvalOps provides deterministic assertions and release gates, allowing developers to test LLM application outputs, detect prompt drift, benchmark latency/cost, and enforce automated release decisions before deploying model updates to production.

## Key Verified Capabilities
1. **Deterministic Evaluators**:
   - Exact match assertions
   - Case-insensitive substring checks
   - Required JSON fields and JSON Schema validation
   - Regex pattern validation
   - Does not require expensive third-party LLM judge APIs for deterministic quality enforcement
2. **Performance & Resource Checks**:
   - Token budget estimates and upper-bound constraints
   - Latency threshold assertions to catch slow generations
3. **Baseline Regression Comparisons**:
   - Side-by-side run evaluations against approved baseline snapshots
   - Automatic run classification: regression, improvement, or unchanged
4. **Automated Release Gating**:
   - Configurable pass-rate thresholds (e.g., 95% pass requirement)
   - Command-line runner returning non-zero exit codes upon failure for seamless CI/CD integration
5. **Security & Data Isolation**:
   - Multi-tenant workspace isolation
   - Password hashing with bcrypt
   - Session tokens and AES credential encryption for stored provider keys
6. **Testing & DevOps**:
   - Automated test suite with pytest
   - Docker containerization for both API and frontend
   - GitHub Actions CI workflow for pull request validation
