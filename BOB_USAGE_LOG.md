# IBM Bob Usage Log
## Project: pharma-csv-validator
## Challenge: IBM Watsonx Challenge 2026

---

## Purpose
This log documents all IBM Bob usage
during development of the pharmaceutical
CSV Validation Assistant.

---

## Usage Summary Table

| Session | Date | Activity | Without Bob | With Bob | Saved |
|---------|------|----------|-------------|----------|-------|
| 1 | 2026-07-17 | Project setup and AGENTS.md | 30 min | 5 min | 25 min |
| 2 | 2026-07-17 | FDA 21 CFR Part 11 document creation | 60 min | 8 min | 52 min |
| 3 | 2026-07-17 | EU GMP Annex 11 document creation | 90 min | 10 min | 80 min |
| 4 | 2026-07-17 | ALCOA+ Data Integrity Principles document creation | 90 min | 10 min | 80 min |
| 5 | 2026-07-17 | Regulatory Cross Reference Matrix document creation | 120 min | 12 min | 108 min |
| 6 | 2026-07-17 | GAMP5 Reference Guide document creation | 120 min | 12 min | 108 min |
| 7 | 2026-07-17 | URS Review Checklist template creation | 90 min | 10 min | 80 min |
| 8 | 2026-07-17 | Regulatory Geography Guide document creation | 120 min | 12 min | 108 min |
| 9 | 2026-07-17 | IQ Test Script Template creation | 90 min | 10 min | 80 min |
| 10 | 2026-07-17 | OQ Test Script Template creation | 90 min | 10 min | 80 min |
| 11 | 2026-07-17 | UAT Test Script Template creation | 90 min | 10 min | 80 min |
| 12 | 2026-07-17 | Risk Assessment Template creation | 90 min | 10 min | 80 min |
| 13 | 2026-07-17 | Sample URS Anonymized document creation | 120 min | 12 min | 108 min |
| 14 | 2026-07-17 | Sample Test Plan Anonymized document creation | 120 min | 12 min | 108 min |
| 15 | 2026-07-17 | ICA JSON-LD schema creation | 60 min | 8 min | 52 min |
| 16 | 2026-07-17 | .env.example and .gitignore creation | 15 min | 2 min | 13 min |
| 17 | 2026-07-17 | FastAPI backend creation | 120 min | 15 min | 105 min |
| 18 | 2026-07-17 | React frontend creation | 240 min | 20 min | 220 min |

---

## Session Details

### Session 1
**Date:** 2026-07-17
**Activity:** Project initialization
**Bob Output:** AGENTS.md and folder structure
**Time Saved:** 25 minutes

---

### Session 2
**Date:** 2026-07-17
**Activity:** FDA document creation
**Bob Output:** `knowledge-base/regulatory/FDA_21_CFR_Part11.md` — full regulatory knowledge base document covering audit trails, access controls, electronic signatures, and system validation requirements
**Time Saved:** 52 minutes

---

### Session 3
**Date:** 2026-07-17
**Activity:** EU GMP Annex 11 document creation
**Bob Output:** `knowledge-base/regulatory/EU_Annex11.md` — comprehensive 17-section reference guide covering all Annex 11 requirements, Master URS Compliance Checklist, and Annex 11 vs FDA 21 CFR Part 11 comparison table
**Time Saved:** 80 minutes

---

### Session 4
**Date:** 2026-07-17
**Activity:** ALCOA+ Data Integrity Principles document creation
**Bob Output:** `knowledge-base/regulatory/ALCOA_Plus_Principles.md` — comprehensive reference covering all 9 ALCOA+ principles, 4 real-world system scenarios (LIMS, EBR, CDS, DMS), Master URS checklist, and 11-row inspection red flags table
**Time Saved:** 80 minutes

---

### Session 5
**Date:** 2026-07-17
**Activity:** Regulatory Cross Reference Matrix document creation
**Bob Output:** `knowledge-base/regulatory/CrossReference_Matrix.md` — 7-section master matrix covering 30-topic cross-reference table, gap severity classification, URS-to-test-type mapping, dual compliance requirements, ALCOA+ reverse mapping, quick compliance lookup guide (A–Z), and FDA/EU inspection focus areas
**Time Saved:** 108 minutes

---

### Session 6
**Date:** 2026-07-17
**Activity:** GAMP5 Reference Guide document creation
**Bob Output:** `knowledge-base/regulatory/GAMP5_Reference.md` — comprehensive 12-section GAMP5 guide covering core principles, all 5 system categories with decision tree, full validation lifecycle (8 phases), risk-based approach, all key validation documents, supplier assessment, testing strategy, URS requirements, cross-reference matrix, URS review checklist, and 7 common misconceptions
**Time Saved:** 108 minutes

---

### Session 7
**Date:** 2026-07-17
**Activity:** URS Review Checklist template creation
**Bob Output:** `knowledge-base/templates/URS_Review_Checklist.md` — comprehensive 11-section AI agent checklist covering document control, system description, GxP impact assessment, requirements quality (completeness/clarity/testability/traceability), full regulatory requirements review (FDA/EU/ALCOA+/GAMP5), data integrity, security, interfaces, performance, structured findings report template, and 10 gap improvement examples with good requirement language
**Time Saved:** 80 minutes

---

### Session 8
**Date:** 2026-07-17
**Activity:** Regulatory Geography Guide document creation
**Bob Output:** `knowledge-base/regulatory/Regulatory_Geography_Guide.md` — comprehensive 9-section guide covering 14-region regulatory authority matrix, single/multi/global market regulation applicability, ICH guidelines, product type impacts, manufacturing site considerations, validator profile-to-regulation mapping with selection rules, gap severity by region, regional inspection focus differences (FDA/EMA/MHRA/PMDA), and explicit AI agent instruction rules with profile confirmation statement template
**Time Saved:** 108 minutes

---

### Session 9
**Date:** 2026-07-17
**Activity:** IQ Test Script Template creation
**Bob Output:** `knowledge-base/templates/IQ_Test_Script_Template.md` — complete IQ protocol template with header, prerequisite checklist, 10 fully scripted standard IQ tests (IQ-001 to IQ-010) each with step-by-step procedures, expected results, evidence capture requirements, deviation record, execution summary, sign-off template, and AI agent generation instructions with GAMP5-category-based depth table and mandatory test list
**Time Saved:** 80 minutes

---

### Session 10
**Date:** 2026-07-17
**Activity:** OQ Test Script Template creation
**Bob Output:** `knowledge-base/templates/OQ_Test_Script_Template.md` — comprehensive OQ protocol template with header, prerequisite checklist, 12 fully scripted OQ tests (OQ-001 to OQ-012) each with positive, negative, and boundary test steps, evidence requirements, ALCOA+ verification statements, negative testing guide with minimum test counts, full traceability section, enhanced deviation record, execution summary, 4-role sign-off, and 8-step AI agent generation instructions with conditional test table and risk level matrix
**Time Saved:** 80 minutes

---

### Session 11
**Date:** 2026-07-17
**Activity:** UAT Test Script Template creation
**Bob Output:** `knowledge-base/templates/UAT_Test_Script_Template.md` — comprehensive UAT protocol template with IQ/OQ/UAT comparison table, protocol header, prerequisite checklist, 7 fully scripted UAT tests (UAT-001 to UAT-007) written from end-user perspective with business acceptance criteria and user feedback fields, ALCOA+ self-assessment table in UAT-006, Go-Live Readiness checklist in UAT-007, deviation record with technical/usability distinction, 3-outcome go-live recommendation, 4-role sign-off, and 9-step AI agent generation instructions
**Time Saved:** 80 minutes

---

### Session 12
**Date:** 2026-07-17
**Activity:** Risk Assessment Template creation
**Bob Output:** `knowledge-base/templates/Risk_Assessment_Template.md` — comprehensive 10-section risk assessment template covering GxP impact assessment, GAMP5 category determination, function criticality classification, 5×5 risk scoring matrix with colour-coded grid, full risk register, 10 pre-populated standard risk scenarios (RS-001 to RS-010 with full scoring and mitigation references), risk mitigation tracking table, regulatory reference by risk level, risk profile summary, and 8-step AI agent generation instructions
**Time Saved:** 80 minutes

---

### Session 13
**Date:** 2026-07-17
**Activity:** Sample URS — Anonymized document creation
**Bob Output:** `knowledge-base/samples/Sample_URS_Anonymized.md` — fully anonymized sample User Requirements Specification for a pharmaceutical Document Management System (DMS), including system overview, 8 functional requirement categories (document lifecycle, version control, access control, audit trail, e-signatures, search/retrieval, reporting, integrations), 5 non-functional requirement areas (performance, availability, security, data integrity, regulatory compliance), GAMP5 category 4 classification, full traceability matrix stub, and 15 DMS-specific IQ/OQ/UAT test scenarios — usable as a demonstration input for the AI validation agent
**Time Saved:** 108 minutes

---

### Session 14
**Date:** 2026-07-17
**Activity:** Sample Test Plan — Anonymized document creation
**Bob Output:** `knowledge-base/samples/Sample_Test_Plan_Anonymized.md` — fully anonymized real pharmaceutical system Test Plan covering IQ, OQ, and PQ phases for a document control solution; includes front-matter metadata header, document approvals, version history, system description, 3-instance environment table (DEV/TEST/PROD), GxP risk classification, phase-scoped testing table (IQ-1, IQ-2, OQ, PQ), 3 IQ test scripts, 9 OQ security/Part 11 test scripts (SEC001–SEC009) with full 21 CFR Part 11 section mappings, 4 PQ workflow test scripts (DCW001–DCW004), personnel matrix per phase, 5-tier discrepancy classification system, 6-criterion acceptance criteria, Attachment A Discrepancy Report Form, Attachment B Discrepancy Log table, and an 7-step AI agent instruction block mapping each SEC test to its exact 21 CFR Part 11 subsection
**Time Saved:** 108 minutes

---

### Session 15
**Date:** 2026-07-17
**Activity:** ICA Context Studio JSON-LD schema creation
**Bob Output:** `ica-schema/csv-validation-schema.jsonld` — valid JSON-LD schema for IBM ICA Context Studio representing the full pharmaceutical CSV Validation knowledge structure; includes 7 Entity types (RegulatoryRequirement, ValidatorProfile, URSRequirement, ComplianceGap, TestScript, RiskItem, ValidationActivity) each with identityKey, humanRef, typed attributes, invariants, and relatesTo links; and 4 Operation types (ReviewURSDocument, GenerateTestScript, AssessRisk, IdentifyComplianceGap) each with from/to entity references, preconditions, and postconditions; schema validated as syntactically correct JSON
**Time Saved:** 52 minutes

---

### Session 16
**Date:** 2026-07-17
**Activity:** Project security and Git configuration files
**Bob Output:** `.env.example` — environment variable template with all 7 required ICA/backend/frontend variables, with instructions never to commit `.env`; `.gitignore` — 5-section ignore file covering environment files, Python cache/venv, Node modules/build artefacts, and OS files
**Time Saved:** 13 minutes

---

### Session 17
**Date:** 2026-07-17
**Activity:** FastAPI backend creation
**Bob Output:** Full Python FastAPI backend under `backend/` — `main.py` (app init, CORS, router mount, `/health` endpoint); `app/config.py` (env-var loader with clear missing-var errors for all 5 ICA credentials); `app/services/ica_service.py` (ICAService class with async `call_workflow` — 30s timeout, 3-retry exponential back-off, 4xx/5xx distinction, normalised response — and async `upload_document` for Layer 2 SOP uploads); `app/routes/validation.py` (4 async endpoints: POST `/api/validate`, POST `/api/generate-test-scripts`, POST `/api/upload-document` with file-type guard, GET `/api/health`; full Pydantic request models with enums for productType/gamp5Category/scriptType); `requirements.txt` (fastapi, uvicorn, httpx, python-dotenv, python-multipart); `backend/.env.example`; PEP 8 throughout, docstrings on all methods
**Time Saved:** 105 minutes

---

### Session 18
**Date:** 2026-07-17
**Activity:** React frontend creation
**Bob Output:** Complete React 18 frontend under `frontend/` — 26 files total; `package.json` (React, React Router, React Query, axios, react-markdown, react-dropzone); `public/index.html` (IBM Plex Sans font, meta tags); `src/index.js` (ReactDOM root, QueryClientProvider); `src/App.js` (BrowserRouter, routes /→Dashboard, /validate→ValidationPage); `src/api/validationApi.js` (4 async API functions); 6 components with paired CSS: `Header` (sticky, IBM blue, active NavLinks), `LoadingSpinner` (animated, optional message), `ValidatorProfile` (8-market checkboxes, 5 product type radios, GAMP5 dropdown, dynamic regulation badges, profile confirmation), `DocumentUpload` (react-dropzone dual zones, file size display, begin button with guard), `ChatInterface` (message history, markdown rendering, cycling typing indicator, 5 suggestion chips, Enter-to-send), `ComplianceResults` (3-count summary, 4-filter buttons, expand/collapse findings, export-to-txt), `TestScriptViewer` (IQ/OQ/UAT tabs, procedure table, copy/export per script); `Dashboard` page (hero banner, 3 stat cards, 3 how-it-works steps, CTA start button); `ValidationPage` orchestrator (full workflow state, URS file reader, SOP batch upload, chat handler, findings parser, script generation); IBM design system colours throughout (#0043CE, #24A148, #DA1E28, #FF832B, #F1C21B)
**Time Saved:** 220 minutes

---

## Running Totals
- Total Sessions: 18
- Total Time Saved: 1567 minutes (≈ 26.1 hours)
- Documents Created: 14
- Code Files Created: 35
