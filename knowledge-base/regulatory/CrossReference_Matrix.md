---
Document: Regulatory Cross Reference Matrix
Purpose: Maps equivalent requirements across FDA 21 CFR Part 11, EU Annex 11, and ALCOA+ for AI-assisted compliance gap analysis
Used By: ICA Context Studio Knowledge Base
Layer: Fixed Regulatory Layer
Version: 1.0
---

# Regulatory Cross Reference Matrix
## FDA 21 CFR Part 11 × EU GMP Annex 11 × ALCOA+ Principles × GAMP5

---

## Purpose of This Document

When validating a pharmaceutical computerised system for global markets, a single system function may need to satisfy multiple regulatory frameworks simultaneously.

This matrix helps the CSV Validation AI Agent:
1. Identify all applicable regulations for each URS requirement
2. Flag when a single gap violates multiple regulations
3. Generate test scripts that satisfy all applicable frameworks
4. Prioritise compliance gaps by regulatory coverage

---

## Section 1: Master Cross Reference Matrix

| Topic | FDA 21 CFR Part 11 | EU Annex 11 | ALCOA+ Principle | GAMP5 Reference | Combined Requirement | Risk if Missing |
|-------|-------------------|-------------|-----------------|-----------------|---------------------|-----------------|
| System Validation | §11.10(a) — Validate systems to ensure accuracy, reliability, consistent intended performance, and the ability to discern invalid or altered records | Section 4 — Validation evidence required for entire system lifecycle; traceability from requirements to test evidence | Accurate, Consistent | Sec 2 (Principle: Documented Evidence); Sec 4 (Validation Lifecycle — all phases); Sec 6 (Key Documents: VP, URS, RTM, VSR) | System must be validated before GxP use with documented traceability from URS through test execution to Validation Summary Report | Unvalidated system records are inadmissible; inspection finding likely; product recalls possible if decisions based on invalid data |
| Audit Trail Generation | §11.10(e) — Computer-generated, time-stamped audit trails capturing operator actions that create, modify, or delete electronic records | Section 9 — Audit trails for all GxP-relevant data; must capture user, timestamp, old value, new value | Attributable, Contemporaneous, Original | Sec 5 (Risk Based Approach — data integrity functions are Critical); Sec 8 (OQ test script requirement for all GxP-critical functions); Sec 9 (URS must explicitly state audit trail requirements) | Audit trail must be automatic, tamper-resistant, and capture: user identity, timestamp, field name, old value, new value, and reason for change | Core data integrity failure; no evidence that records are authentic; critical inspection finding in FDA Warning Letters |
| Audit Trail Protection | §11.10(e) — Audit trails must be computer-generated and protected | Section 9 — Audit trail must be retained for life of record; protected from modification or deletion | Original, Enduring | Sec 5 (Critical function — high risk; extensive OQ testing required); Sec 8 (OQ: test audit trail read-only protection; negative test that admin cannot delete entries) | Audit trail entries must be read-only; no user — including system administrators — may delete or modify audit trail entries | Without protection, entire audit trail is suspect; regulators cannot trust any record in the system |
| Audit Trail Review | FDA Data Integrity Guidance 2018 recommends review; not explicit in Part 11 | Section 11 — Periodic evaluation must include audit trail review; Section 9 implies regular review | Complete, Consistent | Sec 4 (Operation Phase — periodic review activity); Sec 2 (Principle: Life Cycle Approach — operation phase includes ongoing audit trail review) | Documented procedure for audit trail review with defined frequency, reviewer roles, and record of completion | Uninspected audit trails render the oversight control meaningless; EU inspection observation likely |
| User Authentication | §11.10(d) — Limit system access to authorised individuals; §11.10(g) — Authority checks | Section 12 — Physical and logical security; individual user accounts required | Attributable | Sec 5 (Critical function — data integrity function; full OQ testing required); Sec 9 (URS must specify individual accounts; shared accounts prohibited); Sec 11 (URS checklist: access control requirements defined) | Every user must have a unique individual account; login must require at minimum a unique username and password or equivalent | Shared accounts mean no individual accountability; any record in the system is unattributable; critical finding |
| Role Based Access Control | §11.10(d) — Limit access to authorised individuals | Section 12 — Access must be based on defined roles; access rights must be managed and reviewed | Attributable | Sec 5 (Critical function — data integrity); Sec 8 (OQ: test each defined role has correct access; prohibited access is blocked); Sec 9 (URS must define all user roles and their permitted access) | Access rights defined by job role; users can only access functions and data appropriate to their role; roles documented and approved | Users with excessive access can modify data they are not authorised to touch; segregation of duties failure |
| Password Management | §11.300 — Controls for identification codes/passwords including periodic checking for password validity | Section 12 — Logical security controls must include password policies | Attributable | Sec 5 (Risk Based Approach — security controls are critical for data integrity); Sec 8 (OQ: test password complexity enforcement, expiry, and lockout) | Password policy must define minimum length, complexity, expiry interval, and prohibition on reuse | Weak passwords enable unauthorised access; data authenticity compromised; common inspection observation |
| Account Lockout | §11.10(d) — Access limitation controls | Section 12 — Unauthorised access prevention | Attributable | Sec 5 (Risk Based Approach — security function); Sec 8 (OQ: test account locks after defined number of failed attempts; verify threshold is appropriate) | System must automatically lock user account after a defined number of consecutive failed login attempts | Without lockout, brute-force access attacks are possible; data integrity of all records at risk |
| Electronic Signatures | §11.50 — Signature manifestations; §11.100 — General signature requirements; §11.200 — Signature components and controls | Section 14 — E-signatures must be trustworthy, reliable, and equivalent to handwritten signatures | Attributable, Contemporaneous | Sec 5 (Critical function — regulatory submission and approval function); Sec 8 (OQ/UAT: test all signature components; verify credential re-entry and record locking); Sec 9 (URS must state whether e-signatures are used and specify all requirements) | Signatures must: use unique credentials, capture signatory name/date/time/meaning, be permanently linked to the record, and be non-repudiable | Invalid or repudiable signatures render signed records legally and regulatorily worthless; batch release or approval decisions challenged |
| Signature to Record Linking | §11.70 — Signature/record linking to prevent excision, copying, or transfer | Section 14 — Signature must be permanently linked to its associated record | Attributable, Original | Sec 5 (Critical function); Sec 8 (OQ: verify signed record is locked and signature cannot be detached or transferred to another record) | Signed record must be locked; signature must be embedded in or cryptographically linked to the record such that separating them is detectable | Signatures that can be detached and reattached to other records have no evidentiary value; fraud vector |
| Data Entry Accuracy Checks | §11.10(h) — Device checks to determine validity of source of data input | Section 6 — Additional accuracy checks required for critical manual data entry | Accurate | Sec 5 (Critical function — product quality and data integrity risk); Sec 8 (OQ: test range checks, mandatory field enforcement, and second-operator check for critical fields); Sec 9 (URS must identify critical data entry fields requiring accuracy checks) | Critical manual data entry fields must have technical controls: range checks, format validation, mandatory fields, or second-operator verification | Inaccurate data entered into GxP records without detection; product quality and patient safety risk |
| Original Data Preservation | §11.10(e) — Audit trails capturing prior values; §11.10(c) — Record protection | Section 5 — Original data retained; Section 7 — Data protected from modification | Original | Sec 5 (Critical function — data integrity); Sec 8 (OQ: verify original value retained in audit trail after correction; test that bulk deletion is not possible); Sec 9 (URS must prohibit overwriting of original records) | When a GxP data field is corrected, the original value must be retained and retrievable; overwriting is prohibited | Loss of original data is a critical data integrity failure; records may not represent actual observations |
| Data Storage and Backup | §11.10(c) — Protect records to enable accurate and ready retrieval throughout retention period | Section 7 — Data stored securely; regular backups required | Enduring, Available | Sec 4 (Project Phase — Build: backup configuration); Sec 6 (Key Document: IQ verifies backup configuration); Sec 8 (IQ/OQ: verify backup scheduled, executes, and restoration succeeds) | Automated, scheduled backup of all GxP data to a separate location; backup integrity verified; backup recovery tested | Data loss risk; inability to retrieve records; retention period obligations unmet |
| Data Recovery | §11.10(c) — Accurate and ready retrieval throughout retention period | Section 16 — Business continuity; recovery procedures defined and tested | Available, Enduring | Sec 4 (Operation Phase — business continuity planning); Sec 8 (OQ: test recovery procedure; verify data completeness post-recovery; time recovery against RTO) | Recovery procedure must be documented and tested; recovery time must be within defined RTO; recovered data verified for completeness | Untested recovery procedures fail when actually needed; GxP data may be unrecoverable after system failure |
| Record Retention | §11.10(c) — Records must be retained throughout required retention period | Section 17 — Archived data accessible for full retention period | Enduring, Available | Sec 4 (Retirement Phase — data must remain accessible after system retirement); Sec 8 (IQ: verify retention period enforced in system configuration; OQ: verify deletion blocked before period expires); Sec 9 (URS must specify retention periods) | Retention periods defined for each GxP data category; technical controls prevent deletion before period expires; archived data readable throughout | Inability to produce records during inspection or recall investigation; regulatory and legal exposure |
| Printout Identification | §11.10(b) — Accurate and complete copies in human-readable form | Section 8 — Printouts must be identifiable, include date and time of printing | Legible, Attributable | Sec 5 (Medium risk function); Sec 8 (OQ/UAT: verify all required identification elements present on printed output; verify printed content matches electronic record) | All GxP printouts must include: system name, report title, date and time of printing, page numbers, and record identifiers | Unidentifiable printouts cannot be used as GxP evidence; records may be confused or misattributed |
| Change Control | §11.10(k) — Operational and design checks; FDA GMP 21 CFR 211 covers change control broadly | Section 10 — All changes to system must be controlled, assessed for impact, and documented | Consistent | Sec 2 (Principle: Life Cycle Approach — change control is an Operation Phase activity); Sec 4 (Operation Phase — change control maintains validated state); Sec 6 (Configuration Specification provides the baseline for change assessment) | Formal change control procedure for all hardware, software, and configuration changes; GxP impact assessment before implementation | Uncontrolled changes invalidate the validated state; system may no longer perform as validated |
| Configuration Management | §11.10(a) — Validation must cover system configuration | Section 10 — Configuration settings must be documented and controlled | Consistent | Sec 4 (Project Phase — Build: configuration documented); Sec 6 (Key Document: Configuration Specification — establishes baseline); Sec 3 (Category 3/4: Configuration Specification required) | Baseline configuration document must be established at validation; deviations from baseline must follow change control | Without a configuration baseline, changes cannot be assessed against a known starting point |
| Periodic System Review | FDA Guidance on Part 11 Scope and Application 2003 — implied by lifecycle approach | Section 11 — Explicit requirement for documented periodic evaluation | Consistent, Complete | Sec 2 (Principle: Life Cycle Approach — operation phase includes periodic review); Sec 4 (Operation Phase — periodic review as ongoing validation activity); Sec 4 (Reporting Phase — first review date must be set in VSR) | Documented periodic review of: system performance, incidents, change history, audit trail review, user access review; signed by system owner and QA | System may drift from validated state without detection; EU-specific regulatory obligation; inspection finding if absent |
| User Training | §11.10(i) — Personnel training for their specific job duties using electronic systems | Section 2 — Competent staff required; training must be documented | Attributable | Sec 2 (Principle: Integrated Team Approach — all team members must be trained); Sec 4 (Testing Phase — entry criteria: testers must be trained before execution); Sec 6 (IQ deliverable: training records on file before any execution begins) | Training records must exist before any user performs GxP activities in the system; training must cover both the system and the associated SOPs | Untrained users performing GxP activities; records created by unqualified individuals not reliable |
| Written Policies | §11.10(j) — Written policies that hold individuals accountable for actions under their electronic signatures | Section 2 — Documented responsibilities; Section 12 — Security policies | Attributable, Consistent | Sec 2 (Principle: Documented Evidence — written policies are GxP documents subject to the same standards); Sec 4 (Reporting Phase — operational SOPs must be approved before go-live) | Written policies must define user responsibilities, acceptable use, consequences of policy violations, and accountability for electronic signatures | Without written policies, individuals cannot be held accountable; no framework for disciplinary or regulatory action |
| Incident Management | FDA GMP 21 CFR 211.192 — investigation of failures; Part 11 does not address directly | Section 13 — GxP incidents must be reported, investigated, CAPA implemented; trends reviewed | Complete | Sec 4 (Operation Phase — incident management as lifecycle activity); Sec 4 (Operation Phase — incidents feed into periodic review trending) | Incident management procedure must cover: logging, severity classification, investigation, root cause, CAPA, and trend review | Unreported or uninvestigated incidents indicate systemic data integrity problems; repeated failures go uncorrected |
| Business Continuity | §11.10(c) — Record protection and ready retrieval | Section 16 — Business continuity plan required for GxP systems; plan must be tested | Available, Enduring | Sec 4 (Operation Phase — business continuity as ongoing lifecycle obligation); Sec 8 (OQ/PQ: disaster recovery test within defined RTO is a test requirement for high-availability systems) | Business continuity plan with defined RTO/RPO; tested recovery procedures; fallback to paper-based operations defined | System failure results in GxP process interruption; data loss; inability to release product |
| Archiving | §11.10(c) — Records protected throughout retention period | Section 17 — Archived data must remain accessible and readable for full retention period; readability testing required | Enduring, Legible, Available | Sec 4 (Retirement Phase — archiving is a primary retirement deliverable); Sec 6 (Key Document: Data Migration Plan covers migration to archive system); Sec 9 (URS must specify archiving and retention requirements) | Archiving procedure covering: media selection, format selection, integrity verification, readability testing schedule, retrieval procedure, retention period enforcement | Unreadable or inaccessible archives fail retention obligations; cannot produce records for inspection |
| Supplier Management | FDA GMP 21 CFR 211 — supplier controls; Part 11 does not address directly | Section 3 — Formal Quality Technical Agreement with all third-party suppliers; audit rights required; regulated company retains GxP responsibility | Attributable, Consistent | Sec 2 (Principle: Leveraging Supplier Work — supplier assessment is the foundation for leveraging); Sec 7 (Supplier Assessment — full guidance on assessment activities, QTA, and leveraging supplier documentation) | Supplier qualification (audit or questionnaire); executed QTA covering GxP obligations, data ownership, change notification, and audit rights | Third-party system failures or non-compliance become the regulated company's liability; no contractual mechanism to enforce compliance |
| Physical Security | §11.10(d) — Limit access to authorised individuals (implied physical) | Section 12 — Physical security of system infrastructure required | Attributable | Sec 3 (Category 1 — infrastructure qualification includes physical security verification); Sec 4 (IQ Phase — physical security of infrastructure verified during installation qualification) | Physical access to servers, network infrastructure, and backup media restricted to authorised personnel; physical access logged | Unauthorised physical access to infrastructure; hardware tampering; data theft or manipulation |
| Logical Security | §11.10(d), §11.10(g) — Access limitation and authority checks | Section 12 — Logical access controls including role-based access | Attributable | Sec 5 (Critical function — data integrity risk); Sec 8 (OQ: logical security test coverage for all defined roles; session timeout; encrypted connections) | Logical security controls: user accounts, role-based access, session timeout, encrypted connections for remote access | Unauthorised logical access to data; data modification without audit trail; compromised data integrity |
| Remote Access Controls | §11.10(d) — Authorised access only; §11.300 — Safeguards for remote access | Section 12 — Remote access must be controlled; Section 3 — Service provider access controls | Attributable, Consistent | Sec 7 (Supplier Assessment — remote access by suppliers must be covered in QTA); Sec 8 (OQ: test that remote access requires encrypted connection, individual authentication, and session logging) | Remote access requires: encrypted connection (VPN or equivalent), individual authentication, session logging, and approval for each access event | Uncontrolled remote access by suppliers or IT staff; changes made without audit trail; critical security and data integrity risk |
| Data Migration | §11.10(a) — Validated system implies validated migration | Section 4 — Validation must cover data migration activities | Original, Accurate, Complete | Sec 4 (Project Phase — Build/Testing: data migration validation is a project phase deliverable); Sec 6 (Key Document: Data Migration Plan required); Sec 4 (Retirement Phase — migration to archive on system retirement) | Data migration must be validated: migration protocol, verification of data count and content, reconciliation report, and QA approval before decommissioning source system | Migrated data may be incomplete, corrupted, or altered; decisions based on migrated data unreliable; source system decommissioned before data integrity confirmed |
| Batch Release Records | §11.10(b) — Accurate and complete copies; FDA GMP 21 CFR 211.188 | Section 15 — Electronic batch records must be complete; QP release workflow must enforce mandatory completion steps | Complete, Attributable, Legible | Sec 5 (Critical function — product quality and regulatory submission); Sec 8 (OQ/UAT: verify batch record completeness; test QP release workflow enforces all mandatory steps; verify batch record locked on release) | Electronic batch record must be equivalent to paper; QP release workflow enforces all required checks; batch record locked upon release | Incomplete batch records released; regulatory submission or product release challenge; EU-specific QP liability |

---

## Section 2: Compliance Gap Severity Matrix

When the AI agent identifies a compliance gap in a URS, use this matrix to classify severity and determine the required remediation action before proceeding to test script generation.

| Gap Type | Regulations Violated | Severity | Inspection Risk | Recommended Action |
|----------|---------------------|----------|-----------------|-------------------|
| Missing audit trail requirement | FDA §11.10(e); EU Annex 11 Section 9; ALCOA+ Attributable, Contemporaneous, Original | **Critical** | FDA Warning Letter; EU major deficiency; batch records may be declared invalid | Add explicit audit trail requirements to URS before validation begins; do not proceed to test script generation until resolved |
| No user authentication specified | FDA §11.10(d), §11.10(g); EU Annex 11 Section 12; ALCOA+ Attributable | **Critical** | Records unattributable; all electronic records in the system are suspect; inspection finding certain | Add individual user account and authentication requirements to URS; shared accounts must be explicitly prohibited in the URS |
| Missing data integrity statement | FDA §11.10(a); EU Annex 11 Section 5; ALCOA+ Accurate, Complete, Original | **Critical** | Fundamental regulatory expectation not addressed; system records may be challenged by regulators | Add ALCOA+ data integrity requirements section to URS; reference applicable data integrity guidance documents |
| No backup requirement | FDA §11.10(c); EU Annex 11 Sections 7 and 16; ALCOA+ Enduring, Available | **Critical** | GxP data loss risk; retention obligations unmet; inspection finding if backup records cannot be produced | Add backup frequency, retention, and restoration testing requirements to URS; specify off-site or separate backup location |
| Missing electronic signature details | FDA §11.50, §11.100, §11.200; EU Annex 11 Section 14; ALCOA+ Attributable | **Critical** | If e-signatures are used for GxP approvals, missing requirements invalidate all signed records | Add complete e-signature requirements to URS including: uniqueness, credential re-entry, signature meaning, and record linking |
| No change control reference | FDA §11.10(k); EU Annex 11 Section 10; ALCOA+ Consistent | **Major** | Uncontrolled changes may invalidate the validated state; post-implementation changes not assessed for GxP impact | Add change control requirements to URS; reference the applicable change control SOP; specify that all changes require GxP impact assessment |
| Missing training requirement | FDA §11.10(i); EU Annex 11 Section 2; ALCOA+ Attributable | **Major** | Records created by untrained users may be challenged; personnel accountability not established | Add training requirements to URS; specify that training must be completed and documented before system access is granted |
| No retention period specified | FDA §11.10(c); EU Annex 11 Section 17; ALCOA+ Enduring | **Major** | Records may be deleted before regulatory requirement is met; retention obligations cannot be enforced | Add data retention requirements to URS for each GxP data category; reference the applicable data retention SOP or policy |
| Missing risk assessment reference | EU Annex 11 Section 1 (required); FDA Part 11 Guidance 2003 (recommended); ALCOA+ Accurate | **Major** | EU-specific gap; validation effort not proportionate to system risk; validation strategy not justified | Add GxP impact assessment and risk-based validation approach statement to URS; reference the risk assessment procedure |
| No incident management process | EU Annex 11 Section 13 (required); FDA GMP 21 CFR 211.192; ALCOA+ Complete | **Major** | GxP system failures not investigated; recurring problems not corrected; EU inspection finding | Add incident management requirements to URS; specify reporting, investigation, CAPA, and trend review obligations |
| Missing supplier qualification | EU Annex 11 Section 3 (required); FDA GMP 21 CFR 211; ALCOA+ Attributable | **Major** | Third-party supplier non-compliance becomes company's liability; no contractual GxP obligations | Add supplier qualification requirements to URS for any third-party component; require Quality Technical Agreement reference |
| No business continuity plan | EU Annex 11 Section 16 (required); FDA §11.10(c); ALCOA+ Available, Enduring | **Minor** | GxP system unavailability risk; EU-specific gap if system is critical to GxP operations; no fallback defined | Add business continuity requirements to URS; specify RTO, RPO, backup procedure, and fallback working method for system unavailability |

**Severity Definitions:**
- **Critical** — Must be resolved before validation activities begin. Test scripts cannot be generated for a system with unresolved critical gaps.
- **Major** — Must be resolved before the system is released for GxP use. May proceed with test script generation but gap must be flagged prominently.
- **Minor** — Should be addressed in the next URS revision cycle. Does not block validation or release but represents a compliance improvement opportunity.

---

## Section 3: URS Requirement to Test Type Mapping

When the AI agent reads a URS requirement, use this table to determine which validation phase(s) must verify that requirement.

| URS Requirement Type | IQ Verifies | OQ Verifies | UAT Verifies | All Three |
|---------------------|-------------|-------------|--------------|-----------|
| System installation requirements | ✓ IQ verifies: correct software version installed, hardware meets specification, OS and database versions correct, installation documentation matches as-built state | — | — | — |
| Configuration requirements | ✓ IQ verifies: system configuration settings match the approved baseline configuration document | ✓ OQ verifies: configuration settings produce the expected system behaviour under test conditions | — | — |
| User access control requirements | — | ✓ OQ verifies: each role has exactly the access defined in the access control specification; prohibited access is blocked; account lockout triggers correctly | ✓ UAT verifies: business users confirm access rights match operational job role requirements | — |
| Audit trail requirements | — | ✓ OQ verifies: audit trail captures all required elements (user, timestamp, old value, new value) for all defined trigger events; audit trail is read-only | ✓ UAT verifies: audit trail review process is usable by QA in the operational context; filtering and reporting functions meet review needs | — |
| Data entry requirements | — | ✓ OQ verifies: mandatory fields enforced; range checks function correctly; format validation rejects invalid inputs; accuracy check mechanisms operate as specified | ✓ UAT verifies: data entry workflow meets user needs; validation messages are clear and actionable in the operational context | — |
| Calculation requirements | — | ✓ OQ verifies: calculations produce correct results for defined test inputs including boundary values; calculation method cannot be modified by standard users | ✓ UAT verifies: calculated results are presented clearly and match expected values for representative business scenarios | — |
| Report generation requirements | — | ✓ OQ verifies: reports include all required fields; output matches source data; printouts include all identification elements specified in URS | ✓ UAT verifies: reports meet operational needs; format is acceptable to QA and regulatory reviewers; all required data is present and correct | — |
| Electronic signature requirements | — | ✓ OQ verifies: signature workflow requires credential re-entry; signature is linked to record; signed record is locked; signature manifest captures required elements | ✓ UAT verifies: signature workflow is practical and unambiguous for operational users; meaning of signature is clear in the business context | — |
| Data backup requirements | ✓ IQ verifies: backup software installed and configured; backup schedule confirmed in system configuration | ✓ OQ verifies: backup executes as scheduled; backup file is created and complete; restoration from backup produces complete and accurate data | — | — |
| System performance requirements | — | ✓ OQ verifies: system response times meet defined requirements under test load conditions | ✓ UAT verifies: system performance is acceptable to business users under realistic operational workload | — |
| Integration requirements | ✓ IQ verifies: interfaces between systems are correctly installed and network connectivity confirmed | ✓ OQ verifies: data transfers between integrated systems are complete, accurate, and timely; error handling for failed transfers functions correctly | ✓ UAT verifies: integrated data flows meet operational business requirements; data received from interfaced systems is usable in context | ✓ |
| Security requirements | ✓ IQ verifies: security infrastructure (firewall, network segmentation, encryption certificates) correctly installed | ✓ OQ verifies: logical security controls function as specified; unauthorised access attempts are blocked and logged | ✓ UAT verifies: security controls do not impede legitimate business workflows; authorised users can access all required functions | — |
| Error handling requirements | — | ✓ OQ verifies: system produces clear, informative error messages for defined error conditions; errors are logged; system recovers gracefully from error states | ✓ UAT verifies: error messages are understandable to operational users; error recovery procedures are practical in the operational context | — |

**Test Phase Definitions:**
- **IQ (Installation Qualification):** Confirms that the system has been installed correctly and that the installation matches the approved specification.
- **OQ (Operational Qualification):** Confirms that the system operates as specified across normal operating ranges, boundary conditions, and defined failure modes.
- **UAT (User Acceptance Testing / PQ):** Confirms that the system performs correctly in the intended operational environment with realistic business scenarios executed by end users.

---

## Section 4: Dual Compliance Requirements

The following requirements must simultaneously satisfy both FDA 21 CFR Part 11 and EU GMP Annex 11. For systems validated for global markets, both sets of obligations apply and the more stringent requirement of either regulation must be met.

---

### Audit Trails

**FDA Specific Obligation:** §11.10(e) requires computer-generated, time-stamped audit trails capturing operator actions that create, modify, or delete electronic records. FDA guidance recommends but does not explicitly mandate regular review of audit trails.

**EU Specific Obligation:** Annex 11 Section 9 requires audit trails for all GxP-relevant data capturing: user, timestamp, old value, new value. Section 11 (Periodic Evaluation) explicitly requires audit trail review as part of ongoing system oversight.

**Key Difference:** EU Annex 11 explicitly mandates regular audit trail review as an operational requirement. FDA Part 11 does not — audit trail review is a data integrity best practice under FDA guidance but not stated in the regulation text itself.

**How to Satisfy Both Simultaneously:** Implement a fully compliant audit trail meeting all FDA §11.10(e) technical requirements. Additionally establish a documented audit trail review SOP with defined review frequency and record of completion to satisfy the EU Annex 11 ongoing oversight obligation.

**Test Script Implication:** OQ must verify technical audit trail function (FDA). UAT / operational qualification must verify that the audit trail review process is functional and that QA can execute the review procedure in the system (EU).

---

### Electronic Signatures

**FDA Specific Obligation:** FDA 21 CFR Part 11 Subpart C (§11.50–§11.100) provides detailed, prescriptive technical requirements: signature components must include printed name, date/time, and meaning of signature; signatures must be unique to one individual; non-biometric signatures require at least two distinct identification components.

**EU Specific Obligation:** Annex 11 Section 14 requires e-signatures to be trustworthy, reliable, and equivalent to handwritten signatures, permanently linked to their records. EU Annex 11 is principles-based rather than prescriptive on technical implementation.

**Key Difference:** FDA Part 11 is more technically prescriptive on signature components. EU Annex 11 focuses on the outcome (trustworthy, non-repudiable) rather than specifying the exact technical components. A compliant FDA Part 11 signature will generally satisfy Annex 11 Section 14.

**How to Satisfy Both Simultaneously:** Implement signatures to the more prescriptive FDA Part 11 technical standard (two-component authentication, printed name, date/time, meaning). This will automatically satisfy the EU principles-based requirement.

**Test Script Implication:** OQ must test each FDA-specified signature component. Test must also verify that signed records are permanently linked and locked (satisfying both FDA §11.70 and Annex 11 Section 14).

---

### Access Controls

**FDA Specific Obligation:** §11.10(d) requires limiting system access to authorised individuals. §11.10(g) requires use of authority checks to ensure only authorised individuals can use the system. §11.300 requires controls for identification codes and passwords.

**EU Specific Obligation:** Annex 11 Section 12 requires physical and logical security controls, individual user accounts (no shared accounts), role-based access, account lockout, and periodic access reviews.

**Key Difference:** EU Annex 11 Section 12 explicitly requires periodic review of user access rights — a requirement not stated in FDA Part 11. EU Annex 11 is also more explicit about prohibiting shared accounts for GxP activities.

**How to Satisfy Both Simultaneously:** Implement all FDA technical controls (individual accounts, authority checks, password controls). Additionally establish a periodic user access review procedure (typically annual) to satisfy the EU explicit ongoing oversight requirement.

**Test Script Implication:** OQ must test all access control technical functions. The operational procedure for periodic access review must be documented and referenced in the validation package to satisfy EU obligations.

---

### Data Integrity

**FDA Specific Obligation:** §11.10(a) validates system accuracy. §11.10(b) requires accurate and complete copies of records. §11.10(c) protects records throughout retention period. FDA Data Integrity Guidance 2018 elaborates ALCOA+ expectations.

**EU Specific Obligation:** Annex 11 Sections 5 and 6 address data accuracy, completeness, and manual entry accuracy checks. EMA Data Integrity Guidance 2016 provides comprehensive ALCOA+ expectations. Annex 11 Section 7 covers secure data storage.

**Key Difference:** EU Annex 11 Section 6 explicitly requires an additional accuracy check for critical manually entered data (second operator or validated electronic check). This specific requirement is not stated in FDA Part 11, though it is consistent with FDA data integrity expectations.

**How to Satisfy Both Simultaneously:** Apply ALCOA+ principles comprehensively (satisfying both FDA and EU data integrity guidance). Specifically implement the Annex 11 Section 6 second-check mechanism for critical manual data entry fields.

**Test Script Implication:** OQ must test data entry validation controls and specifically test the second-operator accuracy check or automated validation check for all URS-identified critical data entry fields.

---

### Change Control

**FDA Specific Obligation:** §11.10(k) requires operational and design checks to enforce permitted sequencing. Change control for GxP systems is primarily addressed in FDA GMP regulations (21 CFR Part 211) rather than Part 11 itself.

**EU Specific Obligation:** Annex 11 Section 10 explicitly requires controlled change management for all computerised system changes (hardware, software, configuration) with documented impact assessment and approval before implementation.

**Key Difference:** EU Annex 11 Section 10 directly addresses change management as a computerised systems requirement. FDA addresses it through broader GMP regulations. Annex 11 is more specific in requiring configuration management and a documented baseline.

**How to Satisfy Both Simultaneously:** Establish a change control procedure that covers all hardware, software, and configuration changes. Document a baseline configuration record. Ensure all changes include a GxP impact assessment cross-referenced to the validated test scripts requiring re-execution.

**Test Script Implication:** IQ must document the baseline configuration. OQ should include a test that verifies the change control procedure is functional. The change control SOP must be referenced in the Validation Summary Report.

---

### Validation Documentation

**FDA Specific Obligation:** §11.10(a) requires validation to ensure accuracy, reliability, and consistent intended performance. FDA's General Principles of Software Validation guidance (2002) provides detailed lifecycle documentation expectations.

**EU Specific Obligation:** Annex 11 Section 4 requires validation documentation covering the entire system lifecycle with traceability from requirements through to test evidence. Data migration validation is specifically required.

**Key Difference:** EU Annex 11 explicitly requires traceability throughout the validation documentation and specifically addresses data migration validation. FDA guidance implies traceability but Part 11 does not state it explicitly.

**How to Satisfy Both Simultaneously:** Produce a complete validation package: Validation Plan, URS, Functional/Design Specifications, IQ/OQ/PQ protocols and reports, Traceability Matrix, and Validation Summary Report. Include a data migration validation protocol if applicable.

**Test Script Implication:** The Traceability Matrix must link every URS requirement to at least one test script entry and to the corresponding test result. This single document satisfies both FDA and EU traceability requirements.

---

### Periodic Review

**FDA Specific Obligation:** FDA Part 11 does not explicitly require periodic review of validated systems. FDA GMP regulations and the FDA's lifecycle approach to validation imply ongoing oversight.

**EU Specific Obligation:** Annex 11 Section 11 explicitly requires documented periodic evaluation to confirm systems remain in a validated state. This is a mandatory, recurring regulatory obligation under EU GMP.

**Key Difference:** This is one of the most significant differences between the two frameworks. EU Annex 11 Section 11 creates a specific, ongoing regulatory obligation for periodic review that has no explicit counterpart in FDA 21 CFR Part 11.

**How to Satisfy Both Simultaneously:** Establish a periodic review procedure and schedule as part of the validation project. For EU-marketed products, treat periodic review as a mandatory regulatory obligation. For FDA-only systems, implement periodic review as a best practice aligned with lifecycle validation principles.

**Test Script Implication:** The periodic review SOP and first review date must be documented in the Validation Summary Report. While periodic review itself is not a test script item, its existence and schedule are validation deliverables required for EU compliance.

---

### Supplier Controls

**FDA Specific Obligation:** Supplier qualification for GxP systems is addressed under FDA GMP regulations (21 CFR Part 211). FDA Part 11 does not directly address supplier management for computerised systems.

**EU Specific Obligation:** Annex 11 Section 3 explicitly requires formal Quality Technical Agreements with all third-party suppliers and service providers. The regulated company retains full GxP responsibility and must have audit rights over suppliers.

**Key Difference:** EU Annex 11 Section 3 directly links supplier management to computerised system compliance in a way that FDA Part 11 does not. For cloud-hosted and SaaS systems, this is a significant gap if supplier management is addressed only under GMP regulations rather than the computerised systems framework.

**How to Satisfy Both Simultaneously:** Perform supplier qualification (audit or questionnaire) and execute a Quality Technical Agreement covering: GxP obligations, data ownership, change notification, audit rights, and incident reporting. Reference the QTA in the validation package.

**Test Script Implication:** Supplier qualification evidence and the executed QTA must be included in the validation package as IQ deliverables. Any supplier-managed configuration or infrastructure must be covered by the QTA and referenced in the IQ documentation.

---

## Section 5: ALCOA+ to Regulation Mapping

Reverse mapping showing which regulations enforce each ALCOA+ principle. Use this when the AI agent identifies an ALCOA+ violation to determine all applicable regulatory references.

| ALCOA+ Principle | FDA 21 CFR Part 11 | EU Annex 11 | Other Guidance | Test Priority |
|-----------------|-------------------|-------------|----------------|---------------|
| Attributable | §11.10(d) — authorised access; §11.10(g) — authority checks; §11.10(i) — training; §11.50 — signature manifestations; §11.100 — signature uniqueness | Section 2 (Personnel); Section 9 (Audit Trails — user identity); Section 12 (Security — individual accounts); Section 14 (Electronic Signatures) | FDA Data Integrity Guidance 2018; MHRA Data Integrity Guidance 2018; WHO TRS 996 Annex 5 | **Critical** — test individual accounts, audit trail user capture, and e-signature attribution in OQ |
| Legible | §11.10(b) — human-readable copies; §11.10(c) — ready retrieval | Section 8 (Printouts — identifiable and clear); Section 17 (Archiving — readable throughout retention) | EMA Data Integrity Guidance 2016; MHRA Data Integrity Guidance | **High** — test printout completeness and archive readability in OQ and periodic review |
| Contemporaneous | §11.10(b) — complete records; §11.10(e) — time-stamped audit trails | Section 9 (Audit Trails — timestamps); Section 4 (Validation — system clock accuracy) | FDA Data Integrity Guidance 2018; MHRA Data Integrity Guidance | **Critical** — test system clock synchronisation, timestamp immutability, and prohibition on backdating in OQ |
| Original | §11.10(c) — record protection; §11.10(e) — audit trail captures prior values | Section 5 (Data — original data retention); Section 7 (Data Storage — modification protection) | FDA Data Integrity Guidance 2018; EMA Data Integrity Guidance 2016 | **Critical** — test that original values are retained in audit trail after correction and that raw data files are protected in OQ |
| Accurate | §11.10(a) — system validation for accuracy; §11.10(h) — device/validity checks; §11.10(f) — operational checks | Section 5 (Data — stored correctly); Section 6 (Accuracy Checks — critical manual entry) | FDA Data Integrity Guidance 2018; ICH Q9 Risk Management | **Critical** — test range checks, mandatory fields, OOS result handling, and calibration status checks in OQ |
| Complete | §11.10(b) — accurate and complete copies; §11.10(e) — complete audit trails | Section 5 (Data — complete storage); Section 9 (Audit Trails — retained for life of record); Section 13 (Incident Management) | FDA Data Integrity Guidance 2018; EMA Data Integrity Guidance 2016 | **Critical** — test that no data can be silently deleted, that audit trail has no configurable exclusions, and that OOS results cannot be selectively excluded in OQ |
| Consistent | §11.10(a) — consistent intended performance; §11.10(f) — operational sequence checks | Section 4 (Validation — consistent performance); Section 10 (Change Control — consistent configuration) | FDA General Principles of Software Validation 2002; ICH Q10 Pharmaceutical Quality System | **High** — test date/time format enforcement, locked calculations, controlled vocabularies, and workflow sequencing in OQ |
| Enduring | §11.10(c) — record protection throughout retention period | Section 7 (Data Storage — secure storage); Section 17 (Archiving — accessible and readable for full retention period) | FDA Data Integrity Guidance 2018; EMA Data Integrity Guidance 2016; ICH Q10 | **High** — test backup recovery, archive integrity verification, and readability of oldest records in IQ and OQ |
| Available | §11.10(c) — accurate and ready retrieval throughout retention period | Section 16 (Business Continuity — rapid restoration); Section 17 (Archiving — accessible throughout retention) | FDA Data Integrity Guidance 2018; EU Annex 11 EMA Q&A | **High** — test system uptime meets requirement, disaster recovery within RTO, and archive retrieval speed in OQ and disaster recovery test |

---

## Section 6: Quick Compliance Lookup Guide

Alphabetical reference for the AI agent to instantly identify all applicable regulations, severity, and test type for any URS topic.

---

### Access Controls
- **FDA:** §11.10(d), §11.10(g), §11.300
- **EU Annex 11:** Section 12, Section 2
- **ALCOA+:** Attributable
- **GAMP5:** Sec 5 (Critical function — data integrity); Sec 8 (OQ: test all roles, lockout, session timeout); Sec 9 (URS must define all roles and prohibited access)
- **Severity if missing:** Critical
- **Test type:** OQ

### Audit Trails
- **FDA:** §11.10(b), §11.10(e), §11.10(k)
- **EU Annex 11:** Section 9, Section 11
- **ALCOA+:** Attributable, Contemporaneous, Original
- **GAMP5:** Sec 5 (Critical function — data integrity); Sec 8 (OQ: verify all elements captured, read-only, cannot be disabled); Sec 9 (URS must explicitly state audit trail scope and protection requirements)
- **Severity if missing:** Critical
- **Test type:** OQ

### Backup and Recovery
- **FDA:** §11.10(c)
- **EU Annex 11:** Section 7, Section 16
- **ALCOA+:** Enduring, Available
- **GAMP5:** Sec 4 (Operation Phase — backup is ongoing lifecycle obligation); Sec 6 (IQ verifies backup configuration); Sec 8 (IQ/OQ: backup execution and restoration test)
- **Severity if missing:** Critical
- **Test type:** IQ, OQ

### Batch Records
- **FDA:** §11.10(b); 21 CFR Part 211.188
- **EU Annex 11:** Section 15
- **ALCOA+:** Complete, Attributable, Legible
- **GAMP5:** Sec 5 (Critical function — product quality and regulatory submission); Sec 8 (OQ/UAT: completeness, QP workflow, record locking); Sec 9 (URS must specify all required batch record fields)
- **Severity if missing:** Critical
- **Test type:** OQ, UAT

### Business Continuity
- **FDA:** §11.10(c)
- **EU Annex 11:** Section 16
- **ALCOA+:** Available, Enduring
- **GAMP5:** Sec 2 (Principle: Life Cycle Approach — continuity is an operation phase obligation); Sec 4 (Operation Phase — continuity plan maintained and tested); Sec 8 (OQ/PQ: disaster recovery test for high-availability systems)
- **Severity if missing:** Minor (becomes Major for critical GxP systems)
- **Test type:** OQ (disaster recovery test)

### Change Control
- **FDA:** §11.10(k); 21 CFR Part 211
- **EU Annex 11:** Section 10
- **ALCOA+:** Consistent
- **GAMP5:** Sec 2 (Principle: Life Cycle Approach); Sec 4 (Operation Phase — change control maintains validated state); Sec 6 (Configuration Specification is the baseline for all change assessment)
- **Severity if missing:** Major
- **Test type:** OQ (process verification)

### Configuration Management
- **FDA:** §11.10(a)
- **EU Annex 11:** Section 10
- **ALCOA+:** Consistent
- **GAMP5:** Sec 3 (Category 3/4 — Configuration Specification required); Sec 6 (Key Document: Configuration Specification); Sec 4 (Build Phase — configuration documented as-built)
- **Severity if missing:** Major
- **Test type:** IQ (baseline configuration documentation)

### Data Entry Validation
- **FDA:** §11.10(f), §11.10(h)
- **EU Annex 11:** Section 5, Section 6
- **ALCOA+:** Accurate, Complete
- **GAMP5:** Sec 5 (Critical function — product quality and data integrity); Sec 8 (OQ: range checks, mandatory fields, format validation, second-operator check for critical fields); Sec 9 (URS must identify critical data entry fields)
- **Severity if missing:** Critical
- **Test type:** OQ

### Data Migration
- **FDA:** §11.10(a) (validation scope)
- **EU Annex 11:** Section 4
- **ALCOA+:** Original, Accurate, Complete
- **GAMP5:** Sec 4 (Build/Testing Phase — data migration validated as project deliverable); Sec 6 (Key Document: Data Migration Plan); Sec 4 (Retirement Phase — migration to archive on retirement)
- **Severity if missing:** Major
- **Test type:** OQ (migration validation protocol)

### Data Retention
- **FDA:** §11.10(c)
- **EU Annex 11:** Section 17
- **ALCOA+:** Enduring
- **GAMP5:** Sec 4 (Retirement Phase — data retention obligations survive system retirement); Sec 8 (IQ: retention period enforced in configuration; OQ: verify deletion blocked before period expires); Sec 9 (URS must specify retention periods for each data category)
- **Severity if missing:** Major
- **Test type:** IQ (configuration), OQ (enforcement)

### Data Storage
- **FDA:** §11.10(c)
- **EU Annex 11:** Section 7
- **ALCOA+:** Enduring, Original
- **GAMP5:** Sec 5 (Critical function — data integrity); Sec 6 (IQ verifies storage configuration); Sec 8 (IQ/OQ: storage security, access controls, and backup)
- **Severity if missing:** Critical
- **Test type:** IQ, OQ

### Electronic Signatures
- **FDA:** §11.50, §11.70, §11.100, §11.200, §11.300
- **EU Annex 11:** Section 14
- **ALCOA+:** Attributable, Contemporaneous
- **GAMP5:** Sec 5 (Critical function — regulatory submission and GxP approval); Sec 8 (OQ/UAT: all signature components; credential re-entry; record locking; signature meaning captured); Sec 9 (URS must state whether e-signatures used and specify all requirements)
- **Severity if missing:** Critical (if e-signatures used for GxP approvals)
- **Test type:** OQ, UAT

### Error Handling
- **FDA:** §11.10(a), §11.10(k)
- **EU Annex 11:** Section 4, Section 13
- **ALCOA+:** Accurate, Complete
- **GAMP5:** Sec 5 (Medium risk function); Sec 8 (OQ: test defined error conditions; verify error messages are informative and errors are logged; verify graceful recovery)
- **Severity if missing:** Minor
- **Test type:** OQ

### Incident Management
- **FDA:** 21 CFR Part 211.192
- **EU Annex 11:** Section 13
- **ALCOA+:** Complete
- **GAMP5:** Sec 4 (Operation Phase — incident management as ongoing lifecycle activity); Sec 4 (Operation Phase — incident trends feed into periodic review)
- **Severity if missing:** Major
- **Test type:** OQ (process verification), UAT

### Integration Testing
- **FDA:** §11.10(a), §11.10(h)
- **EU Annex 11:** Section 4, Section 5
- **ALCOA+:** Accurate, Complete, Consistent
- **GAMP5:** Sec 3 (Category 4 — interfaces require Design Specification and integration testing); Sec 8 (IQ: interface installation; OQ: data transfer accuracy; UAT: integrated workflow); Sec 9 (URS must specify all interface requirements)
- **Severity if missing:** Major
- **Test type:** IQ, OQ, UAT

### Password Management
- **FDA:** §11.300(a), §11.300(b), §11.300(d)
- **EU Annex 11:** Section 12
- **ALCOA+:** Attributable
- **GAMP5:** Sec 5 (Risk Based Approach — security controls protect data integrity); Sec 8 (OQ: test password policy enforcement — complexity, expiry, reuse prohibition, lockout)
- **Severity if missing:** Major
- **Test type:** OQ

### Performance Requirements
- **FDA:** §11.10(a) (consistent intended performance)
- **EU Annex 11:** Section 4
- **ALCOA+:** Consistent, Available
- **GAMP5:** Sec 9 (URS must include non-functional requirements including performance); Sec 8 (OQ/UAT: system response time meets defined requirements under test and operational load)
- **Severity if missing:** Minor
- **Test type:** OQ, UAT

### Periodic Review
- **FDA:** Implied by lifecycle validation principles; not explicit in Part 11
- **EU Annex 11:** Section 11 (explicit mandatory requirement)
- **ALCOA+:** Consistent, Complete
- **GAMP5:** Sec 2 (Principle: Life Cycle Approach — operation phase includes periodic review); Sec 4 (Operation Phase — periodic review is defined lifecycle activity); Sec 4 (Reporting Phase — first review date set in VSR)
- **Severity if missing:** Major (EU); Minor (FDA-only)
- **Test type:** Validation deliverable (not a test script item); procedure and schedule documented in VSR

### Physical Security
- **FDA:** §11.10(d) (implied)
- **EU Annex 11:** Section 12
- **ALCOA+:** Attributable
- **GAMP5:** Sec 3 (Category 1 — infrastructure qualification includes physical security); Sec 4 (IQ Phase — physical security of infrastructure verified during installation qualification)
- **Severity if missing:** Major
- **Test type:** IQ (infrastructure verification)

### Printouts
- **FDA:** §11.10(b)
- **EU Annex 11:** Section 8
- **ALCOA+:** Legible, Attributable
- **GAMP5:** Sec 5 (Medium risk function); Sec 8 (OQ/UAT: verify all identification elements on printout; verify printed content matches electronic source record)
- **Severity if missing:** Minor
- **Test type:** OQ, UAT

### Remote Access
- **FDA:** §11.10(d), §11.300
- **EU Annex 11:** Section 12, Section 3
- **ALCOA+:** Attributable, Consistent
- **GAMP5:** Sec 7 (Supplier Assessment — supplier remote access must be covered in QTA); Sec 8 (OQ: encrypted connection required; individual authentication; session logging verified)
- **Severity if missing:** Major
- **Test type:** OQ

### Report Generation
- **FDA:** §11.10(b)
- **EU Annex 11:** Section 8
- **ALCOA+:** Legible, Complete, Accurate
- **GAMP5:** Sec 3 (Category 4 — custom reports require Design Specification); Sec 8 (OQ/UAT: verify report completeness, accuracy vs source, and all required identification fields)
- **Severity if missing:** Minor
- **Test type:** OQ, UAT

### Supplier Management
- **FDA:** 21 CFR Part 211 (GMP); not explicit in Part 11
- **EU Annex 11:** Section 3 (explicit mandatory requirement)
- **ALCOA+:** Attributable, Consistent
- **GAMP5:** Sec 2 (Principle: Leveraging Supplier Work — requires supplier assessment first); Sec 7 (Full supplier assessment guidance: questionnaire, audit, QTA, leveraging supplier documentation)
- **Severity if missing:** Major (EU); Minor (FDA-only)
- **Test type:** IQ deliverable (QTA, supplier qualification evidence)

### System Validation
- **FDA:** §11.10(a)
- **EU Annex 11:** Section 4
- **ALCOA+:** Accurate, Consistent, Complete
- **GAMP5:** Sec 2 (Core Principles — all 6 principles apply); Sec 3 (System Category determines validation depth); Sec 4 (Full Validation Lifecycle — all 8 phases); Sec 6 (All key documents required)
- **Severity if missing:** Critical
- **Test type:** IQ, OQ, UAT (all phases)

### Training Records
- **FDA:** §11.10(i)
- **EU Annex 11:** Section 2
- **ALCOA+:** Attributable
- **GAMP5:** Sec 2 (Principle: Integrated Team Approach — all team members trained); Sec 4 (Testing Phase entry criteria — training records must exist before execution); Sec 6 (IQ deliverable: training records on file)
- **Severity if missing:** Major
- **Test type:** IQ deliverable (training records on file before execution)

### User Authentication
- **FDA:** §11.10(d), §11.10(g), §11.300
- **EU Annex 11:** Section 12
- **ALCOA+:** Attributable
- **GAMP5:** Sec 5 (Critical function — data integrity); Sec 9 (URS must prohibit shared accounts and specify authentication requirements); Sec 8 (OQ: test individual account enforcement; password controls; lockout)
- **Severity if missing:** Critical
- **Test type:** OQ

### Written Policies
- **FDA:** §11.10(j)
- **EU Annex 11:** Section 2, Section 12
- **ALCOA+:** Attributable, Consistent
- **GAMP5:** Sec 2 (Principle: Documented Evidence — policies are controlled GxP documents); Sec 4 (Reporting Phase — operational SOPs must be approved before system go-live)
- **Severity if missing:** Major
- **Test type:** IQ deliverable (SOPs on file and approved before execution)

---

## Section 7: Regulatory Inspection Focus Areas

---

### FDA Inspection Focus Areas

The following areas are examined most frequently by FDA investigators during 21 CFR Part 11 and data integrity inspections. These represent the highest-frequency sources of FDA Warning Letter observations related to computerised systems.

1. **Audit Trail Completeness and Protection** — Investigators will pull audit trail reports and verify that all user actions creating, modifying, or deleting GxP records are captured. They will specifically test whether audit trail entries can be deleted or whether the audit trail can be disabled. *Common finding: Audit trail disabled on analytical instruments; chromatography data stations configured to not log manual integrations.*

2. **Shared Login Accounts** — Investigators request a full list of all system user accounts and look for shared, generic, or role-based accounts used for GxP data entry. *Common finding: Single shared "admin" or "analyst" account used by multiple laboratory staff with no individual traceability.*

3. **Raw Data Accessibility and Protection** — Investigators will ask to see the raw data files for specific analyses and verify they are stored in a protected, access-controlled location. *Common finding: Chromatographic raw data files stored in a shared network folder where analysts have read/write/delete access.*

4. **Data Deletion Patterns** — Investigators request audit trail reports filtered for delete events and look for patterns of OOS result deletion, particularly for stability data or batch release testing. *Common finding: Multiple OOS results deleted without documented deviations; deletion events not visible in standard system reports.*

5. **System Validation Documentation** — Investigators review validation packages and specifically look for traceability between requirements and test evidence. They will spot-check test scripts against actual system behaviour. *Common finding: Validation Summary Report references test scripts that do not exist; test scripts lack expected/actual result comparison.*

6. **Electronic Signature Implementation** — For systems using e-signatures for GxP approvals, investigators will verify that signatures require credential re-entry and that signed records cannot be modified after signing. *Common finding: E-signature implemented as a checkbox without password re-entry; signed records editable after approval.*

7. **Backup and Recovery Verification** — Investigators will ask for evidence that backup restoration has been tested. *Common finding: Backups performed nightly but restoration never tested; backup media stored in the same room as the server.*

8. **Computer System Validation (CSV) Scope** — Investigators check whether all systems used for GxP activities have been validated, including laboratory instruments with embedded software. *Common finding: Standalone balance or pH meter software not validated; no assessment of whether embedded software requires validation.*

9. **Change Control for Computerised Systems** — Investigators will review the change control log for GxP systems and verify that configuration changes required an impact assessment. *Common finding: System patches and updates applied without change control; no GxP impact assessment for software version changes.*

10. **User Training Records** — Investigators verify that training records exist for all individuals who performed GxP activities in validated systems, and that training preceded system access. *Common finding: Training records completed after the validation execution period; analysts used the system before training was documented.*

---

### EMA/National Authority Inspection Focus Areas

The following areas are examined most frequently by EMA and national competent authority inspectors during EU GMP Annex 11 inspections. These represent the highest-frequency sources of EU inspection deficiencies for computerised systems.

1. **Risk Assessment Documentation** — Inspectors will request the GxP impact assessment and risk assessment for computerised systems. They expect to see these documented before validation begins and linked to the validation strategy. *Common finding: Risk assessment performed retrospectively after system go-live; no link between risk findings and validation test coverage.*

2. **Audit Trail Review Evidence** — Under Annex 11 Section 11, inspectors will request records of periodic audit trail reviews. They expect a documented review procedure and completed review records. *Common finding: Audit trail review procedure exists but reviews have not been performed; or reviews performed but not documented.*

3. **Supplier Qualification and QTA** — Inspectors will request Quality Technical Agreements for all third-party computerised system suppliers, particularly cloud and SaaS providers. *Common finding: No QTA in place for cloud-hosted LIMS or DMS; supplier qualification based only on vendor reputation rather than formal assessment.*

4. **Periodic System Evaluation** — Inspectors will ask when the last periodic review of the system was performed and request the review report. *Common finding: No periodic review performed since initial validation; system operating for years without documented review of continued validated state.*

5. **Data Migration Validation** — When systems have been migrated from legacy platforms, inspectors will request the data migration validation protocol and reconciliation report. *Common finding: Legacy data migrated without a validated protocol; no reconciliation confirming completeness and accuracy of migrated data.*

6. **Business Continuity Planning** — Inspectors will request the business continuity plan for GxP-critical systems and evidence of testing. *Common finding: Business continuity plan exists for IT infrastructure but does not address the specific GxP implications of system unavailability.*

7. **Electronic Batch Record Completeness** — For EBR systems, inspectors will review released batch records and verify completeness. They will check whether the QP release workflow enforces all mandatory steps. *Common finding: Electronic batch record can be released with mandatory fields empty; QP release step does not require evidence of all in-process checks.*

8. **User Access Management** — Inspectors will request a current list of active user accounts and cross-reference against current employees. They will also check whether access rights are reviewed periodically. *Common finding: Former employees have active accounts; no documented periodic access review performed.*

9. **Configuration Management** — Inspectors will request the baseline configuration record and the change history for the system. *Common finding: No baseline configuration document; system configurations changed without formal change control and GxP impact assessment.*

10. **Incident Management Integration** — Inspectors will check whether GxP system incidents are captured in the company's deviation or incident management system, investigated, and trended. *Common finding: System incidents logged in IT ticketing system only; no connection to GxP deviation management; no CAPA for recurring system failures.*

---

### Combined High Risk Areas

The following five areas appear most frequently in **both** FDA Warning Letters and EU GMP inspection deficiency reports. These are the highest-priority areas for any pharmaceutical computerised system validation project — regardless of target market.

---

**1. Audit Trail Integrity — Generate, Protect, Review**

Both FDA and EU inspectors consistently identify audit trail failures as a top priority finding. The full audit trail triad must be addressed: (a) audit trail is technically complete and captures all required elements, (b) audit trail entries are protected from modification or deletion by any user, and (c) audit trail is regularly reviewed and the review is documented.

*Why it appears on both lists:* FDA §11.10(e) and EU Annex 11 Section 9 both mandate audit trails. EU Section 11 additionally mandates review. Failures in audit trail protection and review appear in FDA Warning Letters and EU critical deficiencies with equal frequency.

---

**2. Data Attributability — No Shared Accounts**

Individual user accountability is the foundation of data integrity in both regulatory frameworks. The use of shared login accounts for GxP data entry is cited in FDA Warning Letters and EU inspection reports as a critical data integrity failure that renders all data in the affected system unattributable and therefore unreliable.

*Why it appears on both lists:* FDA §11.10(d) and EU Annex 11 Section 12 both require access controls. The specific prohibition on shared accounts for GxP activities is a universal expectation across all major regulatory frameworks.

---

**3. Original Data Preservation and Raw Data Protection**

Both agencies look for evidence that original data — particularly raw instrument data — is stored in protected, tamper-evident locations and that the original value is retained when corrections are made. Deletion of original records, particularly OOS results, is among the most serious data integrity findings in both regulatory jurisdictions.

*Why it appears on both lists:* FDA §11.10(e) and EU Annex 11 Section 5 and 7 address original data retention. FDA data integrity Warning Letters and EU critical GMP deficiencies both frequently cite failure to preserve original data.

---

**4. Validation Documentation and Traceability**

Both FDA and EU inspectors verify that validation documentation is complete, that traceability links requirements to test evidence, and that the system continues to be operated in a validated manner. Missing validation documents, test scripts executed without expected results, and unvalidated changes to validated systems are common findings in both jurisdictions.

*Why it appears on both lists:* FDA §11.10(a) and EU Annex 11 Section 4 both require validation. Both agencies examine validation package completeness and the traceability between requirements, test scripts, and results during inspections.

---

**5. Access Control — Authentication, Roles, and Periodic Review**

Authentication controls, role-based access, and the ongoing management of user accounts are scrutinised by both FDA and EU inspectors. The specific gap of former employees retaining active system accounts is a finding in both jurisdictions. EU inspections additionally focus on periodic access reviews as an explicit Annex 11 Section 11 obligation.

*Why it appears on both lists:* FDA §11.10(d)(g) and EU Annex 11 Section 12 both mandate access controls. Both agencies examine user account lists, role assignments, and the process for revoking access when personnel change roles or leave the organisation.

---

*Document Version 1.0 | Regulatory Cross Reference Matrix | For use in ICA Context Studio Regulatory Knowledge Base*
*Cross-reference: FDA 21 CFR Part 11 | EU GMP Annex 11 | ALCOA+ Principles | FDA Data Integrity Guidance 2018 | EMA Data Integrity Guidance 2016*
