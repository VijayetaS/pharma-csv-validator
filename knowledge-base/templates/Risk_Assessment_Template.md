---
Document: Risk Assessment Template
Purpose: AI-generated risk assessments for GxP computerised systems
Used By: CSV Validation AI Agent
Layer: Industry Standard Templates Layer
Version: 1.0
Regulatory Basis: GAMP5 Risk Based Approach, ICH Q9, FDA 21 CFR Part 11, EU Annex 11, ALCOA+
---

# GxP Computerised System Risk Assessment Template
## AI-Generated Pharmaceutical Validation Risk Assessment

---

## What is GxP Risk Assessment?

### Purpose of Risk Assessment in CSV

A GxP risk assessment for a computerised system establishes the basis for all validation activities — it determines which system functions are critical, how much testing is required, what documentation must be produced, and where validation effort should be concentrated. Without a formal risk assessment, validation effort is applied uniformly regardless of whether a function affects patient safety or is purely administrative. This wastes resources on low-risk functions while potentially under-testing critical ones.

The risk assessment answers three foundational questions:
1. **Is this system GxP relevant?** — Does it create, modify, maintain, or transmit records required by GxP regulations?
2. **Which functions are critical?** — Which specific functions directly affect patient safety, product quality, or data integrity?
3. **How much validation is proportionate?** — What level of testing, documentation, and control is appropriate given the risk?

### Regulatory Basis for the Risk-Based Approach

| Regulation | Risk Management Requirement |
|------------|-----------------------------|
| EU GMP Annex 11 Section 1 | Risk management shall be applied throughout the system lifecycle; validation effort must be proportionate to risk |
| GAMP5 Section 2 (Scalability and Flexibility) | Validation effort must be proportionate to the complexity and risk of the system |
| GAMP5 Section 3 (Science and Risk Based Approach) | All validation decisions must be based on documented risk assessment, not habit or precedent |
| ICH Q9 (Quality Risk Management) | Provides the framework for risk identification, analysis, evaluation, control, and review |
| ICH Q10 (Pharmaceutical Quality System) | Risk management is a foundational element of the pharmaceutical quality system lifecycle |
| FDA 21 CFR Part 11 Guidance (2003) | Explicitly endorses a risk-based approach to determine Part 11 compliance obligations |
| MHRA Data Integrity Guidance 2021 | Risk-based approach to data governance; risk proportionate controls required |

### GAMP5 Risk Management Principles

GAMP5 establishes that risk management in CSV is not a one-time exercise but a continuous activity throughout the system lifecycle:

- **Risk assessment before validation planning** — The risk assessment must be completed and approved before the Validation Plan is finalised, because the risk level drives the validation strategy
- **Risk-based testing** — Critical functions receive comprehensive testing (positive, negative, boundary); low-risk functions receive basic verification only
- **Risk-based documentation** — Category 5 systems require more documentation than Category 1; risk justifies the difference
- **Ongoing risk management** — The risk assessment is reviewed during periodic system evaluations and updated when significant changes occur
- **Documented rationale** — Every risk decision must be documented; applying less than maximum effort must be justified, not assumed

### ICH Q9 Alignment

ICH Q9 defines a structured risk management process that aligns with GAMP5:

| ICH Q9 Step | CSV Application |
|-------------|----------------|
| Risk Identification | Identify all system functions; determine GxP relevance of each |
| Risk Analysis | Assess probability of failure and severity of impact for each function |
| Risk Evaluation | Score each risk; compare against risk acceptance criteria |
| Risk Control | Define mitigations; assign to test scripts; reduce residual risk to acceptable level |
| Risk Review | Review risk assessment at periodic evaluation; update when system changes |
| Risk Communication | Document and approve risk assessment; share findings with QA and business owner |

### When Risk Assessment Is Performed

The risk assessment must be performed:
1. **Before the Validation Plan is approved** — The risk assessment output drives the validation strategy
2. **Before test scripts are written** — Test depth and coverage depend on criticality classifications
3. **Before significant system changes** — Change impact assessment must reference the original risk register
4. **During periodic system evaluation** — Confirm risks remain appropriately controlled and no new risks have emerged
5. **Before system retirement** — Confirm all data risks are addressed in the retirement and archiving plan

### Who Performs the Risk Assessment

The risk assessment is a **team activity** — it must not be performed in isolation by a single function:

| Role | Responsibility |
|------|---------------|
| Validation Engineer / Lead | Facilitates the assessment; documents findings; ensures regulatory completeness |
| Process Owner / Business Owner | Provides knowledge of business processes and GxP relevance; approves GxP impact classification |
| IT Representative | Provides technical knowledge of system architecture; assesses technical failure probabilities |
| QA Representative | Reviews regulatory completeness; approves risk classifications; signs off the completed assessment |
| Subject Matter Expert | Contributes process-specific knowledge for complex or specialised GxP functions |

---

## Risk Assessment Header Template

| Field | Content |
|-------|---------|
| System Name | [SYSTEM NAME] |
| System Version | [VERSION] |
| Protocol / Document Number | RA-[SYSTEM ID]-001 |
| GAMP5 Category | [Category 1 / 2 / 3 / 4 / 5 — with justification] |
| GxP Impact | [High / Medium / Low — overall system GxP impact level] |
| Author | [NAME] \| [ROLE] \| [DATE] |
| Reviewer | [NAME] \| [ROLE] \| [DATE] |
| QA Approver | [NAME] \| [ROLE] \| [DATE] |
| Business Owner Approver | [NAME] \| [ROLE] \| [DATE] |
| Assessment Date | [DATE] |
| URS Reference | [URS document number and version] |
| Validation Plan Reference | [VP document number and version — if available at time of RA] |
| Regulatory Basis | [All applicable regulations per validator profile] |
| Review Frequency | [How often this risk assessment will be reviewed — e.g. annually, at each periodic evaluation] |
| Next Review Date | [DATE] |

---

## Section 1: GxP Impact Assessment

The GxP Impact Assessment determines whether the system is in scope for validation and identifies the categories of GxP impact for each system function. Complete this section for every system function before proceeding to criticality classification.

| Function ID | System Function Description | GxP Relevant? (Y/N) | Impact Type | Justification | Regulatory Reference |
|------------|---------------------------|--------------------|-----------|--------------|--------------------|
| F-001 | [Function description] | Y / N | [See impact types below] | [Why this function is or is not GxP relevant] | [FDA section / EU Annex 11 section / predicate rule] |
| F-002 | | | | | |
| F-003 | | | | | |
| F-004 | | | | | |
| F-005 | | | | | |

**Impact Type Definitions:**

| Impact Type | Definition | Examples | Primary Regulatory Reference |
|------------|-----------|---------|------------------------------|
| **Direct Patient Safety** | Function directly affects patient safety — a failure could result in patient harm | Dosing calculation, infusion rate control, patient identification matching | ICH Q9; GAMP5 Section 5 (highest risk classification) |
| **Product Quality** | Function directly affects product quality attributes — a failure could result in a product quality defect | In-process control monitoring, specification checking, batch release data generation | FDA 21 CFR Part 211; EU GMP Part I; GAMP5 Section 5 |
| **Data Integrity** | Function creates, modifies, maintains, or transmits GxP records — failure affects the reliability of the data record | Audit trail generation, electronic signature, data entry validation, record storage | FDA 21 CFR Part 11; EU Annex 11; ALCOA+ all principles |
| **Regulatory Submission** | Function generates or manages data used in regulatory submissions — failure affects submission data reliability | Stability data management, analytical result generation, regulatory document management | FDA §11.10(a); EU Annex 11 Section 4 |
| **Indirect GxP Support** | Function supports GxP activities but does not directly affect patient safety, product quality, or data integrity — failure has an indirect GxP consequence | Training record management, SOP distribution, environmental monitoring scheduling | GAMP5 Section 5 (medium risk) |
| **No GxP Impact** | Function has no connection to GxP activities — failure has no regulatory consequence | Display preferences, email notification formatting, dashboard widget layout | Not subject to GxP validation requirements; document rationale for exclusion |

---

## Section 2: GAMP5 System Category Determination

Determine the GAMP5 category for the system being assessed. The category determines the required validation depth, documentation level, and degree to which supplier testing can be leveraged.

| Category | Name | Description | Typical Examples | Validation Effort Required |
|----------|------|-------------|-----------------|---------------------------|
| **1** | Infrastructure Software | Operating systems, database engines, network software, virtualisation platforms. Does not directly process GxP data but provides the platform on which GxP applications run. | Windows Server, Oracle Database (as platform), VMware vSphere, Active Directory | Infrastructure qualification (IQ focus). Supplier qualification leveraged extensively. Minimal user testing. |
| **2** | Non-configured Software | Standard commercial software used exactly as supplied by the vendor with no configuration or programming. Fixed function that does not vary between installations. | Simple PDF viewer for document display, standard office tools in a non-GxP-critical supporting role | Minimal validation — installation verification and basic functional check. Rationale for Category 2 classification must be documented. |
| **3** | Configured Software | Standard commercial software (COTS) configured by the user to meet specific business and regulatory requirements. No custom code. **Most common category in pharmaceutical CSV.** | LIMS configured for specific workflows, EDMS configured for controlled documents, ERP GxP modules, CDS configured for analytical methods | Full validation lifecycle. Supplier testing leveraged for standard functions. User testing focused on configuration-specific and GxP-critical functions. |
| **4** | Configured Software with Custom Code | COTS software extended with custom code — custom reports, interfaces, scripts, or workflow extensions — in addition to standard configuration. | LIMS with custom instrument interface, ERP with custom-developed batch record report, DMS with custom workflow module | All Category 3 requirements plus: Design Specification for custom elements, code review, unit testing, integration testing. Higher testing burden for custom elements. |
| **5** | Custom Software | Bespoke software written specifically for the organisation. Every aspect is the organisation's responsibility. | Proprietary process control software, in-house developed laboratory data acquisition system, custom statistical analysis tools | Full software development lifecycle validation. All phases from requirements through design, development, testing, IQ/OQ/UAT. No supplier testing leverage. Highest documentation burden. |

**Category Assigned for This System:** Category ___ — [Category Name]

**Justification:** [Explain why this category is correct and why adjacent categories do not apply — e.g. "Category 3 assigned because the system is a COTS LIMS product configured by the user. No custom code has been or will be developed. Category 4 does not apply."]

---

## Section 3: Function Criticality Classification

For every GxP-relevant function identified in Section 1, assign a criticality level. This classification directly determines the test depth required in IQ, OQ, and UAT.

| Function ID | Function Description | GxP Impact Type | Criticality Level | Justification | Testing Required |
|------------|---------------------|----------------|-------------------|--------------|-----------------|
| F-001 | | | Critical / Major / Minor | | IQ / OQ / UAT / All |
| F-002 | | | | | |
| F-003 | | | | | |
| F-004 | | | | | |
| F-005 | | | | | |

**Criticality Level Definitions:**

| Criticality | Definition | Testing Implication |
|-------------|-----------|---------------------|
| **Critical** | Function has a direct impact on patient safety, product quality, or GxP data integrity. A failure in this function could result in patient harm, product quality defect, or loss/falsification of a GxP record. | Mandatory comprehensive testing: positive tests, negative tests, boundary tests, failure mode tests. QA sign-off required on all test results. No exceptions permitted. Failure blocks release. |
| **Major** | Function has an indirect GxP impact. A failure in this function could affect the ability to perform GxP activities reliably, but does not directly harm patients or destroy GxP records. | Standard OQ and UAT testing required. Positive and negative tests. Deviations evaluated for GxP impact before release. |
| **Minor** | Function has no direct or indirect GxP impact. A failure in this function would be a usability or operational issue but would not affect regulatory compliance. | Basic functional verification acceptable. UAT confirmation by end users. No extensive negative testing required. |

---

## Section 4: Risk Scoring Matrix

### Probability Scale

| Score | Level | Definition |
|-------|-------|------------|
| 1 | Rare | Highly unlikely to occur during the system's operational lifetime; no known precedent in similar systems |
| 2 | Unlikely | Could occur occasionally but is not expected; precedent exists but is uncommon in well-controlled environments |
| 3 | Possible | Might occur sometimes during the system's operational lifetime; has been observed in similar systems |
| 4 | Likely | Will probably occur at some point; commonly seen in similar systems without specific mitigations |
| 5 | Almost Certain | Expected to occur; will happen without specific controls; observed in the majority of similar uncontrolled systems |

### Impact Scale

| Score | Level | Definition |
|-------|-------|------------|
| 1 | Negligible | No GxP impact; failure would be an inconvenience only; no effect on patient safety, product quality, or data integrity |
| 2 | Minor | Minimal GxP impact; failure causes a minor deviation; easily corrected; no patient safety or product quality consequence |
| 3 | Moderate | Some GxP impact; failure causes a significant deviation requiring investigation; potential product quality or data reliability implication |
| 4 | Major | Significant GxP impact; failure could result in a product quality defect, data integrity failure, or regulatory non-compliance finding |
| 5 | Critical | Patient safety impact; failure could result in patient harm, product recall, or serious regulatory action (Warning Letter, import alert) |

### Risk Score Calculation

**Risk Score = Probability Score × Impact Score**

### Risk Level Matrix (5×5)

```
IMPACT →
         1-Negligible  2-Minor    3-Moderate  4-Major    5-Critical
P  5-Almost  5 [Y]      10 [O]     15 [R]      20 [R]     25 [R]
R  4-Likely  4 [G]       8 [Y]     12 [O]      16 [R]     20 [R]
O  3-Possible 3 [G]      6 [Y]      9 [Y]      12 [O]     15 [R]
B  2-Unlikely 2 [G]      4 [G]      6 [Y]       8 [Y]     10 [O]
↑  1-Rare     1 [G]      2 [G]      3 [G]       4 [G]      5 [Y]
```

**Risk Level Key:**
| Risk Level | Score Range | Colour | Required Action |
|-----------|------------|--------|----------------|
| **Low** | 1 – 4 | 🟢 Green | Monitor; basic testing acceptable; proportionate validation per GAMP5 |
| **Medium** | 5 – 9 | 🟡 Yellow | Mitigation recommended; OQ testing minimum; document rationale |
| **High** | 10 – 14 | 🟠 Orange | Strong mitigation required; OQ and UAT coverage mandatory |
| **Critical** | 15 – 25 | 🔴 Red | Mandatory testing; full IQ/OQ/UAT coverage; QA sign-off required; unacceptable without mitigation |

---

## Section 5: Risk Register

Complete a risk register entry for every identified risk. For each identified system function with a criticality classification of Critical or Major, at least one risk entry must be present. Low-risk functions that are not GxP relevant may be excluded with a documented justification.

| Risk ID | Function ID | Function | Risk Description | Probability Score | Impact Score | Risk Score | Risk Level | Regulatory Reference | ALCOA+ Principle | Current Controls | Residual Risk After Controls | Mitigation Required? | Test Script Reference |
|---------|------------|----------|-----------------|:-----------------:|:------------:|:----------:|:----------:|---------------------|-----------------|-----------------|:---------------------------:|:--------------------:|---------------------|
| R-001 | F-001 | [Function] | [Description of what could go wrong and its consequence] | [1–5] | [1–5] | [P×I] | 🟢/🟡/🟠/🔴 | [Regulation] | [ALCOA+ principle] | [Controls already in place] | [Risk score with controls applied] | Y / N | [IQ-00X / OQ-00X / UAT-00X] |
| R-002 | | | | | | | | | | | | | |
| R-003 | | | | | | | | | | | | | |

---

## Section 6: Standard Risk Scenarios Library

The following pre-assessed risk scenarios represent the most common GxP risk scenarios for pharmaceutical computerised systems. The AI agent should include all applicable scenarios in the risk register for any GxP system, supplementing them with system-specific risks identified from the URS.

---

### Risk Scenario 1: Audit Trail Disabled or Incomplete

| Field | Value |
|-------|-------|
| **Risk ID** | RS-001 |
| **Risk Description** | The system audit trail is disabled, misconfigured, or does not capture all required GxP data entry, modification, and deletion events. GxP records cannot be attributed to individuals or verified as original. |
| **Probability Score** | 4 — Likely (audit trail configuration failures are common without explicit validation testing) |
| **Impact Score** | 5 — Critical (loss of audit trail means all GxP records in the system are unattributable and potentially suspect) |
| **Risk Score** | 20 — 🔴 Critical |
| **Regulatory Reference** | FDA 21 CFR Part 11 §11.10(e); EU Annex 11 Section 9; ALCOA+ Attributable, Contemporaneous, Original |
| **ALCOA+ Principle** | Attributable, Contemporaneous, Original — all three are dependent on a functioning audit trail |
| **Current Controls** | Audit trail configuration verified during IQ; audit trail function tested during OQ |
| **Mitigation Required** | IQ-005 (Audit Trail Configuration Verification); OQ-003 (Audit Trail Functionality Testing) |
| **Test Script Reference** | IQ-005; OQ-003 |
| **Residual Risk After Mitigation** | Medium (8) — Probability reduced to 2 after IQ and OQ testing confirms correct configuration and function |

---

### Risk Scenario 2: Unauthorised Access to GxP Data

| Field | Value |
|-------|-------|
| **Risk ID** | RS-002 |
| **Risk Description** | A user accesses GxP data or system functions beyond their authorised role, or an unauthorised individual accesses the system, enabling manipulation of GxP records without detection. |
| **Probability Score** | 3 — Possible (role misconfiguration and unauthorised access are regularly found in inspections) |
| **Impact Score** | 4 — Major (unauthorised access to GxP data creates a data integrity risk; records may be modified without appropriate authority) |
| **Risk Score** | 12 — 🟠 High |
| **Regulatory Reference** | FDA 21 CFR Part 11 §11.10(d)(g); EU Annex 11 Section 12; ALCOA+ Attributable |
| **ALCOA+ Principle** | Attributable — records created or modified by unauthorised users cannot be attributed to an authorised, responsible individual |
| **Current Controls** | Role-based access control configured; user accounts individually assigned; password controls in place |
| **Mitigation Required** | IQ-004 (Security Configuration Verification); OQ-001 (User Authentication Testing); OQ-002 (Role Based Access Control Testing) |
| **Test Script Reference** | IQ-004; OQ-001; OQ-002 |
| **Residual Risk After Mitigation** | Low (4) — Probability reduced to 2 after access controls tested and confirmed functional |

---

### Risk Scenario 3: Data Modification Without Audit Trail Capture

| Field | Value |
|-------|-------|
| **Risk ID** | RS-003 |
| **Risk Description** | A GxP data record is modified but the modification is not captured in the audit trail, or the original value is overwritten without retention. The record appears to show the original entry when it has in fact been changed. |
| **Probability Score** | 2 — Unlikely (with audit trail enabled, this requires a system defect or deliberate bypass) |
| **Impact Score** | 5 — Critical (silent data modification is a fundamental data integrity failure; records cannot be trusted) |
| **Risk Score** | 10 — 🟠 High |
| **Regulatory Reference** | FDA 21 CFR Part 11 §11.10(b)(e); EU Annex 11 Section 5; ALCOA+ Original |
| **ALCOA+ Principle** | Original — the original value must be preserved; any modification must be traceable alongside the prior value |
| **Current Controls** | Audit trail configured to capture modification events including prior value (IQ-005); OQ tests verify prior value capture |
| **Mitigation Required** | OQ-003 (Audit Trail Functionality — modification event test); OQ-010 (Data Integrity — original value preservation test) |
| **Test Script Reference** | OQ-003; OQ-010 |
| **Residual Risk After Mitigation** | Low (4) — Probability reduced to 2 after OQ confirms prior value is captured and modification is auditable |

---

### Risk Scenario 4: Electronic Signature Repudiation

| Field | Value |
|-------|-------|
| **Risk ID** | RS-004 |
| **Risk Description** | An electronic signature applied to a GxP record can be repudiated — either because it did not require credential re-entry, the signature can be detached from the record, or the record can be modified after signing without triggering re-signature. |
| **Probability Score** | 2 — Unlikely (requires system misconfiguration or design defect) |
| **Impact Score** | 5 — Critical (repudiable signatures have no legal or regulatory standing; all approvals relying on them are invalid) |
| **Risk Score** | 10 — 🟠 High |
| **Regulatory Reference** | FDA 21 CFR Part 11 §11.50, §11.70, §11.100; EU Annex 11 Section 14; ALCOA+ Attributable |
| **ALCOA+ Principle** | Attributable — electronic signature must uniquely and non-repudiably identify the signatory |
| **Current Controls** | Electronic signature requires credential re-entry per configuration; record locking configured post-signature |
| **Mitigation Required** | OQ-005 (Electronic Signature Testing — credential re-entry, record locking, signature transfer prevention) |
| **Test Script Reference** | OQ-005; UAT-003 (Approval Workflow) |
| **Residual Risk After Mitigation** | Low (4) — Probability reduced to 2 after OQ-005 confirms non-repudiability and record locking |

---

### Risk Scenario 5: Data Loss Due to Backup Failure

| Field | Value |
|-------|-------|
| **Risk ID** | RS-005 |
| **Risk Description** | System backup is not configured correctly, does not execute as scheduled, or backup restoration fails when needed. GxP data is lost following a system failure and cannot be recovered. |
| **Probability Score** | 3 — Possible (backup failures are common without testing; restoration failures are frequently discovered only when recovery is needed) |
| **Impact Score** | 4 — Major (loss of GxP data is a serious data integrity failure; retention obligations cannot be met; product decisions made on lost data may need to be reviewed) |
| **Risk Score** | 12 — 🟠 High |
| **Regulatory Reference** | FDA 21 CFR Part 11 §11.10(c); EU Annex 11 Sections 7 and 16; ALCOA+ Enduring, Available |
| **ALCOA+ Principle** | Enduring — data must survive hardware failures; Available — data must be recoverable when needed |
| **Current Controls** | Backup configured and scheduled during installation (IQ-008); backup destination is separate from primary server |
| **Mitigation Required** | IQ-008 (Backup Configuration Verification); OQ-010 (Data Integrity — backup completeness test); periodic restoration testing per operational SOP |
| **Test Script Reference** | IQ-008; OQ-010 |
| **Residual Risk After Mitigation** | Medium (6) — Residual probability remains at 3 because backup failures can occur post-validation; operational periodic restoration testing is the primary ongoing control |

---

### Risk Scenario 6: Incorrect User Access Permissions

| Field | Value |
|-------|-------|
| **Risk ID** | RS-006 |
| **Risk Description** | User roles are misconfigured such that users have access to functions they should not have (excessive permissions) or cannot access functions they need (insufficient permissions). Excessive permissions create a data integrity and segregation of duties risk. |
| **Probability Score** | 3 — Possible (role misconfiguration is common in complex systems without thorough access control testing) |
| **Impact Score** | 4 — Major (excessive access enables unauthorised data modification; insufficient access disrupts the GxP process; both are inspection findings) |
| **Risk Score** | 12 — 🟠 High |
| **Regulatory Reference** | FDA 21 CFR Part 11 §11.10(d)(g); EU Annex 11 Section 12; ALCOA+ Attributable |
| **ALCOA+ Principle** | Attributable — access controls ensure that each user can only perform actions authorised for their role |
| **Current Controls** | Role-based access control configured per Configuration Specification; security configuration verified in IQ-004 |
| **Mitigation Required** | OQ-002 (Role Based Access Control Testing — test every role, permitted access, and denied access) |
| **Test Script Reference** | IQ-004; OQ-002; UAT-005 (User Management Workflow) |
| **Residual Risk After Mitigation** | Low (4) — Probability reduced to 2 after OQ-002 verifies all roles and access boundaries |

---

### Risk Scenario 7: System Clock Manipulation

| Field | Value |
|-------|-------|
| **Risk ID** | RS-007 |
| **Risk Description** | The system clock is not synchronised to an authoritative time source, or the clock can be manually adjusted by users or administrators, enabling backdating of GxP records and audit trail entries. |
| **Probability Score** | 2 — Unlikely (requires deliberate manipulation or unsecured clock configuration) |
| **Impact Score** | 5 — Critical (backdated timestamps on GxP records destroy the contemporaneous nature of the records; any record in the system may be falsified) |
| **Risk Score** | 10 — 🟠 High |
| **Regulatory Reference** | FDA 21 CFR Part 11 §11.10(e); EU Annex 11 Section 9; ALCOA+ Contemporaneous |
| **ALCOA+ Principle** | Contemporaneous — timestamps must reflect the actual time of the activity; clock manipulation enables backdating |
| **Current Controls** | NTP synchronisation configured and verified during IQ-007; clock modification attempt logged in security audit trail |
| **Mitigation Required** | IQ-007 (Network Connectivity — NTP synchronisation verification); OQ-003 (Audit Trail — timestamp accuracy test) |
| **Test Script Reference** | IQ-007; OQ-003 |
| **Residual Risk After Mitigation** | Low (4) — Probability reduced to 2 after NTP synchronisation is confirmed and clock modification is shown to be logged |

---

### Risk Scenario 8: Shared User Credentials

| Field | Value |
|-------|-------|
| **Risk ID** | RS-008 |
| **Risk Description** | Multiple users share a single login account for GxP data entry (e.g. a shared "lab" or "analyst" account). GxP records cannot be attributed to a specific individual. All data created under the shared account is unattributable. |
| **Probability Score** | 3 — Possible (shared accounts are frequently discovered in laboratory and manufacturing systems; they are among the most common FDA Warning Letter findings) |
| **Impact Score** | 5 — Critical (shared accounts make all GxP records in the system unattributable — a fundamental data integrity failure that casts doubt on every record created under the shared account) |
| **Risk Score** | 15 — 🔴 Critical |
| **Regulatory Reference** | FDA 21 CFR Part 11 §11.10(d); EU Annex 11 Section 12; ALCOA+ Attributable |
| **ALCOA+ Principle** | Attributable — the foundation of data integrity; every GxP action must be traceable to a named, responsible individual |
| **Current Controls** | URS explicitly prohibits shared accounts; individual user accounts required per Configuration Specification |
| **Mitigation Required** | IQ-006 (User Account Configuration — verify all accounts are individually assigned); OQ-001 (User Authentication — verify no shared accounts); periodic user access review per operational SOP |
| **Test Script Reference** | IQ-004; IQ-006; OQ-001; OQ-002 |
| **Residual Risk After Mitigation** | Medium (6) — Residual probability remains at 3 because shared accounts can be created post-validation; operational access review is the ongoing control |

---

### Risk Scenario 9: Uncontrolled System Changes

| Field | Value |
|-------|-------|
| **Risk ID** | RS-009 |
| **Risk Description** | Changes to the system (software updates, configuration changes, hardware modifications) are made without going through the formal change control process. The validated state is compromised without detection; the system may no longer perform as validated. |
| **Probability Score** | 3 — Possible (uncontrolled changes to validated systems are common, especially for security patches applied outside of change control) |
| **Impact Score** | 4 — Major (uncontrolled changes may alter validated behaviour; the system can no longer be considered in a known, controlled, validated state) |
| **Risk Score** | 12 — 🟠 High |
| **Regulatory Reference** | EU Annex 11 Section 10; FDA 21 CFR Part 11 §11.10(k); ALCOA+ Consistent |
| **ALCOA+ Principle** | Consistent — system behaviour must be consistent and predictable; uncontrolled changes destroy this consistency |
| **Current Controls** | Change control procedure in place per approved SOP; configuration baseline documented in IQ-003 |
| **Mitigation Required** | Change control SOP referenced in Validation Summary Report; IQ-003 (Configuration Baseline — establishes baseline for all future change assessment); periodic review monitors change history |
| **Test Script Reference** | IQ-003; Change Control SOP reference |
| **Residual Risk After Mitigation** | Low (4) — Probability reduced to 2 when change control SOP is enforced and a configuration baseline is in place |

---

### Risk Scenario 10: Data Migration Errors

| Field | Value |
|-------|-------|
| **Risk ID** | RS-010 |
| **Risk Description** | During migration of GxP data from a legacy system to a new system, data is lost, corrupted, truncated, or incorrectly transformed. Decisions made on the basis of migrated data in the new system are made on unreliable data. |
| **Probability Score** | 4 — Likely (data migration errors are common without a formal, validated migration protocol; data format differences and character encoding issues frequently cause silent data corruption) |
| **Impact Score** | 5 — Critical (migrated data forms the basis of product decisions, batch release records, and regulatory submissions; corrupted migrated data can lead to incorrect regulatory decisions) |
| **Risk Score** | 20 — 🔴 Critical |
| **Regulatory Reference** | EU Annex 11 Section 4; ALCOA+ Original, Accurate, Complete |
| **ALCOA+ Principle** | Original (migrated data must match the source exactly); Accurate (no transformation errors); Complete (no records lost during migration) |
| **Current Controls** | Data Migration Plan approved; migration protocol includes reconciliation step to compare record counts and sample field values |
| **Mitigation Required** | Data migration validation protocol (separate document); UAT-006 (GxP Compliance Verification — includes confirmation that migrated data is usable); reconciliation report approved by QA |
| **Test Script Reference** | Data Migration Validation Protocol; UAT-006 |
| **Residual Risk After Mitigation** | Medium (6) — Probability reduced to 3 after migration validation; residual risk acknowledges that 100% field-level comparison may not be feasible for very large data sets |

---

## Section 7: Risk Mitigation Tracking Table

For every risk identified with a mitigation action required, track completion of the mitigation to closure. The risk assessment is not complete until all High and Critical risks have confirmed mitigations in place.

| Risk ID | Risk Level | Mitigation Action | Responsible Person | Target Completion Date | Actual Completion Date | Evidence of Completion | Residual Risk Score After Mitigation | Accepted By (Name / Role) | Acceptance Date |
|---------|-----------|------------------|--------------------|----------------------|-----------------------|-----------------------|:------------------------------------:|--------------------------|----------------|
| RS-001 | 🔴 Critical | Execute IQ-005 and OQ-003; confirm audit trail passes | Validation Engineer | [DATE] | | IQ-005 Pass; OQ-003 Pass | | QA Manager | |
| RS-002 | 🟠 High | Execute IQ-004, OQ-001, OQ-002; confirm all access controls pass | Validation Engineer | [DATE] | | IQ-004 Pass; OQ-001 Pass; OQ-002 Pass | | QA Manager | |
| RS-003 | 🟠 High | Execute OQ-003 and OQ-010; confirm prior value capture | Validation Engineer | [DATE] | | OQ-003 Pass; OQ-010 Pass | | QA Manager | |
| RS-004 | 🟠 High | Execute OQ-005; confirm e-signature non-repudiability | Validation Engineer | [DATE] | | OQ-005 Pass | | QA Manager | |
| RS-005 | 🟠 High | Execute IQ-008 and OQ-010; establish periodic restoration testing SOP | IT Lead + Validation Engineer | [DATE] | | IQ-008 Pass; OQ-010 Pass; Restoration SOP approved | | QA Manager | |
| RS-006 | 🟠 High | Execute OQ-002; confirm all roles and denied access | Validation Engineer | [DATE] | | OQ-002 Pass | | QA Manager | |
| RS-007 | 🟠 High | Execute IQ-007 (NTP) and OQ-003 (timestamp accuracy) | IT Lead + Validation Engineer | [DATE] | | IQ-007 NTP confirmed; OQ-003 Pass | | QA Manager | |
| RS-008 | 🔴 Critical | Execute IQ-006 and OQ-001; establish periodic access review SOP | System Administrator + Validation Engineer | [DATE] | | IQ-006 Pass; OQ-001 Pass; Access Review SOP approved | | QA Manager | |
| RS-009 | 🟠 High | Document configuration baseline (IQ-003); approve change control SOP | IT Lead | [DATE] | | IQ-003 Pass; Change Control SOP approved | | QA Manager | |
| RS-010 | 🔴 Critical | Execute data migration validation protocol; QA approve reconciliation report | Validation Engineer + IT Lead | [DATE] | | Migration reconciliation report approved | | QA Manager | |
| [R-0XX] | | [System-specific risk] | | | | | | | |

---

## Section 8: Regulatory Reference by Risk Level

| Risk Level | Score | Required Validation Action | Regulatory Basis | Testing Depth |
|-----------|-------|--------------------------|-----------------|---------------|
| 🔴 **Critical** | 15–25 | **Mandatory testing — no exceptions.** Full IQ, OQ, and UAT coverage required. Positive, negative, and boundary testing for all Critical functions. QA sign-off required on each test result. Unresolved Critical deviations block go-live. Cannot be risk-accepted without QA Director approval and documented justification. | FDA 21 CFR Part 11 §11.10(a); EU Annex 11 Sections 1 and 4; GAMP5 Section 5 (Critical functions); ICH Q9 | Comprehensive: IQ qualification + OQ positive/negative/boundary + UAT end-to-end business scenario + QA independent review |
| 🟠 **High** | 10–14 | **Strong mitigation required.** OQ and UAT coverage mandatory. Positive and negative tests. Deviations must be resolved or formally risk-accepted before go-live. Evidence of mitigation effectiveness required. | EU Annex 11 Section 4; GAMP5 Section 5 (High risk functions); ICH Q9 risk reduction | Standard: OQ positive and negative tests + UAT user verification + deviation resolution tracking |
| 🟡 **Medium** | 5–9 | **Mitigation recommended.** OQ coverage minimum. Basic positive testing and at least one negative test. Monitor for changes in risk profile. Periodic review should confirm risk remains Medium after mitigations. | GAMP5 Section 2 (Scalability — proportionate effort); ICH Q9 | Basic: OQ functional testing + UAT confirmation + monitoring |
| 🟢 **Low** | 1–4 | **Monitor only.** Basic functional testing acceptable. No extensive negative testing required. Risk should be reviewed at each periodic evaluation to confirm it has not increased. Document rationale for low-risk classification. | GAMP5 Section 2 (proportionate approach); ICH Q9 | Minimal: Basic OQ functional check + UAT confidence check |

---

## Section 9: Risk Assessment Summary

### Risk Profile Summary

| Risk Level | Number of Risks Identified | Number Mitigated | Residual Risks Requiring Acceptance |
|-----------|:-------------------------:|:----------------:|:-----------------------------------:|
| 🔴 Critical | | | |
| 🟠 High | | | |
| 🟡 Medium | | | |
| 🟢 Low | | | |
| **Total** | | | |

### Validation Strategy Recommendation

Based on the risk assessment above, the following validation approach is recommended:

**Validation Depth:** [Minimal / Standard / Comprehensive — based on the predominant risk level]

**Key Testing Priorities:**
1. [Highest-risk function and its required test coverage]
2. [Second highest-risk function]
3. [Third highest-risk function]

**Additional Recommendations:**
- [Any specific recommendations arising from the risk assessment — e.g. "Supplier audit recommended given RS-005 backup risk", "Data migration protocol required given RS-010 Critical rating"]

### Risk Assessment Sign-Off

| Role | Printed Name | Signature | Date |
|------|-------------|-----------|------|
| Validation Engineer (Author) | | | |
| IT Lead (Reviewer) | | | |
| Business Process Owner (Approver) | | | |
| QA Manager (Approver) | | | |

---

## Section 10: AI Agent Risk Assessment Instructions

---

### Step 1: Read Validator Profile
- Load the confirmed validator profile from Section 0 of the URS Review Checklist
- Identify all applicable regulations (FDA, EU, MHRA, PMDA, ALCOA+, GAMP5) per the profile
- Apply market-specific risk criteria: for EU-only validators, weight EU Annex 11 Section 1 risk management requirements; for FDA-only validators, apply FDA risk-based approach from 2003 Part 11 Guidance; for multi-market, apply the most stringent applicable standard

### Step 2: Read the URS Document
- Parse the URS and extract every system function described
- Assign a Function ID (F-001, F-002, etc.) to each function
- Note any functions where the URS already states GxP relevance or criticality
- Flag any functions where GxP relevance is ambiguous — these require discussion with the process owner

### Step 3: Assess Each Function for GxP Relevance
For every function identified in Step 2:
- Apply the GxP Impact Assessment table (Section 1)
- Determine the impact type: Direct Patient Safety / Product Quality / Data Integrity / Regulatory Submission / Indirect GxP / No GxP Impact
- Assign a criticality level: Critical / Major / Minor
- Document the justification — one sentence explaining why the classification was chosen
- Record the applicable regulatory reference for each GxP-relevant function

### Step 4: Apply the Risk Scoring Matrix
For every GxP-relevant function:
- Assign a Probability Score (1–5) using the Probability Scale in Section 4
- Assign an Impact Score (1–5) using the Impact Scale in Section 4
- Calculate Risk Score = Probability × Impact
- Assign a Risk Level: Green (Low), Yellow (Medium), Orange (High), Red (Critical)
- If assigning Probability 1 (Rare) or 2 (Unlikely) to a Critical impact scenario, explicitly document the justification — low probability does not mean the risk can be dismissed

### Step 5: Map to the Standard Risk Scenarios Library
- Review every risk scenario in Section 6 (RS-001 through RS-010)
- For each scenario, determine if it is applicable to the system being assessed
- If applicable, include the scenario in the risk register with the pre-assessed probability and impact as a starting point; adjust probability based on system-specific factors
- If a scenario is not applicable (e.g. RS-010 Data Migration Errors for a new system with no legacy data), document the exclusion with justification
- Add any system-specific risks identified from the URS that are not covered by the standard scenarios

### Step 6: Generate the Risk Register
- Populate the Risk Register table (Section 5) with all identified risks
- Include all applicable regulatory references per the validator's profile
- Include the ALCOA+ principle(s) most at risk for each scenario
- Confirm that every Critical and Major function from the Function Criticality Classification has at least one corresponding risk register entry
- Ensure no Critical-level functions are without a risk entry and a mitigation plan

### Step 7: Recommend Testing Depth Based on Risk Level
Map each risk register entry to the appropriate test scripts:

| Risk Level | Recommended Tests |
|-----------|------------------|
| 🔴 Critical | IQ qualification of relevant infrastructure + OQ (positive + negative + boundary tests) + UAT (end-to-end business scenario) + QA sign-off |
| 🟠 High | OQ (positive + negative tests) + UAT confirmation |
| 🟡 Medium | OQ (positive test + at least one negative test) |
| 🟢 Low | Basic OQ functional check |

For each risk register entry, populate the **Test Script Reference** column with the specific test IDs from:
- [`IQ_Test_Script_Template.md`](IQ_Test_Script_Template.md) — IQ-001 through IQ-010
- [`OQ_Test_Script_Template.md`](OQ_Test_Script_Template.md) — OQ-001 through OQ-012
- [`UAT_Test_Script_Template.md`](UAT_Test_Script_Template.md) — UAT-001 through UAT-007

### Step 8: Output the Complete Risk Assessment
Assemble the complete risk assessment document in this order:

1. Risk Assessment Header (populated from validator profile and system information)
2. GxP Impact Assessment table (all system functions assessed)
3. GAMP5 System Category Determination (category assigned and justified)
4. Function Criticality Classification table (every GxP-relevant function classified)
5. Risk Scoring Matrix (reference — no modifications needed)
6. Risk Register (all identified risks with full scoring and mitigation references)
7. Standard Risk Scenarios Library entries (all applicable scenarios RS-001 through RS-010)
8. System-specific additional risk entries (beyond the standard scenarios)
9. Risk Mitigation Tracking Table (all Critical and High risks with mitigation assignments)
10. Risk Assessment Summary (risk profile table and validation strategy recommendation)
11. Risk Assessment Sign-Off (four roles)

**Output note:** The AI agent must flag to the validator that the risk assessment must be approved by QA before any validation activities (Validation Plan, test script execution, or IQ) begin. Include this note prominently on the generated risk assessment cover page.

---

*Document Version 1.0 | Risk Assessment Template | For use by CSV Validation AI Agent*
*Regulatory Basis: GAMP5 Sections 2, 3, 5 | ICH Q9 | FDA 21 CFR Part 11 §11.10(a) | EU Annex 11 Section 1 | ALCOA+ All Principles*
*Cross-reference: URS_Review_Checklist.md | IQ_Test_Script_Template.md | OQ_Test_Script_Template.md | UAT_Test_Script_Template.md | GAMP5_Reference.md | CrossReference_Matrix.md*
