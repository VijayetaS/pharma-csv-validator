# AGENTS.md

This file provides guidance to agents when working with code in this repository.

## Project

**pharma-csv-validator** — AI-powered Pharmaceutical Computer System Validation (CSV) Assistant built for the IBM Watsonx Challenge 2026.

The assistant helps pharmaceutical validation teams:
- Review URS documents for completeness and regulatory compliance
- Check alignment with FDA 21 CFR Part 11, EU Annex 11, and ALCOA+ principles
- Identify compliance gaps with regulatory citations
- Auto-generate draft IQ and OQ test scripts from URS requirements
- Accept company-uploaded SOPs and templates for company-specific validation

**Business value**: Reduces validation cycle from 10–15 hours to ~1 hour (90% improvement).

---

## Technology Stack

| Component          | Technology                                  |
|--------------------|---------------------------------------------|
| Development        | IBM Bob                                     |
| Regulatory KB      | ICA Context Studio                          |
| Validation Agent   | ICA Agent                                   |
| Orchestration      | ICA Workflow                                |
| AI Review/Gen      | Granite Models                              |
| Backend API        | Python FastAPI                              |
| Frontend           | React (functional components)               |

---

## Project Structure

```
pharma-csv-validator/
├── knowledge-base/
│   ├── regulatory/       # FDA 21 CFR Part 11, EU Annex 11, ALCOA+ Principles,
│   │                     # Regulatory Cross Reference Matrix
│   ├── templates/        # URS Review Checklist, IQ/OQ/UAT Test Script Templates,
│   │                     # Risk Assessment Template
│   └── samples/          # Sample URS (anonymised), Sample Validation Plan (anonymised)
├── ica-schema/           # CSV Validation JSON-LD Schema
├── backend/              # Python FastAPI backend
└── frontend/             # React validator interface
```

---

## Knowledge Base Architecture

**Layer 1 — Fixed Regulatory Layer** (bundled, never modified at runtime):
- FDA 21 CFR Part 11
- EU Annex 11
- ALCOA+ Principles

**Layer 2 — Dynamic Company Layer** (uploaded per company at runtime):
- Company SOPs, Templates, Work Instructions

---

## Critical Rules

### Security
- **Never hardcode ICA API keys or tokens** — all credentials must be in environment variables.
- Backend handles **all** ICA API communication. The frontend must only talk to the backend API; it never calls ICA directly.

### Paths
- Knowledge base paths are always **relative to the project root** (e.g. `knowledge-base/regulatory/`), not relative to `backend/`.

### Architecture
- The two-layer knowledge base separation is intentional and must be preserved: regulatory documents (Layer 1) are fixed; company documents (Layer 2) are runtime-uploaded and must not be mixed into the regulatory layer.

---

## Coding Standards

### Python (backend)
- Follow **PEP 8**
- Use `async/await` for all I/O operations
- Type hints required on all function signatures

### React (frontend)
- **Functional components only** — no class components
- No direct ICA/Granite API calls from the frontend

### General
- All credentials and API keys in environment variables
- Knowledge base file paths relative to project root
