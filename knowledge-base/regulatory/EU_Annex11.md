---
Document: EU GMP Annex 11 Reference Guide
Purpose: Regulatory knowledge for CSV Validation AI Agent
Used By: ICA Context Studio Knowledge Base
Layer: Fixed Regulatory Layer
Version: 1.0
Cross Reference: FDA 21 CFR Part 11
---

# EU GMP Annex 11 — Computerised Systems
## Comprehensive Reference Guide for Pharmaceutical CSV Validation

---

## Quick Reference Summary

| Section | Title                          | Key Requirement                              |
|---------|--------------------------------|----------------------------------------------|
| 1       | Risk Management                | Risk-based approach to validation            |
| 2       | Personnel                      | Competent staff required                     |
| 3       | Suppliers and Service Providers| Formal agreements with suppliers             |
| 4       | Validation                     | Validation evidence required                 |
| 5       | Data                           | Data accuracy and completeness               |
| 6       | Accuracy Checks                | Data entry accuracy checks                   |
| 7       | Data Storage                   | Data stored securely and accessibly          |
| 8       | Printouts                      | Printouts must be identifiable               |
| 9       | Audit Trails                   | Audit trails for GxP relevant data           |
| 10      | Change and Config Management   | Changes must be controlled                   |
| 11      | Periodic Evaluation            | Regular system reviews required              |
| 12      | Security                       | Physical and logical security required       |
| 13      | Incident Management            | Incidents must be reported and reviewed      |
| 14      | Electronic Signature           | E-signatures must be trustworthy             |
| 15      | Batch Release                  | Batch release records must be complete       |
| 16      | Business Continuity            | Continuity plan required for GxP systems     |
| 17      | Archiving                      | Archived data must remain accessible         |

---

## Section 1: Risk Management

**Regulatory Requirement:**
The application of risk management to computerised systems shall be applied throughout the lifecycle of the system, taking into account patient safety, data integrity, and product quality. Risk management decisions must be justified and documented. The level of validation effort must be proportionate to the risk posed by the system.

**Validation Implication:**
The validation team must perform a documented GxP impact assessment and risk assessment for the system before beginning validation activities. The risk assessment must be linked to the validation strategy, determining scope, depth of testing, and frequency of review.

**Test Script Must Verify:**
- System classification (GxP impact: high/medium/low) is documented and approved
- Critical functions identified in the risk assessment are covered by test scripts
- Risk-based rationale for test depth and coverage is documented in the validation plan
- Risk assessment has been reviewed and approved by QA prior to IQ/OQ/PQ execution

**Common Compliance Gaps:**
- Risk assessment performed after validation rather than before
- No traceability between risk assessment findings and test script coverage
- Risk level assigned without documented justification or QA approval

**ALCOA+ Connection:**
Addresses **Attributable** and **Contemporaneous** — risk decisions must be traceable to a named responsible person and captured at the time the assessment is made, not retrospectively.

**FDA 21 CFR Part 11 Cross Reference:**
FDA 21 CFR Part 11 does not explicitly mandate a risk-based approach to validation; risk management is addressed instead in FDA's 2003 Guidance on Part 11 Scope and Application. Annex 11 is more prescriptive in requiring risk management as an integrated lifecycle activity.

**URS Must Include:**
- [ ] Statement of GxP impact and system classification level
- [ ] Identification of critical system functions that carry patient safety or data integrity risk
- [ ] Reference to the applicable risk assessment procedure or SOP

---

## Section 2: Personnel

**Regulatory Requirement:**
There must be close cooperation between all relevant personnel including process owners, system owners, qualified persons, and IT staff. All personnel involved in the validation and operation of computerised systems must have appropriate education, training, and experience.

**Validation Implication:**
The validation team must demonstrate that all individuals executing validation activities are qualified for their roles. Training records must exist before personnel participate in validation execution. Roles and responsibilities must be formally defined.

**Test Script Must Verify:**
- Training records exist for all personnel named in validation protocols
- Role assignments (system owner, process owner, QA reviewer) are documented and approved
- IT personnel involved in system configuration have documented technical competency
- Handover procedures from IT to business owner are documented at go-live

**Common Compliance Gaps:**
- Validation protocols executed by untrained or unqualified individuals
- No documented responsibility matrix defining who owns the system vs. who owns the data
- Training completed after validation execution rather than before

**ALCOA+ Connection:**
Addresses **Attributable** — every action in the validated system and every validation activity must be traceable to a qualified, identified individual.

**FDA 21 CFR Part 11 Cross Reference:**
FDA 21 CFR Part 11 §11.10(i) requires training, but focuses on personnel who use electronic record systems. Annex 11 is broader, requiring competency across the entire lifecycle from design through operation and retirement.

**URS Must Include:**
- [ ] Definition of system owner and process owner roles
- [ ] Requirement that users must be trained before system access is granted
- [ ] Requirement for documented roles and responsibilities matrix

---

## Section 3: Suppliers and Service Providers

**Regulatory Requirement:**
When third parties (e.g., suppliers, service providers, cloud providers) are used, formal agreements must be in place covering all aspects of compliance, including data ownership, access rights, and audit rights. The regulated company retains full responsibility for GxP compliance and cannot delegate this to a supplier.

**Validation Implication:**
The validation team must verify that supplier qualification activities have been completed (audit, questionnaire, or review of supplier documentation) and that a Quality Technical Agreement (QTA) or equivalent is in place before the system goes live.

**Test Script Must Verify:**
- Supplier audit or qualification questionnaire is on file and approved
- Quality Technical Agreement (QTA) is executed and covers GxP obligations
- Supplier change notification process is contractually defined and tested
- Access rights and data ownership clauses are documented in the agreement

**Common Compliance Gaps:**
- No QTA in place for cloud-hosted or SaaS systems used for GxP data
- Supplier qualification treated as optional for COTS software
- No contractual right to audit supplier facilities or processes

**ALCOA+ Connection:**
Addresses **Attributable** and **Legible** — supplier agreements must clearly define who is responsible for data and how data custody is maintained and evidenced throughout the supply chain.

**FDA 21 CFR Part 11 Cross Reference:**
FDA 21 CFR Part 11 does not explicitly address supplier management. Supplier qualification is covered under FDA's broader GMP regulations (21 CFR Part 211). Annex 11 Section 3 is more specific and directly ties supplier management to computerised system compliance.

**URS Must Include:**
- [ ] Requirement for a Quality Technical Agreement with any third-party supplier
- [ ] Statement that the regulated company retains GxP compliance responsibility
- [ ] Requirement for supplier change notification procedures

---

## Section 4: Validation

**Regulatory Requirement:**
All computerised systems must be validated. Validation documentation must demonstrate that the system performs as intended for its intended use throughout its lifecycle. Validation must cover the full lifecycle including design, development, testing, deployment, operation, and retirement. Data migration activities must also be validated.

**Validation Implication:**
A complete validation package is required including Validation Plan, URS, Functional Specifications, Design Specifications, IQ, OQ, PQ protocols and reports, and a Validation Summary Report. Traceability from requirements through to test evidence must be maintained.

**Test Script Must Verify:**
- All URS requirements are covered by at least one test script entry
- Traceability matrix links URS requirements to test scripts and test results
- IQ confirms correct installation, configuration, and infrastructure
- OQ confirms system functions according to specifications under normal and boundary conditions
- PQ confirms system performs correctly in the intended operational environment with real or realistic data

**Common Compliance Gaps:**
- Validation treated as a one-time event rather than a lifecycle activity
- No traceability matrix linking requirements to test evidence
- Data migration validation omitted when legacy data is transferred to a new system

**ALCOA+ Connection:**
Addresses **Complete** and **Consistent** — the validation record must be complete with no gaps, and test results must be consistent with specifications across all validation phases.

**FDA 21 CFR Part 11 Cross Reference:**
FDA 21 CFR Part 11 §11.10(a) requires validation of systems used to create, modify, maintain, or transmit electronic records. Annex 11 extends this to the full system lifecycle including retirement and places greater emphasis on documented traceability throughout.

**URS Must Include:**
- [ ] Statement that the system will be validated prior to GxP use
- [ ] Reference to the Validation Plan and validation lifecycle approach
- [ ] Requirement for full traceability from URS to test evidence
- [ ] Statement on data migration validation if applicable

---

## Section 5: Data

**Regulatory Requirement:**
Computerised systems must be designed so that data is stored correctly and completely. Data entered manually into a system must be checked for accuracy. The original entry of GxP data must be retained; data must not be deleted or overwritten without a controlled process.

**Validation Implication:**
The validation team must verify that the system stores data accurately, that manual data entry is subject to verification controls, and that original data cannot be silently deleted or overwritten. Data integrity controls must be tested.

**Test Script Must Verify:**
- Data entered into the system is stored accurately and completely without truncation or corruption
- Manual data entry fields include accuracy verification (e.g., double entry, range checks, or confirmation prompts)
- Original records are preserved when data is modified (prior value retained in audit trail)
- Data completeness checks prevent saving of incomplete records for GxP-critical fields

**Common Compliance Gaps:**
- No verification step for manual data entry in critical fields
- System allows overwriting of GxP data without retaining the original value
- Data completeness not enforced — mandatory fields can be bypassed

**ALCOA+ Connection:**
Addresses **Accurate**, **Complete**, and **Original** — data must be correct, all required data must be present, and the original record must be preserved unchanged.

**FDA 21 CFR Part 11 Cross Reference:**
FDA 21 CFR Part 11 §11.10(b) requires accurate and complete copies of records. Annex 11 Section 5 focuses more specifically on the integrity of data at the point of entry and the protection of original data values.

**URS Must Include:**
- [ ] Requirement for data accuracy and completeness enforcement
- [ ] Requirement that original data is retained when modifications are made
- [ ] Requirement for mandatory field validation on GxP-critical data entry forms

---

## Section 6: Accuracy Checks

**Regulatory Requirement:**
For critical data entered manually, there must be an additional check on accuracy of the data. This check may be carried out by a second operator or by validated electronic means. The risk assessment shall determine whether such checks are required and for which data.

**Validation Implication:**
The validation team must demonstrate that critical manual data entry points have been identified through risk assessment, and that appropriate accuracy check mechanisms are implemented and tested.

**Test Script Must Verify:**
- Critical manual data entry fields are identified and documented in the risk assessment
- Accuracy check mechanism is in place (second-operator verification or automated validation)
- System rejects or flags data outside defined acceptable ranges
- Accuracy check cannot be bypassed without a documented, controlled procedure

**Common Compliance Gaps:**
- No risk-based identification of which data fields require accuracy checks
- Accuracy checks implemented but not validated or tested
- Single-operator entry allowed for critical parameters without any verification step

**ALCOA+ Connection:**
Addresses **Accurate** and **Contemporaneous** — accuracy checks must be performed at the time of data entry, not reviewed retrospectively, and must ensure correctness of the recorded value.

**FDA 21 CFR Part 11 Cross Reference:**
FDA 21 CFR Part 11 §11.10(f) requires authority checks; accuracy checks for manual data entry are addressed in FDA's data integrity guidance documents rather than in Part 11 directly. Annex 11 is more explicit in requiring a second check for critical manual entries.

**URS Must Include:**
- [ ] Identification of critical data entry fields requiring accuracy checks
- [ ] Specification of the accuracy check method (second operator or automated validation)
- [ ] Requirement that accuracy checks cannot be bypassed without controlled procedure

---

## Section 7: Data Storage

**Regulatory Requirement:**
Data must be secured against unauthorised access, deletion, or modification. Regular backups of all GxP data must be made. Backup integrity and recovery must be tested. Data must be stored in a way that ensures it remains accessible, readable, and retrievable for the full retention period.

**Validation Implication:**
The validation team must verify that backup procedures are implemented, tested, and documented. Data storage infrastructure must be qualified. Access controls must prevent unauthorised modification or deletion of stored data.

**Test Script Must Verify:**
- Backup procedure is documented, scheduled, and executed automatically
- Backup restoration has been tested and restoration success is documented
- Stored data cannot be modified or deleted without appropriate authorisation and audit trail entry
- Data storage media is qualified and appropriate for the retention period required

**Common Compliance Gaps:**
- Backups taken but restoration never tested
- No documented retention period linked to GxP data categories
- Backup storage located in the same physical location as the primary system (no disaster recovery separation)

**ALCOA+ Connection:**
Addresses **Durable** and **Available** — data must be protected from loss or corruption over time and must remain accessible and retrievable throughout the full retention period.

**FDA 21 CFR Part 11 Cross Reference:**
FDA 21 CFR Part 11 §11.10(c) requires protection of records to enable accurate and ready retrieval throughout the records retention period. Annex 11 is more explicit on backup testing requirements and the need to verify recoverability.

**URS Must Include:**
- [ ] Specification of backup frequency and backup retention requirements
- [ ] Requirement that backup restoration is tested periodically
- [ ] Requirement that stored data is protected against unauthorised access, modification, or deletion

---

## Section 8: Printouts

**Regulatory Requirement:**
It must be possible to obtain clear printed copies of electronically stored data. Printouts must include the date and time of printing and must clearly identify the data. Printouts used as GxP records must be equivalent in meaning and completeness to the electronic source.

**Validation Implication:**
The validation team must verify that printed reports and records include all required identifying information and accurately represent the underlying electronic data. The system must be tested to confirm printout accuracy and completeness.

**Test Script Must Verify:**
- Printed records include system name, report title, date and time of printing, and page numbers
- Printed data accurately reflects the data stored in the system at the time of printing
- Printouts for GxP records include all fields required for regulatory compliance
- Printed reports are legible and unambiguous

**Common Compliance Gaps:**
- Printouts do not include date/time stamp of when the printout was generated
- Printed reports omit fields that are visible on screen but excluded from the print template
- No test to verify that printed output matches electronic record content

**ALCOA+ Connection:**
Addresses **Legible** and **Attributable** — printed records must be clearly readable and must identify the system and context from which they originate.

**FDA 21 CFR Part 11 Cross Reference:**
FDA 21 CFR Part 11 §11.10(b) requires the ability to generate accurate and complete copies of records in both human-readable and electronic form. Annex 11 adds specific requirements for printout identification elements (date, time, system identification).

**URS Must Include:**
- [ ] Requirement that all printouts include date, time, and system identification
- [ ] Requirement that printed output accurately and completely represents the electronic record
- [ ] Specification of which reports require printed output capability for GxP purposes

---

## Section 9: Audit Trails

**Regulatory Requirement:**
Computerised systems must have audit trails for GxP-relevant data. Audit trails must capture who made a change, what was changed, the old value, the new value, and when the change was made. Audit trails must be retained for the life of the record, must be protected from modification or deletion, and must be regularly reviewed.

**Validation Implication:**
The validation team must verify that audit trail functionality is correctly implemented for all GxP-critical data fields, that the audit trail captures all required elements, that it cannot be disabled or modified by users, and that the review process is defined and tested.

**Test Script Must Verify:**
- Audit trail captures: username, timestamp, field changed, old value, new value, and reason for change (where required)
- Audit trail entries cannot be modified or deleted by any user including system administrators
- Audit trail is enabled by default and cannot be disabled without a controlled, logged administrative action
- Audit trail review procedure is defined, and system supports periodic review (e.g., filtering, reporting)
- Audit trail is retained for at least as long as the associated GxP record

**Common Compliance Gaps:**
- Audit trail captures what changed but not the previous value
- Audit trail can be cleared or disabled by administrators without a logged record
- No defined procedure or schedule for audit trail review
- Audit trail retention period shorter than the GxP record retention period

**ALCOA+ Connection:**
Addresses **Attributable**, **Contemporaneous**, **Original**, and **Accurate** — the audit trail is the primary mechanism ensuring all ALCOA+ principles are enforced for electronic data modifications.

**FDA 21 CFR Part 11 Cross Reference:**
FDA 21 CFR Part 11 §11.10(e) requires computer-generated, time-stamped audit trails for operator actions that create, modify, or delete electronic records. Annex 11 additionally requires regular review of audit trails and is more explicit about protecting audit trail data from any alteration.

**URS Must Include:**
- [ ] Requirement for audit trail on all GxP-relevant data fields
- [ ] Specification of audit trail elements: user, timestamp, old value, new value, reason
- [ ] Requirement that audit trail is protected from modification or deletion
- [ ] Requirement for a defined audit trail review procedure and frequency

---

## Section 10: Change and Configuration Management

**Regulatory Requirement:**
Any changes to a computerised system — including software, hardware, and configuration — must follow a controlled process. Changes must be assessed for GxP impact, documented, tested, and approved before implementation. Configuration settings for validated systems must be documented and controlled.

**Validation Implication:**
The validation team must verify that a change control procedure is in place and that system configuration is documented in a baseline configuration record. Post-change validation activities must be proportionate to the risk of the change.

**Test Script Must Verify:**
- Change control SOP is referenced and in place prior to system go-live
- System configuration settings are documented in a baseline configuration record
- A test change is processed through the change control procedure to verify the process works end-to-end
- Impact assessment for changes identifies affected validated functionality
- System prevents unauthorised configuration changes

**Common Compliance Gaps:**
- Configuration changes made directly in production without change control
- No baseline configuration document to compare against after changes
- Change impact assessment does not identify which validated test scripts need to be re-executed

**ALCOA+ Connection:**
Addresses **Consistent** and **Attributable** — changes must be systematically controlled so the system remains in a known, consistent state, and all changes are traceable to an authorised individual and business justification.

**FDA 21 CFR Part 11 Cross Reference:**
FDA 21 CFR Part 11 §11.10(k) requires use of operational and design system checks to enforce permitted sequencing of steps. Change control is addressed more broadly in FDA GMP regulations. Annex 11 Section 10 is more explicit in linking change management directly to the computerised systems lifecycle.

**URS Must Include:**
- [ ] Requirement for a formal change control process for all system changes
- [ ] Requirement for a baseline configuration record
- [ ] Requirement that changes are assessed for GxP impact before implementation

---

## Section 11: Periodic Evaluation

**Regulatory Requirement:**
Computerised systems must be periodically evaluated to confirm they remain in a validated state and continue to comply with applicable regulations and internal requirements. The evaluation must be documented and any required corrective actions must be tracked to closure.

**Validation Implication:**
The validation team must establish a periodic review schedule and procedure during the validation project. The first periodic review date must be defined in the Validation Summary Report or System Owner agreement.

**Test Script Must Verify:**
- Periodic review procedure is defined and approved
- System owner review checklist covers: incident trends, change history, audit trail review, user access review, and backup verification
- Periodic review report template includes required sign-off by system owner and QA
- First scheduled review date is documented

**Common Compliance Gaps:**
- No periodic review procedure defined at go-live; reviews only happen when triggered by an incident
- Periodic reviews performed but not documented or approved
- Review frequency not risk-based (same frequency applied to all systems regardless of criticality)

**ALCOA+ Connection:**
Addresses **Consistent** — periodic evaluation confirms that the system continues to perform in a consistent and validated manner over time, and that data integrity controls remain effective.

**FDA 21 CFR Part 11 Cross Reference:**
FDA 21 CFR Part 11 does not explicitly require periodic evaluation of validated systems. This is a significant difference — Annex 11 Section 11 is unique in creating an ongoing lifecycle obligation that goes beyond the initial validation.

**URS Must Include:**
- [ ] Requirement for a defined periodic evaluation schedule
- [ ] Requirement that periodic evaluations are documented and approved by QA
- [ ] Reference to the periodic review SOP or procedure

---

## Section 12: Security

**Regulatory Requirement:**
Physical and logical security must be applied to computerised systems to prevent unauthorised access. Access must be granted based on defined roles. Logical access controls must include individual user accounts, role-based access, and the ability to lock or revoke access. Physical access to system infrastructure must be controlled.

**Validation Implication:**
The validation team must verify that the user access management system is functioning correctly, that access rights are role-appropriate, that access provisioning and deprovisioning processes are tested, and that physical security controls for infrastructure are in place.

**Test Script Must Verify:**
- User accounts are individual (no shared accounts for GxP activities)
- Role-based access control is correctly configured and tested for each defined role
- Access provisioning requires approval and is documented
- Account lockout is triggered after a defined number of failed login attempts
- Access deprovisioning (revoking access for leavers) is tested and effective
- Physical access to servers and infrastructure is restricted and logged

**Common Compliance Gaps:**
- Shared or generic accounts used for GxP system access
- Access rights not reviewed periodically; former employees retain active accounts
- No account lockout policy or lockout threshold is too high (e.g., unlimited attempts)
- Physical security of infrastructure not addressed in the validation package

**ALCOA+ Connection:**
Addresses **Attributable** — individual user accounts are the foundational control ensuring that every action in the system can be attributed to a specific, identified individual.

**FDA 21 CFR Part 11 Cross Reference:**
FDA 21 CFR Part 11 §11.10(d) and §11.10(g) require limiting system access to authorised individuals and use of device checks and authority checks. Annex 11 Section 12 adds physical security requirements and is more explicit about the need for periodic access reviews.

**URS Must Include:**
- [ ] Requirement for individual user accounts (no shared accounts)
- [ ] Requirement for role-based access control with defined roles
- [ ] Requirement for account lockout after failed login attempts
- [ ] Requirement for physical security controls for system infrastructure

---

## Section 13: Incident Management

**Regulatory Requirement:**
All GxP-relevant incidents must be reported, recorded, and investigated. The root cause of incidents must be determined and corrective and preventive actions (CAPAs) implemented where necessary. Incident trends must be reviewed as part of periodic system evaluation.

**Validation Implication:**
The validation team must verify that an incident management procedure is in place and that the system or supporting processes can capture, track, and resolve GxP incidents. Incident management integration must be referenced in the validation package.

**Test Script Must Verify:**
- Incident logging procedure is documented and referenced in the system's operational procedures
- Incident records capture: date, description, severity, affected data or processes, investigation findings, and CAPA
- Escalation path for critical incidents (e.g., data integrity breach) is defined and tested
- Incident trending is included in the periodic review scope

**Common Compliance Gaps:**
- Incidents logged informally (e.g., email) rather than in a controlled system
- No root cause analysis performed for GxP incidents; issues closed as resolved without investigation
- Incident trends not reviewed during periodic system evaluations

**ALCOA+ Connection:**
Addresses **Complete** — a complete record requires that deviations, system failures, and data anomalies are recorded, investigated, and resolved, not silently ignored.

**FDA 21 CFR Part 11 Cross Reference:**
FDA 21 CFR Part 11 does not directly address incident management for computerised systems. Incident management for GxP systems is primarily addressed in FDA's broader GMP deviation and CAPA regulations. Annex 11 Section 13 makes it an explicit computerised system requirement.

**URS Must Include:**
- [ ] Requirement for a defined incident management and reporting procedure
- [ ] Requirement that GxP incidents are investigated and CAPAs are implemented
- [ ] Requirement that incident trends are reviewed periodically

---

## Section 14: Electronic Signature

**Regulatory Requirement:**
Electronic signatures applied to GxP records must be trustworthy, reliable, and equivalent to handwritten signatures. The system must ensure that signatures cannot be repudiated and that they are permanently linked to their associated records. Signatories must not be able to use another person's credentials.

**Validation Implication:**
The validation team must verify that the electronic signature implementation meets all requirements: unique user credentials, confirmation of signing intent, non-repudiation, and permanent linkage to the signed record. Signature workflows must be tested end-to-end.

**Test Script Must Verify:**
- Electronic signature requires unique username and password (or equivalent biometric/token)
- Signing requires active confirmation of intent (not an implicit action)
- Signed record cannot be modified after signing without invalidating the signature or creating a new signature event
- Signature is permanently linked to the record and captured in the audit trail
- System prevents use of another user's credentials to apply a signature
- Signature manifest includes: signatory name, date, time, and meaning of signature

**Common Compliance Gaps:**
- Electronic signature implemented as a simple checkbox without credential re-entry
- Signed records can be modified after signing without triggering a re-signature requirement
- Signature meaning (e.g., "Reviewed", "Approved") not defined or not captured in the signature record

**ALCOA+ Connection:**
Addresses **Attributable** and **Contemporaneous** — the electronic signature must unambiguously identify the signatory and capture the exact date and time the signature was applied.

**FDA 21 CFR Part 11 Cross Reference:**
FDA 21 CFR Part 11 Subpart C (§11.50–§11.100) provides detailed technical requirements for electronic signatures including uniqueness, non-repudiation, and the requirement to link signatures to records. Annex 11 Section 14 is more principles-based; FDA Part 11 is more technically prescriptive on signature components.

**URS Must Include:**
- [ ] Statement of whether electronic signatures are used and for which records
- [ ] Requirement that signatures are unique to the individual and cannot be shared
- [ ] Requirement that the meaning of each signature is defined and captured
- [ ] Requirement that signed records are protected from modification

---

## Section 15: Batch Release

**Regulatory Requirement:**
For batch release, the system must be capable of producing a complete and accurate batch record. The Qualified Person (QP) must be able to confirm that all required checks have been completed and that the batch record is complete before release. Electronic batch records must meet all the requirements of paper batch records.

**Validation Implication:**
The validation team must verify that the system can generate a complete batch record that includes all required GxP data, that QP release workflows are correctly configured, and that the electronic batch record is legally equivalent to the paper record it replaces.

**Test Script Must Verify:**
- System generates a complete batch record including all required data fields defined in the batch record specification
- QP release workflow requires completion of all mandatory review steps before release is possible
- Batch record is locked upon release and cannot be modified without a deviation
- Electronic batch record includes all required signatures with date, time, and meaning
- System prevents batch release if any mandatory fields or review steps are incomplete

**Common Compliance Gaps:**
- Electronic batch record missing fields that were present in the paper batch record it replaced
- QP release possible even when mandatory review steps are incomplete
- Batch record not locked after QP release; amendments possible without deviation process

**ALCOA+ Connection:**
Addresses **Complete** and **Consistent** — the batch record must be fully complete with no missing data before release, and the format must be consistent and meet the same standard as paper records.

**FDA 21 CFR Part 11 Cross Reference:**
FDA 21 CFR Part 11 provides the framework for electronic records used in batch documentation (applicable under 21 CFR Part 211 for batch records). Annex 11 Section 15 is specific to the QP release process, which is a European regulatory requirement with no direct FDA equivalent (FDA uses a different release authorisation model).

**URS Must Include:**
- [ ] Specification of all data fields required in the electronic batch record
- [ ] Requirement for a QP release workflow with mandatory completion steps
- [ ] Requirement that the batch record is locked upon release
- [ ] Requirement that the electronic batch record is equivalent to the paper record it replaces

---

## Section 16: Business Continuity

**Regulatory Requirement:**
For GxP-critical computerised systems, a business continuity plan must be in place to ensure that operations can continue, or be restored rapidly, in the event of system failure. Backup systems, recovery procedures, and alternative working methods must be defined, documented, and tested.

**Validation Implication:**
The validation team must verify that backup and recovery procedures are in place and tested. Disaster recovery capabilities must be documented. Recovery time objectives (RTO) and recovery point objectives (RPO) must be defined for GxP-critical systems.

**Test Script Must Verify:**
- Backup procedure is automated, scheduled, and covers all GxP data
- Recovery from backup has been tested and recovery time is within defined RTO
- Data recovered from backup is complete and accurate (integrity check post-recovery)
- Fallback procedure (e.g., paper-based backup process) is documented for system unavailability
- Business continuity plan is reviewed and approved

**Common Compliance Gaps:**
- No defined RTO or RPO for the GxP system
- Disaster recovery plan exists but has never been tested
- Fallback to paper-based operations not defined or not practical given current workflow

**ALCOA+ Connection:**
Addresses **Durable** and **Available** — GxP data must survive system failures without loss, and the system (or an equivalent alternative) must be available to support GxP operations without unacceptable interruption.

**FDA 21 CFR Part 11 Cross Reference:**
FDA 21 CFR Part 11 §11.10(c) requires protection of records to ensure accuracy and ready retrieval throughout the record retention period. Business continuity and disaster recovery planning are more comprehensively addressed in Annex 11 Section 16 and in FDA's broader GMP guidance documents.

**URS Must Include:**
- [ ] Specification of backup frequency and backup retention period
- [ ] Definition of RTO and RPO for the system
- [ ] Requirement for a tested disaster recovery and business continuity plan
- [ ] Requirement for a defined fallback procedure during system unavailability

---

## Section 17: Archiving

**Regulatory Requirement:**
GxP data must be archived in a way that ensures it remains accessible, readable, and authentic for the full regulatory retention period. Archived data must be protected against loss, corruption, and unauthorised access. The ability to retrieve and read archived data must be periodically tested throughout the retention period.

**Validation Implication:**
The validation team must verify that archiving procedures are in place, that the archive media and format will remain readable for the required retention period, and that retrieval and readability tests are performed and documented.

**Test Script Must Verify:**
- Archiving procedure is documented and covers all GxP data categories with their retention periods
- Archived data can be retrieved and is readable in human-understandable format
- Archived data is protected against modification or deletion
- Archive integrity check (e.g., checksum verification) is performed and documented
- Readability testing of archived data is scheduled and documented at defined intervals

**Common Compliance Gaps:**
- Data archived in a proprietary format that requires obsolete software to read
- No periodic readability testing; archived data found to be unreadable only when needed for inspection
- Archived data stored without integrity controls; no way to detect corruption or tampering

**ALCOA+ Connection:**
Addresses **Durable**, **Legible**, and **Available** — archived records must endure for the full retention period, remain readable and understandable, and be available for retrieval when required by regulators or internal review.

**FDA 21 CFR Part 11 Cross Reference:**
FDA 21 CFR Part 11 §11.10(c) requires protection of records for accurate retrieval throughout the retention period. Annex 11 Section 17 adds a more explicit requirement for periodic readability testing of archived data, which is not explicitly stated in FDA Part 11.

**URS Must Include:**
- [ ] Specification of data retention periods for all GxP data categories
- [ ] Requirement that archived data remains readable in human-understandable format
- [ ] Requirement for periodic archive readability testing
- [ ] Requirement that archived data is protected against modification or deletion

---

## EU Annex 11 — Master URS Compliance Checklist

Use this checklist to verify a URS satisfies all EU Annex 11 requirements before proceeding to test script generation.

### Risk Management
- [ ] URS documents GxP impact assessment
- [ ] URS identifies critical functions
- [ ] URS references risk assessment procedure
- [ ] URS proportionate to system risk level

### Validation
- [ ] URS states system will be validated
- [ ] URS references validation plan
- [ ] URS covers entire system lifecycle
- [ ] URS addresses data migration if applicable

### Data Integrity
- [ ] URS specifies data accuracy requirements
- [ ] URS addresses data completeness
- [ ] URS specifies data entry checks
- [ ] URS addresses original data retention

### Audit Trails
- [ ] URS specifies audit trail for GxP data
- [ ] URS defines events captured
- [ ] URS addresses audit trail protection
- [ ] URS specifies review frequency

### Security
- [ ] URS defines physical security requirements
- [ ] URS defines logical access controls
- [ ] URS addresses unauthorized access prevention
- [ ] URS covers remote access if applicable

### Change Control
- [ ] URS addresses change management process
- [ ] URS covers configuration management
- [ ] URS addresses impact assessment for changes

### Business Continuity
- [ ] URS addresses backup requirements
- [ ] URS specifies recovery procedures
- [ ] URS defines recovery time objectives
- [ ] URS addresses availability requirements

### Electronic Signatures
- [ ] URS states whether e-signatures are used
- [ ] URS defines trustworthiness requirements
- [ ] URS addresses signature equivalence to handwritten signatures

### Archiving
- [ ] URS specifies archiving requirements
- [ ] URS addresses data readability over time
- [ ] URS specifies retention periods

---

## Annex 11 vs FDA 21 CFR Part 11 — Key Differences

Validators working on systems that must comply with both EU GMP Annex 11 and FDA 21 CFR Part 11 must be aware of the following critical differences. In most cases the more stringent requirement of either regulation should be applied to achieve dual compliance.

| Topic | FDA 21 CFR Part 11 | EU Annex 11 | Validator Action |
|-------|-------------------|-------------|------------------|
| Scope of application | Applies to electronic records and signatures that are required by FDA regulations or submitted to FDA | Applies to all GxP computerised systems across the full lifecycle, regardless of whether records are submitted to a regulator | Apply Annex 11 scope (broader) for any system used in GxP activities; do not limit validation scope to submitted records only |
| Risk management approach | Risk-based approach addressed in FDA's 2003 Guidance on Part 11 Scope and Application (guidance only, not in the regulation itself) | Risk management is explicitly embedded in the regulation (Section 1) and must be applied throughout the system lifecycle | Document a formal risk assessment for every GxP system as a regulatory requirement, not merely a best practice |
| Supplier management | Supplier qualification addressed under 21 CFR Part 211 GMP regulations; Part 11 itself does not address supplier agreements | Annex 11 Section 3 explicitly requires formal Quality Technical Agreements with all third-party suppliers and service providers | Ensure a QTA is in place for all SaaS, cloud, or outsourced GxP systems to satisfy the more specific Annex 11 requirement |
| Periodic review requirement | No explicit requirement for periodic system review in 21 CFR Part 11; covered generally in FDA GMP guidance | Annex 11 Section 11 explicitly requires documented periodic evaluations of computerised systems | Establish a periodic review schedule and procedure for all GxP systems; treat this as a regulatory requirement not optional |
| Cloud and hosted systems | FDA issued specific cloud guidance (2023); Part 11 applies regardless of hosting model | Annex 11 Section 3 explicitly addresses service providers including cloud; QTA and audit rights are mandatory | Ensure cloud/SaaS supplier agreements include right to audit, data ownership clauses, and GxP compliance obligations |
| Data integrity focus | Part 11 focuses on authenticity and reliability of electronic records and signatures | Annex 11 has broader data integrity emphasis aligned with EMA's 2016 Data Integrity Guidance; covers the full data lifecycle including original data retention | Apply EMA data integrity principles across all GxP data lifecycle stages, not only at the point of electronic record creation |
| Audit trail specifics | §11.10(e) requires audit trails; FDA guidance recommends but does not mandate regular review of audit trails | Section 9 explicitly requires regular review of audit trails as part of system operations | Define, document, and test an audit trail review procedure as a mandatory operational requirement, not an optional review activity |

---

*Document Version 1.0 | EU GMP Annex 11 (2011) | For use in ICA Context Studio Regulatory Knowledge Base*
*Cross-reference: FDA 21 CFR Part 11 | ALCOA+ Principles | CSV Validation JSON-LD Schema*
