# Project: AgentCore — A Policy-Enforced Customer Operations Agent

## Overview
- **Title**: AgentCore — A Policy-Enforced Customer Operations Agent
- **Category**: AI Engineering · Agent Workflows
- **Tagline**: AI-powered customer operations application that handles refund requests, subscription cancellations, and reviewer approvals through a structured LangGraph workflow.
- **Technologies Used**: Python, LangGraph, FastAPI, PostgreSQL, REST API
- **Important Note**: AgentCore is a simulated customer operations application. It does not connect to payment gateways or process real payments.
- **GitHub Repository**: https://github.com/Ritheshwaran22/AgentFlow
- **Live Demo**: https://agentcore-swart.vercel.app/

## Problem & Solution
- **Problem**: Connecting an unrestricted LLM directly to sensitive operations risks unauthorized refunds, ignored return-window deadlines, and bypassed review policies.
- **Solution**: AgentCore separates reasoning from deterministic business rules by orchestrating requests inside a multi-step LangGraph workflow backed by FastAPI and PostgreSQL, with policy validation and human reviewer approval gates.

## Architecture & Workflow
`Frontend → FastAPI Backend → LangGraph Workflow → Policy Validation → Approval Process → PostgreSQL`
1. **Frontend**: Submits customer refund and subscription cancellation requests and displays statuses and reviewer actions.
2. **FastAPI Backend**: Provides secure session handling and application-level input validation before triggering the workflow.
3. **LangGraph Workflow**: Orchestrates multi-step state transitions for request handling and routing.
4. **Policy Validation**: Deterministically validates refund limits and return-window eligibility outside the LLM prompt.
5. **Approval Process**: Routes higher-risk or policy-exception requests to a human reviewer before resolution.
6. **PostgreSQL**: Persists request records, workflow states, policy outcomes, and reviewer decisions.

## Key Verified Capabilities
- Multi-step LangGraph workflow for handling customer operations.
- Deterministic policy enforcement with refund limits and return-window validation.
- Human reviewer approval for higher-risk requests.
- FastAPI backend and PostgreSQL persistence.
- Secure session handling and application-level validation.
- Verified with simulated customer-operations test scenarios (no unverified external metrics or payment integrations claimed).
