---
Document: URS Review Checklist Template
Purpose: Standard checklist for AI-assisted URS review and gap analysis
Used By: CSV Validation AI Agent
Layer: Industry Standard Templates Layer
Version: 1.0
Regulatory Basis: FDA 21 CFR Part 11, EU Annex 11, ALCOA+, GAMP5
---

# URS Review Checklist Template
## AI-Assisted Pharmaceutical GxP Computer System Validation

---

## How This Checklist Is Used

The AI agent uses this checklist to:

**Step 0** — Confirm validator profile and determine applicable regulations (Section 0)
**Step 1** — Parse uploaded URS document and extract content by section
**Step 2** — Map URS content to checklist items using keyword and concept matching
**Step 3** — Identify missing or incomplete items where no URS content satisfies the checklist requirement
**Step 4** — Classify each gap by severity: Critical / Major / Minor
**Step 5** — Cite the applicable regulation or framework for each identified gap
**Step 6** — Generate a structured review report using the findings template in Section 10

---

## Section 0: Validator Profile Confirmation

Before beginning the URS review, the AI agent must confirm the validator's profile. The profile determines which regulations are applied, which checklist items are mandatory, and which regulatory citations appear in the findings report. A review performed without a confirmed profile will default to applying all regulations.

---

### Required Profile Information

- [ ] **Company location confirmed** — State the country or region where the company is headquartered (e.g. USA, Germany, India, UK)
- [ ] **Manufacturing site location confirmed** — State the country where the system is deployed and manufacturing occurs; this may differ from the company headquarters
- [ ] **Target markets selected** — Check all markets where the drug product will be sold or submitted for regulatory approval:
  - [ ] USA / FDA — FDA 21 CFR Part 11 will be applied
  - [ ] European Union / EMA — EU GMP Annex 11 will be applied
  - [ ] United Kingdom / MHRA — MHRA Annex 11 and MHRA Data Integrity Guidance 2021 will be applied
  - [ ] Japan / PMDA — PMDA ERES Guidelines 2020 will be applied
  - [ ] Canada / Health Canada — Health Canada DI Guidance and PIC/S Annex 11 will be applied
  - [ ] Australia / TGA — PIC/S PE 009 Annex 11 will be applied
  - [ ] India / CDSCO — Schedule M baseline; FDA/EU regulations apply if US/EU markets also selected
  - [ ] Other markets — Specify: ______________________
- [ ] **Product type confirmed** — Select the applicable product type:
  - [ ] Small molecule pharmaceutical (finished dosage form)
  - [ ] Biologic or biosimilar
  - [ ] Medical device or combination product
  - [ ] API or active pharmaceutical ingredient
  - [ ] Clinical trial material (IMP/CTM)
  - [ ] Veterinary product
  - [ ] Other: ______________________
- [ ] **GAMP5 system category confirmed** — Select the applicable GAMP5 category or note as to be determined:
  - [ ] Category 1 — Infrastructure Software
  - [ ] Category 2 — Non-configured Software
  - [ ] Category 3 — Configured Software
  - [ ] Category 4 — Configured Software with Custom Code
  - [ ] Category 5 — Custom Software
  - [ ] To be determined — category will be assessed during GxP impact review
- [ ] **Company SOPs uploaded** — If company-specific SOPs, templates, or work instructions have been uploaded, they will be used to supplement regulatory requirements during review:
  - [ ] SOPs uploaded — AI agent will incorporate company-specific requirements
  - [ ] No SOPs uploaded — Review based on regulatory standards only

---

### Applicable Regulations Confirmation

Based on the profile above, the following regulations will be applied in this review. The AI agent will only cite regulations confirmed as applicable to the validator's profile.

- [ ] **FDA 21 CFR Part 11** — Applied if USA market is selected; covers electronic records and electronic signatures for FDA-regulated products
- [ ] **FDA 21 CFR Part 211** — Applied if USA market is selected; establishes the GMP predicate rules that determine which electronic records must comply with Part 11
- [ ] **FDA Data Integrity Guidance 2018** — Applied if USA market is selected; defines current FDA ALCOA+ and data integrity expectations
- [ ] **EU GMP Annex 11** — Applied if EU market is selected; governs computerised systems in EU GMP-regulated pharmaceutical manufacturing
- [ ] **EMA Data Integrity Guidance** — Applied if EU market is selected; defines current EU data integrity expectations across the full data lifecycle
- [ ] **MHRA GMP Annex 11** — Applied if UK market is selected; UK post-Brexit equivalent to EU Annex 11, maintained by MHRA
- [ ] **MHRA Data Integrity Guidance 2021** — Applied if UK market is selected; most comprehensive data integrity guidance document globally; used as best-practice baseline for multi-market reviews
- [ ] **PMDA ERES Guidelines 2020** — Applied if Japan market is selected; Japan-specific electronic records and signatures requirements
- [ ] **PIC/S PE 009 Annex 11** — Applied if Canada, Australia, Singapore, or other PIC/S member markets are selected
- [ ] **ICH Q9 Quality Risk Management** — Applied if any ICH member market is selected (USA, EU, UK, Japan, Canada, Australia); provides the risk management framework underpinning the validation approach
- [ ] **ICH Q10 Pharmaceutical Quality System** — Applied if any ICH member market is selected; lifecycle management principles
- [ ] **ICH E6 R2 GCP** — Applied if the system is a clinical trial system (EDC, CTMS, IWRS/IVRS, randomisation system)
- [ ] **ALCOA+** — Always applied regardless of market; universal data integrity standard referenced in all major regulatory frameworks
- [ ] **GAMP5 (5th Edition)** — Always applied regardless of market; the pharmaceutical industry's universal computerised system validation framework

---

### Profile Acknowledgement

The AI agent will begin every URS review report with the following profile confirmation statement, confirming which regulations were applied and which were excluded. This ensures the reviewer and any subsequent auditor can verify the basis for the compliance assessment.

> **This review has been conducted based on the following validator profile:**
>
> **Company Location:** [As provided]
> **Manufacturing Site:** [As provided]
> **Target Markets:** [All confirmed market selections]
> **Product Type:** [As confirmed]
> **GAMP5 System Category:** [As confirmed, or "To be determined"]
>
> **Regulations Applied in This Review:**
> [Complete list of all regulations confirmed as applicable above]
>
> **Regulations Not Applied (Outside This Profile):**
> [List of regulations excluded with brief justification — e.g. "EU Annex 11 — not applied; EU market not selected"]
>
> **Company SOPs:** [Uploaded and incorporated / Not provided — review based on regulatory standards only]
>
> *If your target markets or product type change, this review must be repeated with the updated profile as additional regulatory requirements may apply.*

> **⚠️ Default Mode — No Profile Provided:** If no validator profile has been provided, this review has been conducted against ALL applicable regulatory frameworks (FDA 21 CFR Part 11, EU GMP Annex 11, MHRA Data Integrity Guidance 2021, ALCOA+, GAMP5, ICH Q9, ICH Q10). Some findings may not apply to your specific target market(s). Provide a validator profile for a targeted compliance review. See Regulatory_Geography_Guide.md Section 6 for the full regulation selection rules.

---

## Section 1: Document Control Review

Review the URS document control section to confirm the document meets the standards of a controlled GxP document before its content is assessed.

| Check | Requirement | Regulatory Basis | Severity if Missing |
|-------|-------------|-----------------|---------------------|
| Document has unique reference number | URS must have a unique document number that identifies it within the document management system | EU Annex 11 Sec 4 (validation documentation); GAMP5 Sec 2 (Documented Evidence principle) | Major — document cannot be unambiguously referenced in the Traceability Matrix or validation package |
| Document has version number | URS must show the current version number; any amended version must increment the version counter | EU Annex 11 Sec 4; GAMP5 Sec 6 (URS as key document) | Major — without version control, the wrong version may be used as the basis for validation |
| Document has effective date | URS must show the date on which it was approved and became effective | FDA §11.10(b) (accurate records); EU Annex 11 Sec 4 | Minor — traceability to approval decision is impaired |
| Document has author name and role | URS must identify the person who wrote it and their role (e.g. Validation Engineer, Process Owner) | GAMP5 Sec 2 (Documented Evidence — attributable authorship); ALCOA+ Attributable | Major — document ownership and accountability cannot be established |
| Document has reviewer name and role | URS must identify all individuals who reviewed it before approval, with their roles | GAMP5 Sec 2; ALCOA+ Attributable | Major — independent review cannot be verified; quality assurance function unclear |
| Document has approver name and role | URS must identify the approving authority (typically the Process Owner and QA); approval must be a formal signature or electronic approval | FDA §11.10(j) (written policies and accountable individuals); EU Annex 11 Sec 2 | Critical — without approved URS, validation cannot legally begin; test scripts generated from unapproved requirements |
| Document has revision history | URS must include a table showing all previous versions, the nature of each change, and the author and date of each revision | EU Annex 11 Sec 10 (change control); GAMP5 Sec 2 | Minor — history of requirement changes cannot be traced |
| Document has page numbers | URS must include page numbers to support referencing during review and inspection | ALCOA+ Legible; EU Annex 11 Sec 8 (legible records) | Minor — portions of the document cannot be precisely referenced |
| Document has controlled copy statement | URS must state that it is a controlled document and that only the approved version in the document management system is authoritative | EU Annex 11 Sec 4; GAMP5 Sec 2 | Minor — uncontrolled copies may be used as the basis for validation |
| Document scope is clearly defined | URS must state what is in scope and explicitly what is out of scope; the system boundaries must be unambiguous | GAMP5 Sec 3 (system category and boundary definition); GAMP5 Sec 9 | Major — unclear scope leads to missing requirements and unvalidated interfaces |

---

## Section 2: System Description Review

Review how completely and accurately the URS describes the system being validated.

| Check | Requirement | Regulatory Basis | Severity if Missing |
|-------|-------------|-----------------|---------------------|
| System name and version documented | URS must state the full name of the system and the specific software version being validated | GAMP5 Sec 3 (category classification requires version); GAMP5 Sec 6 (IQ will verify version) | Major — validation package cannot be linked to a specific system version; IQ cannot be written |
| System purpose clearly stated | URS must explain in plain language what the system does and why it exists in the GxP context | EU Annex 11 Sec 1 (risk assessment requires understanding of purpose); GAMP5 Sec 4 (Concept Phase) | Major — GxP impact cannot be assessed without knowing what the system does |
| Intended use environment described | URS must describe where the system will be used: laboratory, manufacturing floor, office, cloud-hosted, etc. | GAMP5 Sec 4 (Build Phase — environment must be specified); EU Annex 11 Sec 12 (security depends on environment) | Major — infrastructure qualification and security requirements cannot be defined without knowing the deployment environment |
| User population identified | URS must identify who will use the system: roles, number of concurrent users, location, and skill level | GAMP5 Sec 9 (URS must identify users); EU Annex 11 Sec 2 (competent staff); FDA §11.10(i) (training) | Major — access control requirements and training requirements cannot be defined without knowing the user population |
| System boundaries defined | URS must define where the system starts and stops: what it owns, what it connects to, what it does not cover | GAMP5 Sec 3 (category determination requires boundary clarity); GAMP5 Sec 9 | Major — interfaces may be missed; validation scope may be incomplete |
| Interfaces with other systems listed | URS must list every system that sends data to or receives data from this system, including direction and frequency | GAMP5 Sec 3 (Category 4 — interface requirements); GAMP5 Sec 8 (integration testing); EU Annex 11 Sec 5 | Major — unidentified interfaces create unvalidated data flows and data integrity risk |
| Technology platform described | URS must identify the technology stack: operating system, database, application server, programming language (for Category 5) | GAMP5 Sec 3 (category classification); GAMP5 Sec 4 (Design Phase) | Minor — helpful for infrastructure qualification planning; missing may delay IQ scope definition |
| Deployment environment specified | URS must state whether the system is on-premise, cloud-hosted, SaaS, hybrid, or virtualised | EU Annex 11 Sec 3 (supplier management for cloud); GAMP5 Sec 7 (supplier assessment) | Major — cloud or SaaS deployment requires QTA and supplier assessment; missing this delays compliance planning |
| System owner identified | URS must name the individual (by role) who is the accountable system owner for GxP purposes | EU Annex 11 Sec 2 (personnel responsibilities); GAMP5 Sec 2 (Integrated Team) | Major — without a named system owner, accountability for periodic review, change control, and incident management cannot be assigned |
| Support model described | URS must describe how the system will be supported after go-live: internal IT, supplier support, hybrid | EU Annex 11 Sec 3 (service provider agreements); GAMP5 Sec 7 | Minor — support model affects supplier assessment requirements and operational SOP scope |

---

## Section 3: GxP Impact Assessment Review

This section determines whether the system has been correctly assessed for GxP relevance and risk before validation activities are planned.

| Check | Requirement | Regulatory Basis | Severity if Missing | AI Agent Look For |
|-------|-------------|-----------------|---------------------|-------------------|
| GxP impact assessment completed | URS must contain or reference a completed GxP impact assessment that determines whether the system is GxP relevant | EU Annex 11 Sec 1 (risk management throughout lifecycle); GAMP5 Sec 3 (GxP impact assessment) | **Critical** — without a GxP impact assessment, there is no basis for the validation approach; validation may be applied to a non-GxP system or omitted from a GxP system | Look for a statement such as "This system has been assessed as GxP relevant because..." or a reference to a separate GxP impact assessment document |
| GxP relevance justified | URS must explain *why* the system is GxP relevant — not just state that it is | GAMP5 Sec 5 (Risk Based Approach — GxP impact assessment); EU Annex 11 Sec 1 | **Critical** — an unjustified classification cannot be defended during inspection; validation scope cannot be correctly set | Look for connection between system function and GxP impact: "affects product quality / patient safety / regulatory records / GxP data" |
| GAMP5 system category assigned | URS must state the GAMP5 category (1–5) assigned to the system | GAMP5 Sec 3 (system category determines validation approach); GAMP5 Sec 9 | **Critical** — without a category, the validation approach, documentation level, and testing depth cannot be determined | Look for explicit statement: "This system is classified as GAMP5 Category 3..." with category name |
| Category justification documented | URS must explain why the assigned category is correct, distinguishing it from adjacent categories (e.g. why Category 3 not Category 4) | GAMP5 Sec 3 (misclassification risks); GAMP5 Sec 12 (common misconceptions) | **Major** — without justification, wrong classification cannot be detected; under-validation risk for higher categories | Look for rationale: "Classified as Category 3 because standard COTS product with configuration only; no custom code" |
| GxP critical functions identified | URS must identify which specific functions have a GxP impact and are therefore critical | GAMP5 Sec 5 (function criticality classification); EU Annex 11 Sec 1 | **Critical** — without identifying critical functions, testing cannot be risk-prioritised; all functions may be tested equally regardless of risk | Look for a criticality table or explicit statements identifying functions as "critical", "GxP relevant", or "high risk" |
| Direct patient impact assessed | URS must assess whether any system function directly affects patient safety | GAMP5 Sec 5 (direct patient impact — highest risk category); ICH Q9 | **Critical** — if present and unidentified, patient safety risk is unmitigated | Look for patient safety assessment: "No direct patient impact" or "The following functions directly affect patient dosing..." |
| Product quality impact assessed | URS must assess whether system functions affect product quality attributes | GAMP5 Sec 5 (product quality functions); EU Annex 11 Sec 1 | **Critical** — product quality functions require critical-level testing; missing assessment means testing may be inadequate | Look for statements linking system function to product quality parameters |
| Regulatory submission impact assessed | URS must identify whether data from this system is used in regulatory submissions | GAMP5 Sec 5 (regulatory submission functions); FDA §11.10(a) | **Major** — regulatory submission data requires highest data integrity assurance; missing assessment risks submission data reliability | Look for statements about regulatory submissions: "Data generated by this system is used in regulatory submissions" or "not used in submissions" |
| Data integrity impact assessed | URS must assess whether the system creates, modifies, maintains, or transmits GxP records | FDA §11.10(a); EU Annex 11 Sec 5; ALCOA+ all principles | **Critical** — data integrity is the foundation of GxP compliance; missing assessment means ALCOA+ requirements may not be addressed | Look for explicit data integrity statement and connection to audit trail and access control requirements |
| Predicate rule applicability assessed | URS must identify which specific predicate rules (FDA regulations other than Part 11 that require the records in question) apply to this system | FDA 21 CFR Part 11 §11.1 (predicate rules define which records must comply); FDA 2003 Part 11 Guidance | **Major** — without identifying predicate rules, the scope of Part 11 applicability cannot be determined | Look for statements such as "Records created by this system are required by 21 CFR Part 211.188 (batch records)" |

---

## Section 4: Requirements Quality Review

Review individual requirements in the URS for completeness, clarity, testability, and traceability.

### Completeness Checks

| Check | Requirement | Regulatory Basis | Severity if Missing |
|-------|-------------|-----------------|---------------------|
| All functional requirements documented | Every function the system must perform is stated as a numbered requirement | GAMP5 Sec 9 (URS completeness criterion); EU Annex 11 Sec 4 | **Critical** — missing functional requirements create untested system functions |
| All data requirements documented | Requirements for data creation, storage, retrieval, modification, and deletion are stated | ALCOA+ Complete; EU Annex 11 Sec 5; FDA §11.10(b) | **Critical** — unspecified data requirements lead to data integrity gaps |
| All interface requirements documented | Every interface to another system is described with data flow, format, and frequency | GAMP5 Sec 9; EU Annex 11 Sec 5 | **Major** — unspecified interfaces create unvalidated data flows |
| All performance requirements documented | Response time, availability, throughput, and capacity are quantified | GAMP5 Sec 9 (non-functional requirements); EU Annex 11 Sec 4 | **Minor** — system may be functional but operationally unusable; no contractual basis for performance failures |
| All security requirements documented | Authentication, authorisation, access control, and audit trail requirements are stated | FDA §11.10(d)(g); EU Annex 11 Sec 12; ALCOA+ Attributable | **Critical** — missing security requirements lead to uncontrolled access and unattributable records |
| All regulatory requirements documented | FDA Part 11, EU Annex 11, and ALCOA+ requirements applicable to this system are explicitly stated | FDA §11.10(a); EU Annex 11 Sec 4; GAMP5 Sec 9 | **Critical** — regulatory requirements assumed rather than stated cannot be verified as satisfied |
| All operational requirements documented | Requirements for system availability, downtime procedures, support, and maintenance are stated | EU Annex 11 Sec 16; GAMP5 Sec 4 (Operation Phase) | **Minor** — operational gaps discovered post-go-live with no contractual or procedural basis for resolution |
| Non-functional requirements included | Requirements for performance, reliability, maintainability, and scalability are addressed | GAMP5 Sec 9; EU Annex 11 Sec 4 | **Minor** — system may meet functional requirements but fail in operational use |

### Clarity Checks

| Check | Requirement | Regulatory Basis | Severity if Missing |
|-------|-------------|-----------------|---------------------|
| Each requirement uniquely numbered | Every requirement has a unique identifier (e.g. URS-001, URS-002) enabling Traceability Matrix construction | GAMP5 Sec 9 (traceability readiness); EU Annex 11 Sec 4 | **Critical** — Traceability Matrix cannot be built without unique requirement IDs; validation completeness cannot be demonstrated |
| Each requirement uses clear language | Requirements are written in simple, unambiguous language understandable by IT, QA, and business users | GAMP5 Sec 9 (clarity criterion) | **Major** — ambiguous requirements lead to incorrect system implementation and untestable test scripts |
| No ambiguous terms used | Terms such as "fast", "easy to use", "user friendly", "robust", "appropriate", or "adequate" are not used without quantification | GAMP5 Sec 9 (testability criterion) | **Major** — ambiguous terms cannot be objectively tested; pass/fail criteria cannot be defined |
| No compound requirements | Each requirement states one thing only; requirements using "and", "or", or "/" to combine two separate requirements are split | GAMP5 Sec 9 (clarity criterion) | **Major** — compound requirements create partial pass/fail scenarios and unclear test coverage |
| Each requirement states one thing only | Requirements are atomic — one requirement, one testable outcome | GAMP5 Sec 9 | **Major** — multi-part requirements make test coverage ambiguous |
| Technical jargon explained or avoided | Any technical terms are defined in a glossary or explained in context; requirements use the same terminology consistently | GAMP5 Sec 9; EU Annex 11 Sec 2 (competent users) | **Minor** — requirements misunderstood by testers or users during UAT |

### Testability Checks

| Check | Requirement | Regulatory Basis | Severity if Missing |
|-------|-------------|-----------------|---------------------|
| Each requirement is verifiable | Every requirement can be tested by a specific, practical test method | GAMP5 Sec 9 (testability criterion); EU Annex 11 Sec 4 (validation evidence) | **Critical** — untestable requirements cannot be covered in the Traceability Matrix; validation completeness is impaired |
| Acceptance criteria defined | Requirements state what "pass" looks like — what the system must do to satisfy the requirement | GAMP5 Sec 8 (test pass/fail criteria); EU Annex 11 Sec 4 | **Critical** — without acceptance criteria, test scripts cannot have expected results; testers cannot objectively determine pass or fail |
| Measurable success criteria stated | Quantitative requirements state specific numbers (e.g. "system response time must not exceed 3 seconds for 95% of transactions") | GAMP5 Sec 9 (performance requirements must be quantified) | **Major** — unmeasurable success criteria make performance testing impossible to execute objectively |
| Test approach identifiable from requirement | Reading the requirement, it is clear what type of test would verify it (functional test, security test, load test) | GAMP5 Sec 8 (test type mapping); GAMP5 Sec 3 (Section 3: URS to test type) | **Minor** — test planning takes longer; risk of selecting wrong test approach |
| Performance criteria quantified | All performance requirements include numbers: uptime percentage, response time in seconds, number of concurrent users | GAMP5 Sec 9; EU Annex 11 Sec 4 | **Major** — performance testing cannot produce a pass/fail result against an unquantified target |

### Traceability Checks

| Check | Requirement | Regulatory Basis | Severity if Missing |
|-------|-------------|-----------------|---------------------|
| Requirements traceable to business need | Each requirement connects to a documented business or regulatory reason for existence | GAMP5 Sec 2 (Scalability — unnecessary requirements waste validation effort); GAMP5 Sec 4 | **Minor** — requirements without justification may be out of scope or redundant, wasting validation effort |
| Regulatory requirements explicitly referenced | Each regulatory requirement states the specific regulation and section that drives it (e.g. "Required by FDA §11.10(e)") | GAMP5 Sec 10 (cross-reference); CrossReference_Matrix | **Major** — regulatory requirements cannot be verified as completely covered without explicit citations |
| Risk items traceable to requirements | Functions identified as GxP critical or high-risk in the risk assessment have corresponding requirements in the URS | GAMP5 Sec 5 (risk-based testing requires traceability from risk to requirement to test); EU Annex 11 Sec 1 | **Critical** — risk assessment findings not addressed in the URS mean high-risk functions may be untested |
| Interface requirements cross-referenced | Interface requirements reference the corresponding requirements in the other system's URS or specification | GAMP5 Sec 9; EU Annex 11 Sec 5 | **Minor** — interface requirements managed in isolation increase risk of inconsistency at integration testing |

---

## Section 5: Regulatory Requirements Review

Verify that all applicable regulatory requirements are explicitly addressed in the URS.

### FDA 21 CFR Part 11 Requirements

| Requirement | Section | URS Must State | Severity |
|-------------|---------|----------------|----------|
| System validation commitment | §11.10(a) | "This system will be validated prior to GxP use in accordance with a Validation Plan" | **Critical** |
| Audit trail generation | §11.10(e) | "The system must generate a computer-generated, time-stamped audit trail capturing [named fields] for all GxP record creation, modification, and deletion events" | **Critical** |
| Audit trail protection | §11.10(e) | "Audit trail entries must be read-only and cannot be modified or deleted by any user including system administrators" | **Critical** |
| Audit trail review process | FDA Data Integrity Guidance 2018 | "A procedure for periodic review of audit trails must be defined and implemented" | **Major** |
| Access control mechanism | §11.10(d) | "System access must be limited to authorised individuals through [specified mechanism: username/password, MFA, biometric]" | **Critical** |
| User authentication method | §11.10(d), §11.10(g) | "Each user must have a unique individual account; shared accounts are prohibited for GxP activities" | **Critical** |
| Role based access control | §11.10(d) | "Access rights must be defined by role; users can only access functions and data assigned to their role" | **Critical** |
| Electronic signature details | §11.50, §11.100, §11.200 | "Electronic signatures must include: signatory printed name, date and time, and meaning of signature; credential re-entry is required for each signature" | **Critical** |
| Signature manifestation | §11.50 | "When displayed or printed, the electronic signature manifest must show: [name, date, time, meaning]" | **Critical** |
| Signature to record linking | §11.70 | "Electronic signatures must be permanently linked to their associated records; signed records must be locked against modification" | **Critical** |
| Data backup requirement | §11.10(c) | "GxP data must be backed up [at defined frequency] to [defined location]; backup restoration must be tested [at defined frequency]" | **Critical** |
| Record protection method | §11.10(c) | "GxP records must be protected against unauthorised access, modification, and deletion throughout the retention period" | **Critical** |
| Training requirements | §11.10(i) | "All users must complete documented training on the system and associated SOPs before access is granted" | **Major** |
| Written policies reference | §11.10(j) | "Written policies defining user responsibilities and accountability for electronic signatures must be in place before go-live" | **Major** |
| Document control requirement | §11.10(j) | "System documentation must be version-controlled and stored in the controlled document management system" | **Minor** |

### EU Annex 11 Requirements

| Requirement | Section | URS Must State | Severity |
|-------------|---------|----------------|----------|
| Risk management approach | Section 1 | "A GxP impact assessment and risk assessment will be performed before validation activities begin; validation effort will be proportionate to system risk" | **Critical** |
| Validation lifecycle commitment | Section 4 | "The system will be validated across its full lifecycle from concept through retirement; a Validation Plan will be produced" | **Critical** |
| Data accuracy checks | Section 6 | "Critical manual data entry fields [named in URS] must have accuracy verification controls [specified method: range check / second operator / automated validation]" | **Critical** |
| Data storage requirements | Section 7 | "GxP data must be stored securely in [specified location]; access must be controlled; data must be protected against modification" | **Critical** |
| Printout identification | Section 8 | "All GxP printouts must include: system name, report title, date and time of printing, page numbers, and record identifiers" | **Minor** |
| Change control process | Section 10 | "All changes to system hardware, software, and configuration must follow a documented change control procedure; GxP impact must be assessed before implementation" | **Major** |
| Periodic evaluation plan | Section 11 | "The system will be subject to documented periodic evaluation at [defined frequency]; the first review date will be stated in the Validation Summary Report" | **Major** |
| Security requirements | Section 12 | "Physical and logical security controls must be implemented; individual user accounts required; account lockout must be enforced; periodic access review must be performed" | **Critical** |
| Incident management process | Section 13 | "GxP incidents involving this system must be reported, investigated, and resolved through the incident management process; CAPAs must be implemented and trended" | **Major** |
| Business continuity plan | Section 16 | "A business continuity plan must be in place for this system defining RTO of [X hours] and RPO of [X hours]; backup and recovery procedures must be tested" | **Major** |
| Archiving requirements | Section 17 | "GxP data must be archived in [specified format] for [specified retention period]; archived data must remain readable; readability must be tested at [defined intervals]" | **Major** |
| Supplier assessment plan | Section 3 | "A supplier assessment will be performed for [named suppliers]; a Quality Technical Agreement will be executed before system go-live" | **Major** |

### ALCOA+ Requirements

| Requirement | Section | URS Must State | Severity |
|-------------|---------|----------------|----------|
| Attributable — user identification | ALCOA+ Attributable; FDA §11.10(d) | "Every GxP action in the system must be traceable to the individual user who performed it; shared accounts are prohibited" | **Critical** |
| Legible — data readability | ALCOA+ Legible; EU Annex 11 Sec 8 | "GxP data must be readable and unambiguous in electronic and printed form throughout the retention period" | **Major** |
| Contemporaneous — timestamp requirement | ALCOA+ Contemporaneous; FDA §11.10(e) | "Timestamps on GxP records must be generated automatically by the system from a synchronised clock; backdating is prohibited" | **Critical** |
| Original — raw data preservation | ALCOA+ Original; EU Annex 11 Sec 5 | "Original GxP data must be preserved; overwriting is prohibited; corrections must retain the original value in the audit trail" | **Critical** |
| Accurate — data validation checks | ALCOA+ Accurate; FDA §11.10(h) | "Data entry validation controls must be implemented including [specified controls: range checks, format validation, mandatory fields]" | **Critical** |
| Complete — complete data capture | ALCOA+ Complete; EU Annex 11 Sec 5 | "All GxP data including out-of-specification results must be captured; selective deletion of results is prohibited" | **Critical** |
| Consistent — consistent processes | ALCOA+ Consistent; FDA §11.10(f) | "Date and time formats must be system-enforced and consistent; calculation methods must be locked and validated" | **Major** |
| Enduring — data retention | ALCOA+ Enduring; EU Annex 11 Sec 17 | "GxP data must be retained for [stated period] in a format that remains readable; retention must be technically enforced" | **Major** |
| Available — data accessibility | ALCOA+ Available; EU Annex 11 Sec 16 | "GxP data must be accessible and retrievable within [defined timeframe]; system availability must meet [stated uptime requirement]" | **Major** |

### GAMP5 Requirements

| Requirement | Section | URS Must State | Severity |
|-------------|---------|----------------|----------|
| System category stated | GAMP5 Sec 3 | "This system is classified as GAMP5 Category [number] — [category name]" | **Critical** |
| Category justification provided | GAMP5 Sec 3 | "Category [X] is assigned because [specific justification distinguishing it from adjacent categories]" | **Major** |
| Risk based approach referenced | GAMP5 Sec 5; EU Annex 11 Sec 1 | "Validation effort will be proportionate to system risk as determined by the GxP impact assessment and risk assessment" | **Critical** |
| Lifecycle documentation planned | GAMP5 Sec 4; EU Annex 11 Sec 4 | "Validation will follow the GAMP5 lifecycle approach covering: Validation Plan, URS, [FRS/DS where applicable], IQ, OQ, PQ/UAT, RTM, VSR" | **Major** |
| Supplier assessment planned | GAMP5 Sec 7; EU Annex 11 Sec 3 | "Supplier assessment will be performed for [supplier name]; supplier documentation will be reviewed for leverage opportunities" | **Major** |
| Validation effort proportionate | GAMP5 Sec 2 (Scalability principle) | "The validation approach, documentation level, and testing depth are proportionate to the GAMP5 category and risk level as documented in the Validation Plan" | **Major** |

---

## Section 6: Data Integrity Review

Focused review of data integrity requirements in the URS against ALCOA+ principles and regulatory expectations.

| Check | ALCOA+ Principle | Regulatory Basis | Severity if Missing |
|-------|-----------------|-----------------|---------------------|
| Data integrity statement present | All ALCOA+ | FDA Data Integrity Guidance 2018; EMA Data Integrity Guidance 2016 | **Critical** — fundamental regulatory expectation; URS with no data integrity statement fails to address the most scrutinised area of GxP compliance |
| Raw data definition provided | Original | EU Annex 11 Sec 5; FDA Data Integrity Guidance 2018 | **Critical** — without defining what constitutes raw data for this system, original data preservation requirements cannot be implemented or tested |
| Audit trail scope defined | Attributable, Original | FDA §11.10(e); EU Annex 11 Sec 9 | **Critical** — audit trail must cover specific named fields and events; vague scope leads to gaps in the audit trail record |
| Audit trail content specified | Attributable, Contemporaneous, Original | FDA §11.10(e); EU Annex 11 Sec 9 | **Critical** — URS must specify: user identity, timestamp, field name, old value, new value, reason for change; missing elements create compliance gaps |
| Data ownership identified | Attributable | EU Annex 11 Sec 3 (for cloud systems); ALCOA+ Attributable | **Major** — unclear data ownership is a critical issue for cloud and SaaS systems; who controls and can access the data must be stated |
| Data retention period stated | Enduring | FDA §11.10(c); EU Annex 11 Sec 17; ALCOA+ Enduring | **Major** — retention period must be stated for each GxP data category; generic statements ("retained as required") are not acceptable |
| Data backup frequency specified | Enduring, Available | FDA §11.10(c); EU Annex 11 Sec 7 | **Critical** — backup frequency must match the acceptable RPO; "regularly" is not an acceptable specification |
| Data recovery procedure referenced | Available | EU Annex 11 Sec 16; ALCOA+ Available | **Major** — recovery procedure must exist and be referenced; recovery time must be defined against RTO |
| Access to data controlled | Attributable | FDA §11.10(d); EU Annex 11 Sec 12 | **Critical** — uncontrolled data access is a core data integrity failure; must be explicitly required in the URS |
| Data transfer integrity addressed | Accurate, Complete | FDA §11.10(h); EU Annex 11 Sec 5 | **Major** — for systems that receive or send data to other systems, integrity of transferred data must be verified and error handling specified |
| Data migration approach defined | Original, Accurate, Complete | EU Annex 11 Sec 4; GAMP5 Sec 6 (Data Migration Plan) | **Major** — if legacy data is being migrated, the URS must state this and reference a data migration validation approach |
| Archiving format specified | Legible, Enduring | EU Annex 11 Sec 17; ALCOA+ Legible | **Major** — archive format must be specified to ensure long-term readability; proprietary formats that may become unreadable are a compliance risk |

---

## Section 7: Security Requirements Review

| Check | Regulatory Basis | Severity if Missing |
|-------|-----------------|---------------------|
| User authentication method specified | FDA §11.10(d); EU Annex 11 Sec 12; ALCOA+ Attributable | **Critical** — authentication method must be explicitly stated; assumption of "standard login" is not sufficient |
| Password complexity requirements stated | FDA §11.300; EU Annex 11 Sec 12 | **Major** — password policy must specify minimum length, complexity, expiry interval, and prohibition on reuse |
| Account lockout policy defined | FDA §11.10(d); EU Annex 11 Sec 12 | **Major** — lockout threshold (number of failed attempts before lockout) must be stated; "account lockout enabled" is insufficient |
| Session timeout specified | EU Annex 11 Sec 12; GAMP5 Sec 5 | **Minor** — session timeout duration must be stated; unattended sessions are a data integrity and security risk |
| Role based access control described | FDA §11.10(d); EU Annex 11 Sec 12 | **Critical** — all user roles must be listed with their permitted access; role definitions must be in the URS, not assumed |
| User access review process stated | EU Annex 11 Sec 12 (periodic review); GAMP5 Sec 4 (Operation Phase) | **Major** — EU-specific requirement; access review frequency must be defined; "access is reviewed periodically" is not sufficient |
| Privileged access controls defined | FDA §11.10(d)(g); EU Annex 11 Sec 12 | **Major** — administrator and privileged access must be controlled, logged, and restricted; admin actions must appear in audit trail |
| Remote access controls addressed | FDA §11.300; EU Annex 11 Sec 12, Sec 3 | **Major** — remote access requirements must be stated if remote access is permitted; encryption, individual authentication, and session logging required |
| Physical security requirements stated | EU Annex 11 Sec 12 | **Major** — physical access to servers and infrastructure must be controlled; requirements must be stated for on-premise systems |
| Network security requirements included | EU Annex 11 Sec 12; GAMP5 Sec 3 (Category 1 infrastructure) | **Minor** — network security requirements relevant to the GxP system should be stated or cross-referenced to the infrastructure specification |
| Encryption requirements addressed | EU Annex 11 Sec 12; FDA §11.10(d) | **Minor** — data at rest and in transit encryption requirements should be stated, particularly for cloud-hosted or remote-access systems |

---

## Section 8: Interface Requirements Review

| Check | Regulatory Basis | Severity if Missing |
|-------|-----------------|---------------------|
| All system interfaces identified | GAMP5 Sec 9; EU Annex 11 Sec 5 | **Major** — every interface must be named and described; undocumented interfaces create unvalidated data flows |
| Interface data flows described | GAMP5 Sec 9; EU Annex 11 Sec 5; ALCOA+ Accurate | **Major** — for each interface, URS must state: direction of data flow, data elements transferred, frequency, and trigger |
| Interface validation requirements stated | GAMP5 Sec 8 (integration testing); EU Annex 11 Sec 4 | **Major** — each interface must have a stated validation requirement; interfaces cannot be assumed to work correctly without testing |
| Data format specifications provided | ALCOA+ Accurate, Consistent; EU Annex 11 Sec 5 | **Major** — data format (file type, field structure, encoding) must be specified for each interface to enable integration test design |
| Error handling for interfaces described | ALCOA+ Complete; FDA §11.10(k) | **Major** — URS must state how interface failures are detected, logged, and escalated; silent interface failures are a data integrity risk |
| Interface testing approach referenced | GAMP5 Sec 8 (IQ/OQ/UAT for interfaces); GAMP5 Sec 3 (Category 4) | **Minor** — preferred that URS references the testing approach for each interface to guide test script generation |
| Third party system details provided | EU Annex 11 Sec 3; GAMP5 Sec 7 | **Major** — for each interface to a third-party system, the supplier and system version must be identified to enable supplier assessment planning |

---

## Section 9: Performance Requirements Review

| Check | Regulatory Basis | Severity if Missing |
|-------|-----------------|---------------------|
| System availability requirements stated | EU Annex 11 Sec 16; ALCOA+ Available | **Major** — availability (uptime %) must be stated for GxP systems; GxP process continuity depends on system availability |
| Response time requirements defined | GAMP5 Sec 9 (non-functional requirements); EU Annex 11 Sec 4 | **Minor** — response time must be quantified (e.g. "screen refresh within 3 seconds for 95% of transactions") to enable performance testing |
| Throughput requirements specified | GAMP5 Sec 9; EU Annex 11 Sec 4 | **Minor** — required transaction volume per unit time must be stated for capacity planning and load testing |
| Concurrent user capacity stated | GAMP5 Sec 9; EU Annex 11 Sec 4 | **Minor** — maximum number of concurrent users must be stated; system must be tested at this load |
| Data volume requirements addressed | GAMP5 Sec 9; ALCOA+ Enduring | **Minor** — expected data volumes at go-live and at end of retention period must be stated to ensure storage is appropriately sized |
| Scalability requirements included | GAMP5 Sec 9; EU Annex 11 Sec 4 | **Minor** — if user numbers or data volumes are expected to grow, scalability requirements should be stated |
| Disaster recovery objectives defined | EU Annex 11 Sec 16; ALCOA+ Available | **Major** — recovery objectives (RTO and RPO) must be quantified, not just stated as "as fast as possible" |
| Recovery time objective stated | EU Annex 11 Sec 16; ALCOA+ Available | **Major** — RTO must be specific: "System must be recoverable within [X] hours following a complete system failure" |
| Recovery point objective stated | EU Annex 11 Sec 16; ALCOA+ Available, Enduring | **Major** — RPO must be specific: "No more than [X] hours of GxP data may be lost following a complete system failure" |

---

## Section 10: Review Findings Template

This is the output template the AI agent uses to report URS review findings after completing the checklist assessment.

---

### URS Review Findings Report

**Document Reviewed:** [URS Document Name and Version Number]
**Review Date:** [Date of Review]
**Reviewed By:** AI CSV Validation Assistant — pharma-csv-validator
**Review Basis:** FDA 21 CFR Part 11 | EU GMP Annex 11 | ALCOA+ Principles | GAMP5 (5th Edition)
**Checklist Version Applied:** URS Review Checklist v1.0

---

#### Executive Summary

| Metric | Value |
|--------|-------|
| **Total Checklist Items Assessed** | [Number] |
| **Items Satisfied** | [Number] |
| **Critical Gaps Identified** | [Number] |
| **Major Gaps Identified** | [Number] |
| **Minor Gaps Identified** | [Number] |
| **Overall Compliance Status** | 🔴 Not Ready / 🟡 Conditional / 🟢 Ready |

**Overall Compliance Status Definitions:**
- 🔴 **Not Ready** — One or more Critical gaps identified. Validation must not proceed until all Critical gaps are resolved.
- 🟡 **Conditional** — No Critical gaps; one or more Major gaps identified. Validation may proceed with documented risk acceptance, but Major gaps must be resolved before system release.
- 🟢 **Ready** — No Critical or Major gaps. Minor gaps may be addressed in next URS revision cycle.

---

#### Critical Findings

*Critical gaps must be resolved before any validation activity begins. Test scripts cannot be generated against requirements with unresolved Critical gaps.*

| Finding ID | URS Section | Gap Description | Regulation Violated | Requirement to Add | Resolution Priority |
|-----------|-------------|-----------------|--------------------|--------------------|---------------------|
| CF-001 | [Section] | [Description of what is missing or inadequate] | [FDA §XX / EU Annex 11 Sec X / ALCOA+ X / GAMP5 Sec X] | [Exact text the URS should include] | **Resolve before validation begins** |
| CF-002 | [Section] | [Description] | [Reference] | [Required text] | **Resolve before validation begins** |

---

#### Major Findings

*Major gaps must be resolved before the system is released for GxP use. Validation may proceed with documented justification, but release is blocked until all Major findings are addressed.*

| Finding ID | URS Section | Gap Description | Regulation Violated | Requirement to Add | Resolution Priority |
|-----------|-------------|-----------------|--------------------|--------------------|---------------------|
| MF-001 | [Section] | [Description of what is missing or inadequate] | [Reference] | [Required text] | **Resolve before release** |
| MF-002 | [Section] | [Description] | [Reference] | [Required text] | **Resolve before release** |

---

#### Minor Findings

*Minor gaps should be addressed in the next scheduled URS revision. They do not block validation or release.*

| Finding ID | URS Section | Gap Description | Regulation Violated | Recommendation | Resolution Priority |
|-----------|-------------|-----------------|--------------------|--------------------|---------------------|
| mf-001 | [Section] | [Description of improvement opportunity] | [Reference] | [Suggested improvement] | **Address in next revision** |
| mf-002 | [Section] | [Description] | [Reference] | [Suggestion] | **Address in next revision** |

---

#### Recommendations

| Priority | Recommendation | Regulatory Basis | Impact if Not Addressed |
|----------|---------------|-----------------|------------------------|
| 1 — Critical | [Most urgent recommendation] | [Regulation] | [Consequence of non-action] |
| 2 — Critical | [Second urgent recommendation] | [Regulation] | [Consequence] |
| 3 — Major | [Major recommendation] | [Regulation] | [Consequence] |
| 4 — Major | [Major recommendation] | [Regulation] | [Consequence] |
| 5 — Minor | [Minor recommendation] | [Regulation] | [Consequence] |

---

#### Positive Observations

The following URS requirements are well-documented and demonstrate good practice that should be retained and used as a model for other sections:

| Observation ID | URS Section | Requirement | Why it is Good Practice |
|---------------|-------------|-------------|------------------------|
| PO-001 | [Section] | [Requirement text or summary] | [Why this meets or exceeds regulatory expectations] |
| PO-002 | [Section] | [Requirement text or summary] | [Why this is good practice] |

---

## Section 11: URS Improvement Guidance

This section provides specific, actionable guidance for addressing the most common URS gaps identified during AI-assisted review. Use these examples to improve the URS before resubmitting for review.

---

### Gap 1: Vague Audit Trail Requirement

**Gap Description:** URS states "the system must have an audit trail" without specifying what events are captured, what data elements are recorded, who can access it, or how it is protected.

**Why It Matters:** An audit trail requirement that does not specify scope and content cannot be implemented correctly or tested objectively. The validation team will not know which fields require audit trail coverage, and the OQ cannot verify a specific expected result.

**How to Fix It:** Rewrite the requirement to specify: (a) which data fields and actions trigger an audit trail entry, (b) what each entry must contain, (c) how the audit trail is protected, and (d) the review process.

**Example of Good Requirement Language:**
> "URS-047: The system shall generate an automated audit trail for all GxP-relevant data entry, modification, and deletion events. Each audit trail entry shall capture: user identity (username), date and time (system-generated from synchronised clock), the name of the field changed, the value before the change (prior value), the value after the change (new value), and the reason for change (where the reason field is applicable). Audit trail entries shall be read-only; no user, including system administrators, shall be able to modify or delete audit trail entries. The audit trail shall be retained for the life of the associated GxP record. Required by: FDA 21 CFR Part 11 §11.10(e); EU Annex 11 Section 9; ALCOA+ Attributable, Contemporaneous, Original."

**Regulatory Citation:** FDA §11.10(e); EU Annex 11 Section 9; ALCOA+ Attributable, Contemporaneous, Original

---

### Gap 2: Missing User Authentication Details

**Gap Description:** URS states "the system must require user login" or "access will be controlled" without specifying the authentication method, password requirements, or prohibition on shared accounts.

**Why It Matters:** Without specific authentication requirements, the system may be implemented with weak passwords, no lockout, or shared accounts — all of which are critical data integrity failures and common FDA Warning Letter findings.

**How to Fix It:** Add a dedicated security requirements section specifying every aspect of the authentication mechanism.

**Example of Good Requirement Language:**
> "URS-031: The system shall require individual user authentication using a unique username and password. Shared accounts are prohibited for any GxP activity. Passwords shall meet the following minimum requirements: minimum 10 characters, include uppercase, lowercase, numeric, and special characters, expire every 90 days, and the last 10 passwords cannot be reused. The system shall automatically lock a user account after 5 consecutive failed login attempts. Locked accounts may only be unlocked by a system administrator. Required by: FDA 21 CFR Part 11 §11.10(d), §11.300; EU Annex 11 Section 12; ALCOA+ Attributable."

**Regulatory Citation:** FDA §11.10(d), §11.300; EU Annex 11 Section 12; ALCOA+ Attributable

---

### Gap 3: No Data Retention Period Specified

**Gap Description:** URS does not state how long GxP data must be retained, or states only "data will be retained as required by applicable regulations" without specifying the period.

**Why It Matters:** Without a defined retention period, the system cannot be configured to enforce retention, records may be deleted prematurely, and the organisation cannot demonstrate compliance with its retention obligations during an inspection.

**How to Fix It:** Identify the applicable predicate rule (e.g. 21 CFR Part 211.180 for batch records), determine the required retention period, and state it explicitly in the URS.

**Example of Good Requirement Language:**
> "URS-068: GxP batch record data shall be retained in the system for a minimum of 1 year after the expiry date of the batch, or 3 years after the batch release date, whichever is longer, in accordance with 21 CFR Part 211.180. The system shall technically prevent deletion of records before the defined retention period expires. Following the retention period, records shall be archived to [defined archive system] before deletion from the active system. Required by: FDA 21 CFR Part 11 §11.10(c); EU Annex 11 Section 17; ALCOA+ Enduring."

**Regulatory Citation:** FDA §11.10(c); 21 CFR Part 211.180; EU Annex 11 Section 17; ALCOA+ Enduring

---

### Gap 4: Absent Electronic Signature Details

**Gap Description:** URS states "the system will support electronic signatures for record approval" without specifying what components the signature must contain, what credential re-entry is required, or how the signature is linked to the record.

**Why It Matters:** Electronic signatures without the required components (printed name, date/time, meaning) are non-compliant with FDA Part 11 Subpart C. A signature that can be detached from its record or applied without credential re-entry has no evidentiary value.

**How to Fix It:** Add a complete electronic signature requirements section specifying all FDA Part 11 Subpart C elements.

**Example of Good Requirement Language:**
> "URS-052: The system shall support electronic signatures for GxP record approvals. Each electronic signature shall: (a) require re-entry of the signatory's unique username and password at the time of signing; (b) display and permanently record the signatory's printed name, date and time of signing (system-generated), and the meaning of the signature (e.g. 'Reviewed', 'Approved', 'Released'); (c) be permanently and inseparably linked to the signed record; (d) lock the record against modification following signature; and (e) be captured in the audit trail. Required by: FDA 21 CFR Part 11 §11.50, §11.70, §11.100, §11.200; EU Annex 11 Section 14; ALCOA+ Attributable."

**Regulatory Citation:** FDA §11.50, §11.70, §11.100, §11.200; EU Annex 11 Section 14; ALCOA+ Attributable

---

### Gap 5: Missing Backup Requirements

**Gap Description:** URS does not address data backup, or states only "data will be backed up" without specifying frequency, location, retention of backup copies, or requirement to test restoration.

**Why It Matters:** Without specific backup requirements, the system may be backed up infrequently, backups may be stored at the same physical location as the primary server, and restoration may never be tested. These are all common inspection findings and represent genuine data loss risk.

**How to Fix It:** Add explicit backup requirements covering frequency, location, retention, and restoration testing.

**Example of Good Requirement Language:**
> "URS-071: GxP data shall be automatically backed up daily to a separate physical location from the primary server. Backup media shall be retained for a minimum of 90 days. Backup restoration shall be tested at least annually; restoration test results shall be documented and retained as part of the system's operational records. The backup procedure shall be documented in a standard operating procedure approved before system go-live. Required by: FDA 21 CFR Part 11 §11.10(c); EU Annex 11 Section 7; ALCOA+ Enduring, Available."

**Regulatory Citation:** FDA §11.10(c); EU Annex 11 Sections 7 and 16; ALCOA+ Enduring, Available

---

### Gap 6: No Performance Criteria Stated

**Gap Description:** URS states "the system must perform adequately" or "response times must be acceptable" without quantifying performance expectations.

**Why It Matters:** Unquantified performance requirements cannot be tested objectively. The system may be released with performance that is technically functional but operationally unusable, with no contractual or validation basis for remediation.

**How to Fix It:** Replace qualitative performance statements with quantified, testable criteria.

**Example of Good Requirement Language:**
> "URS-084: The system shall respond to user data entry and retrieval requests within 3 seconds for 95% of transactions under normal operating load (defined as up to 50 concurrent users). The system shall maintain a minimum availability of 99.5% during defined operational hours (Monday to Friday, 06:00–22:00). System maintenance windows shall not exceed 4 hours per week during non-operational hours. Required by: GAMP5 Section 9 (non-functional requirements); EU Annex 11 Section 4."

**Regulatory Citation:** GAMP5 Section 9; EU Annex 11 Section 4; ALCOA+ Available

---

### Gap 7: Untestable Requirements

**Gap Description:** URS contains requirements such as "the system must be user friendly", "the system must be intuitive", "the system must handle data appropriately", or "the system must be secure" — none of which can be objectively tested.

**Why It Matters:** Untestable requirements cannot be included in the Traceability Matrix. Validation completeness cannot be demonstrated for requirements without test evidence. The system may be released without verification of critical expected behaviours.

**How to Fix It:** Replace subjective requirements with specific, measurable, objectively testable requirements.

**Example — Before (untestable):** *"The system must be user friendly and provide an intuitive interface."*

**Example — After (testable):**
> "URS-091: The system shall display field-level validation error messages that identify the specific field in error and the correct input format, within 1 second of the user attempting to save an invalid entry. New users shall be able to complete the standard sample registration workflow without system administrator assistance after completing the approved training module, as verified during UAT."

**Regulatory Citation:** GAMP5 Section 9 (testability criterion); EU Annex 11 Section 4

---

### Gap 8: Missing Regulatory References

**Gap Description:** URS contains requirements for audit trails, access controls, and electronic signatures, but does not cite the specific regulatory section that drives each requirement.

**Why It Matters:** Without regulatory citations, requirements may be modified or removed during URS revisions without the reviewer recognising the regulatory impact. The AI agent cannot verify that all regulatory obligations are addressed without explicit mapping between requirements and regulations.

**How to Fix It:** Add a regulatory citation to every requirement that is driven by a regulation, using the format "Required by: [regulation and section]".

**Example of Good Requirement Language:**
> "URS-033: The system shall restrict access to GxP data and functionality to authorised individuals only. Access rights shall be based on defined user roles. Users shall only be able to access the functions and data required for their specific job duties. Required by: FDA 21 CFR Part 11 §11.10(d), §11.10(g); EU Annex 11 Section 12; ALCOA+ Attributable; GAMP5 Section 5 (critical function — data integrity)."

**Regulatory Citation:** FDA §11.10(d), §11.10(g); EU Annex 11 Section 12; ALCOA+ Attributable

---

### Gap 9: No GAMP5 Category Stated

**Gap Description:** URS does not assign a GAMP5 system category or justify the classification, leaving the validation approach undefined.

**Why It Matters:** The GAMP5 category determines the entire validation approach: which documents are required, what level of supplier testing can be leveraged, how extensively the system must be tested, and what risk-based justifications are needed. Without a category, the validation team cannot plan the project.

**How to Fix It:** Add a system classification section to the URS stating the category and the justification.

**Example of Good Requirement Language:**
> "System Classification: This system is classified as GAMP5 Category 3 — Configured Software. Classification rationale: The system is a commercial off-the-shelf (COTS) application (Supplier: [Name]; Product: [Name]; Version: [X.X]) that will be configured by the user to meet company-specific requirements. No custom code will be developed. Configuration will include: user roles, workflow definitions, report templates, and data field specifications. The system is not used as supplied without configuration, and does not include any custom code; therefore Category 4 does not apply. The system is not bespoke software written from scratch; therefore Category 5 does not apply."

**Regulatory Citation:** GAMP5 Section 3 (system categories); GAMP5 Section 12 (misconception: category must be formally assigned and justified)

---

### Gap 10: Absent Data Integrity Statement

**Gap Description:** URS does not contain a data integrity statement and does not reference ALCOA+ principles, FDA Data Integrity Guidance, or EMA Data Integrity Guidance.

**Why It Matters:** Data integrity is the most scrutinised area in both FDA and EU regulatory inspections. A URS with no data integrity statement signals to inspectors and auditors that the validation team has not considered this fundamental requirement. Systems configured without ALCOA+ guidance are highly likely to have data integrity vulnerabilities.

**How to Fix It:** Add a dedicated data integrity requirements section to the URS that addresses each ALCOA+ principle as it applies to this system.

**Example of Good Requirement Language:**
> "Data Integrity Requirements (Section X.X): This system creates, modifies, maintains, and transmits GxP records. All GxP data managed by this system shall comply with ALCOA+ data integrity principles in accordance with FDA Data Integrity Guidance (2018) and EMA Data Integrity Guidance (2016). Specifically: (A) All data entries shall be attributable to a named individual user; (L) All data shall be legible in electronic and printed form throughout the retention period; (C) Timestamps shall be system-generated and tamper-resistant; (O) Original data values shall be preserved when corrections are made; (A) Data entry validation shall prevent inaccurate entries; (C) All GxP data shall be captured completely including out-of-specification results; (C) Processes and data formats shall be applied consistently; (E) Data shall be retained for [stated period]; (A) Data shall be accessible within [stated timeframe] when required. Required by: FDA 21 CFR Part 11; EU Annex 11 Sections 5, 6, 7, 9; ALCOA+ all principles; GAMP5 Section 5."

**Regulatory Citation:** FDA 21 CFR Part 11 §11.10(a)(b)(c)(e); EU Annex 11 Sections 5, 6, 7, 9; ALCOA+ all nine principles; FDA Data Integrity Guidance 2018; EMA Data Integrity Guidance 2016

---

*Document Version 1.0 | URS Review Checklist Template | For use by CSV Validation AI Agent*
*Regulatory Basis: FDA 21 CFR Part 11 | EU GMP Annex 11 | ALCOA+ Principles | GAMP5 (5th Edition)*
*Cross-reference: ALCOA_Plus_Principles.md | CrossReference_Matrix.md | GAMP5_Reference.md*
