# Standard Operating Procedure
## Computer System Validation Procedure

---

| Field | Details |
|---|---|
| **SOP Number** | SOP-IT-001 |
| **Title** | Computer System Validation Procedure |
| **Company** | Global Pharma Solutions Ltd |
| **Department** | IT Quality |
| **Version** | 3.0 |
| **Status** | Approved — Effective |
| **Effective Date** | 15 January 2026 |
| **Review Due Date** | 15 January 2028 |
| **Prepared By** | R. Patel, IT Quality Manager |
| **Reviewed By** | S. O'Brien, Head of Quality Assurance |
| **Approved By** | Dr. M. Lindqvist, VP Quality & Regulatory |
| **Supersedes** | SOP-IT-001 v2.1 (dated 10 March 2024) |
| **Classification** | GxP Critical |
| **Distribution** | IT Quality, Quality Assurance, Information Technology, Validation Team |

---

## 1. Purpose and Scope

### 1.1 Purpose

This Standard Operating Procedure (SOP) defines the requirements, responsibilities, and procedural steps for the validation of computerised systems used in GxP-regulated activities at Global Pharma Solutions Ltd (hereafter referred to as "the Company"). The procedure ensures that all GxP computerised systems are fit for their intended purpose, comply with applicable regulatory requirements, and are maintained in a validated state throughout their operational lifecycle.

This SOP implements the requirements of FDA 21 CFR Part 11 (Electronic Records and Electronic Signatures), EU GMP Annex 11 (Computerised Systems), GAMP5 (Good Automated Manufacturing Practice), and ALCOA+ data integrity principles.

### 1.2 Scope

This SOP applies to all computerised systems used by Global Pharma Solutions Ltd that:

- Create, modify, maintain, archive, retrieve, or transmit electronic records subject to GxP regulations
- Control GxP manufacturing processes or laboratory operations
- Are used to generate data that supports regulatory submissions
- Replace, in whole or in part, a manual GxP-regulated activity

This SOP applies to all sites and departments within Global Pharma Solutions Ltd including, but not limited to: Manufacturing, Quality Control, Quality Assurance, Research and Development, Regulatory Affairs, and Supply Chain.

**Out of Scope**: Non-GxP business systems (e.g., finance, HR, non-regulated procurement systems) do not require validation under this SOP, although good practice principles are encouraged. Infrastructure components such as networks, servers, and operating systems are managed under the IT Infrastructure Qualification procedure (SOP-IT-003).

### 1.3 GxP System Categories

All in-scope computerised systems shall be categorised according to the GAMP5 software classification framework prior to validation planning:

| GAMP5 Category | Description | Validation Approach |
|---|---|---|
| Category 1 | Infrastructure software (OS, network) | Qualification per SOP-IT-003 |
| Category 2 | Non-configured software (firmware) | Evidence review + IQ |
| Category 3 | Non-configured software (standard packages) | IQ + OQ |
| Category 4 | Configured software (COTS with configuration) | IQ + OQ + UAT |
| Category 5 | Custom / bespoke software | Full lifecycle validation (URS → UAT) |

---

## 2. Responsibilities

### 2.1 Validation Team (IT Quality)

The Validation Team, led by the IT Quality Manager, is responsible for:

- Maintaining and reviewing this SOP on a biennial basis or following regulatory updates
- Providing validation methodology guidance and oversight to system project teams
- Authoring or reviewing all validation deliverables (VMP, protocols, reports) for GxP systems
- Maintaining the GxP System Inventory (GPS-REG-001) with current validation status for all in-scope systems
- Escalating unresolved validation findings to the Head of Quality Assurance
- Ensuring that validation timelines are incorporated into project plans during the procurement phase
- Reviewing and approving the Validation Master Plan for all Category 4 and Category 5 systems
- Delivering validation methodology training to project teams as required

### 2.2 Information Technology Department

The IT Department is responsible for:

- Identifying and registering all new or substantially changed GxP systems with the IT Quality team prior to procurement or development
- Providing infrastructure qualification evidence (server build records, network diagrams, OS configuration) as input to IQ protocols
- Executing or supporting Installation Qualification (IQ) testing with appropriate IT technical staff
- Managing vendor relationships and obtaining vendor documentation packages (SOC 2, IQOQ templates, SDS)
- Implementing and maintaining system security configurations (access control, encryption, audit logging) as specified in validation protocols
- Providing Change Advisory Board (CAB) assessment for all changes to validated systems
- Maintaining system backups and providing evidence of backup testing to the Validation Team on request
- Decommissioning validated systems in accordance with the Data Archival and System Retirement procedure (SOP-IT-008)

### 2.3 Quality Assurance

The Quality Assurance (QA) department is responsible for:

- Reviewing and approving all GxP validation deliverables prior to system go-live, including URS, VMP, IQ/OQ/UAT protocols, and Validation Summary Reports
- Performing or overseeing independent tester activities for OQ and UAT execution where separation of duties requires it
- Reviewing all open deviations and unresolved test failures prior to authorising system release
- Approving the formal release of the validated system for GxP production use via the Validation Summary Report sign-off
- Ensuring that validation evidence is filed in the Validation Master File (VMF) in accordance with the Document Management SOP (SOP-QA-002)
- Participating in vendor audits and reviewing vendor quality documentation as part of supplier qualification
- Providing QA oversight during periodic review assessments

### 2.4 System Owner

The System Owner is a nominated member of the business (department head or their designee) who is accountable for the GxP system throughout its operational lifecycle. The System Owner is responsible for:

- Authoring or providing the functional input for the User Requirements Specification (URS)
- Confirming that the URS accurately reflects the business and regulatory requirements before submission to the Validation Team
- Approving the Validation Master Plan and Validation Summary Report as the business representative
- Ensuring that all users of the validated system have completed the required training before accessing the system in GxP operation
- Authorising changes to the validated system via the change control process (Section 3.6)
- Initiating and overseeing the periodic review process (Section 3.7)
- Ensuring that the system is used in accordance with its validated state and approved procedures

---

## 3. Procedure Steps

---

### 3.1 Validation Planning

#### 3.1.1 GxP Impact Assessment

Before any validation activity commences, the System Owner and IT Quality Manager shall jointly complete a GxP Impact Assessment (Form GPS-F-VAL-001) for the proposed system. The assessment shall determine:

- Whether the system is within the scope of this SOP (Section 1.2)
- The applicable GAMP5 category (Section 1.3)
- The regulatory frameworks applicable to the system
- The risk level of the system (High / Medium / Low) based on patient safety, product quality, and data integrity impact

The completed GxP Impact Assessment shall be reviewed and approved by Quality Assurance before proceeding.

#### 3.1.2 Validation Master Plan

For all Category 4 and Category 5 systems, and for Category 3 systems assessed as High risk, a Validation Master Plan (VMP) shall be prepared using the VMP Template (GPS-T-VAL-001). The VMP shall define:

- System description and regulatory context
- Validation strategy and scope
- GAMP5 category and risk-based testing rationale
- Validation deliverables list with owners and target dates
- Roles and responsibilities specific to the project
- Deviations and change control approach during validation
- Training requirements prior to go-live
- Criteria for validation completion and system release

The VMP shall be reviewed by IT Quality and approved by Quality Assurance and the System Owner before any protocol authoring commences.

#### 3.1.3 Vendor Assessment

Prior to procurement of Category 4 or Category 5 systems, the Validation Team shall conduct a Vendor Assessment to evaluate the vendor's Software Development Lifecycle (SDLC) quality and ability to provide compliant validation support. The Vendor Assessment shall include:

- Review of vendor SOC 2 Type II report or equivalent quality system certification
- Review of vendor standard validation documentation package (IQ/OQ templates, SDS, traceability matrix)
- On-site or remote audit of the vendor's quality management system where the risk assessment indicates High risk
- Vendor audit findings shall be documented on Form GPS-F-VAL-002 and reviewed by Quality Assurance

---

### 3.2 URS Preparation

#### 3.2.1 URS Authorship and Content

The System Owner, with support from the Validation Team, shall author the User Requirements Specification (URS) using the URS Template (GPS-T-VAL-002). The URS shall serve as the primary requirements document and the basis for all subsequent validation testing.

The URS shall include, as a minimum:

- Document header with version, author, approval status, and regulatory scope
- System description: purpose, user base, technical environment, and integrations
- Numbered functional requirements (format: REQ-XXX) each specifying what the system shall do
- Non-functional requirements: performance, security, availability, and scalability
- Compliance requirements: applicable regulations and how they are addressed
- Assumptions, constraints, and dependencies
- Glossary of terms

#### 3.2.2 Requirement Quality Standards

Each requirement in the URS shall comply with the SMART criteria:

- **Specific**: Unambiguous — one interpretation only
- **Measurable**: Contains acceptance criteria that can be objectively tested
- **Achievable**: Technically feasible within project constraints
- **Relevant**: Directly traceable to a business need or regulatory obligation
- **Testable**: Can be verified by inspection, demonstration, or test

Requirements that are vague, untestable, or missing measurable criteria shall be flagged by the Validation Team during URS review and returned to the System Owner for clarification before approval.

#### 3.2.3 URS Review and Approval

The completed URS shall follow the standard document approval workflow (per SOP-QA-002):

1. System Owner reviews and endorses for technical accuracy
2. IT Quality reviews for validation completeness and regulatory coverage
3. Quality Assurance reviews for GxP compliance
4. Head of Quality Assurance provides final approval

The approved URS is version-controlled in the document management system and forms the baseline for all subsequent validation work. No changes to the URS after approval shall be made without a formal change control record.

---

### 3.3 Risk Assessment

#### 3.3.1 Purpose of Risk Assessment

A formal risk assessment shall be performed for all Category 4 and Category 5 systems, and for any system where the GxP Impact Assessment identified a High or Medium risk rating. The purpose of the risk assessment is to:

- Identify system functions that, if they failed, could directly impact patient safety, product quality, or data integrity
- Prioritise validation testing effort on the highest-risk functions
- Justify the extent of testing (test depth and coverage) in the OQ and UAT protocols

#### 3.3.2 Risk Assessment Method

The Validation Team shall use the Risk Assessment Template (GPS-T-VAL-003) based on Failure Mode and Effects Analysis (FMEA). For each system function or requirement, the team shall assess:

| Parameter | Scale | Description |
|---|---|---|
| **Severity (S)** | 1–5 | Impact on patient safety, product quality, or data integrity if the function fails |
| **Probability (P)** | 1–5 | Likelihood of the failure occurring |
| **Detectability (D)** | 1–5 | Likelihood that the failure would be detected before harm occurs (inverse: 1 = easily detected) |
| **Risk Priority Number (RPN)** | S × P × D | Combined risk score; maximum 125 |

**RPN Thresholds**:

| RPN Range | Risk Level | Testing Requirement |
|---|---|---|
| 75–125 | Critical | Mandatory test coverage; multiple test cases; negative testing required |
| 25–74 | High | Full test coverage; at least one positive and one negative test case |
| 10–24 | Medium | Test coverage required; positive testing minimum |
| 1–9 | Low | Periodic review or sampling sufficient; full testing discretionary |

#### 3.3.3 Risk Assessment Review

The completed risk assessment shall be reviewed by Quality Assurance and the System Owner. Risk mitigations (procedural controls, additional test cases, or configuration changes) shall be agreed and documented. The approved risk assessment shall be referenced in the OQ and UAT protocol headers to demonstrate that test coverage is risk-justified.

---

### 3.4 Testing — IQ, OQ, and UAT

#### 3.4.1 General Testing Requirements

All validation testing shall comply with the following general requirements:

- Protocols shall be authored, reviewed, and **approved before execution commences** — no retrospective protocol writing is permitted
- Each test step shall contain: test step number, objective, pre-conditions, execution instructions, expected result, actual result field, and pass/fail field
- All test execution shall be performed in a dedicated validation environment (not production) unless a documented risk-based justification for production testing is approved by QA
- Testers shall have completed system training appropriate to their testing role before executing test scripts
- All test results shall be recorded contemporaneously (ALCOA+ principle) — entries shall not be pre-dated or post-dated
- Deviations from the approved protocol (unexpected results, out-of-sequence execution, re-testing) shall be documented on a Deviation Record (Form GPS-F-VAL-004) at the time of occurrence
- Ink corrections to handwritten test records shall use a single line strikethrough, with the corrector's initials and date — correction fluid (Tipp-Ex) is strictly prohibited

#### 3.4.2 Installation Qualification (IQ)

The IQ protocol verifies that the system has been installed correctly in accordance with vendor specifications and the approved system design. The IQ shall verify as a minimum:

- Hardware components: server specifications, network connectivity, storage capacity
- Software components: application version, operating system version, database version
- System configuration: security settings, user account structure, licence compliance
- Physical environment: data centre location, temperature/humidity controls (where applicable)
- Vendor installation documentation: installation guides, release notes, certificate of installation

**IQ execution** may be performed by IT Department staff with Validation Team oversight. The completed IQ shall be reviewed and approved by IT Quality and Quality Assurance.

#### 3.4.3 Operational Qualification (OQ)

The OQ protocol verifies that all system functions operate as designed under normal and boundary conditions, based on the approved URS and risk assessment. The OQ shall include:

- Positive testing: each critical and high-risk function tested under normal expected conditions
- Negative testing: each critical and high-risk function tested with invalid inputs or unauthorised access attempts (rejection testing)
- Boundary testing: functions tested at the defined minimum and maximum parameters
- Security testing: user authentication, role-based access control, session timeout, audit trail generation
- Integration testing: data exchange between the system and integrated external systems (SAP, LIMS, Azure AD)
- Performance testing: response times and behaviour under simulated peak user load (50 concurrent users)

For FDA 21 CFR Part 11 applicable systems, the OQ shall include dedicated test cases for:

- Electronic signature application, meaning, and non-repudiation
- Audit trail completeness, immutability, and retrieval
- Access control and prevention of unauthorised record modification

**OQ execution** shall be performed by Validation Team staff or trained designees. All OQ testing shall be independently witnessed. The completed OQ shall be reviewed and approved by IT Quality and Quality Assurance.

#### 3.4.4 User Acceptance Testing (UAT)

The UAT protocol verifies that the configured system meets the business process requirements from the perspective of the end user, and that the system is ready for GxP production use. UAT shall be executed by representative end users (not the Validation Team) under the supervision of the System Owner.

UAT scenarios shall be based on real business workflows, including:

- End-to-end document creation, review, and approval workflow
- Training assignment and completion sign-off
- Document search and retrieval under operational conditions
- Periodic review initiation and completion
- Report generation and export
- Administrator functions: user provisioning, role assignment

UAT shall only commence after OQ has been completed and all OQ critical deviations have been resolved and closed.

**UAT execution** shall be performed by nominated end users. The System Owner shall review and approve the completed UAT protocol.

#### 3.4.5 Deviation Management During Testing

Any test step that does not achieve the expected result shall be recorded as a deviation. Deviations shall be classified as:

| Classification | Definition | Resolution Requirement |
|---|---|---|
| **Critical** | Direct patient safety, product quality, or data integrity impact | Must be resolved and re-tested before validation can progress |
| **Major** | Significant non-compliance with a requirement; workaround required | Must be resolved before system release; compensating control may be interim measure |
| **Minor** | Low-risk defect; cosmetic or non-GxP impact | May be resolved post-release with documented risk acceptance by QA |

A summary of all deviations, their classification, resolution, and re-test results shall be included in the Validation Summary Report.

---

### 3.5 Validation Summary Report

Upon completion of IQ, OQ, and UAT, the Validation Team shall prepare a Validation Summary Report (VSR) using the VSR Template (GPS-T-VAL-005). The VSR shall include:

- Executive summary of the validation scope, approach, and outcome
- Reference list of all validation deliverables (VMP, URS, risk assessment, protocols, deviations)
- Summary of test execution results: total tests, passed, failed, deviated
- Summary of all deviations: classification, root cause, resolution, and re-test status
- Outstanding items: any minor deviations accepted post-release, with risk acceptance rationale
- Traceability matrix confirming all URS requirements have been tested
- Conclusion statement confirming the system is (or is not) suitable for GxP production use
- Formal release recommendation

The VSR shall be reviewed and approved by:

1. Validation Team Lead (IT Quality)
2. System Owner
3. Head of Quality Assurance

System release for GxP production use shall not occur until the VSR has received all required approvals with no outstanding critical or major deviations.

---

### 3.6 Change Control

#### 3.6.1 Change Classification

Any proposed change to a validated GxP system shall be assessed prior to implementation to determine its potential impact on the validated state of the system. Changes shall be classified as follows:

| Classification | Examples | Validation Impact |
|---|---|---|
| **Emergency** | Security patch to address active vulnerability | Expedited CAB approval; retrospective validation assessment within 30 days |
| **Standard** | Pre-approved low-risk change (e.g., user account provisioning) | No validation assessment required; documented on standard change record |
| **Normal — Minor** | Configuration change with no URS impact (e.g., report formatting) | Configuration review; update configuration record; no re-testing required |
| **Normal — Major** | New functionality; change to a validated function; system upgrade | Formal impact assessment; partial or full re-execution of affected OQ/UAT tests |
| **Normal — Replacement** | Vendor-driven version upgrade; platform migration | Re-validation per this SOP; new IQ/OQ/UAT as appropriate |

#### 3.6.2 Change Control Process

All Normal changes to validated systems shall follow the process below:

1. **Change Request Initiation**: System Owner or IT raises a Change Request (Form GPS-F-VAL-005) describing the change, business justification, and proposed implementation date.
2. **Impact Assessment**: Validation Team completes a validation impact assessment, determining affected validation deliverables and test re-execution scope.
3. **QA Review**: Quality Assurance reviews the impact assessment; approves the change to proceed or requests further information.
4. **Change Advisory Board**: IT Department presents the change at the weekly CAB for technical approval and scheduling.
5. **Implementation**: Change is implemented in a non-production environment first where feasible.
6. **Testing**: Affected test cases are re-executed per the approved impact assessment.
7. **Documentation Update**: All affected validation documents (protocols, configuration records, traceability matrix) are updated.
8. **QA Close-Out**: Quality Assurance reviews testing evidence and formally closes the change record.

The Change Request number shall be referenced in all updated validation documents to maintain traceability.

#### 3.6.3 Emergency Changes

Emergency changes required to address an active security vulnerability or system failure shall be approved by the IT Quality Manager and System Owner prior to implementation (or immediately after if system failure prevents prior approval). A full retrospective validation impact assessment shall be completed within 30 calendar days of the emergency change. If the retrospective assessment identifies a material impact on the validated state, a partial re-validation shall be initiated within 60 calendar days.

---

### 3.7 Periodic Review

#### 3.7.1 Review Frequency

All validated GxP computerised systems shall be subject to a formal periodic review at intervals not exceeding 24 months from the date of the last review or validation completion, whichever is more recent. The Validation Team shall maintain a Periodic Review Schedule (GPS-REG-002) and ensure that reviews are initiated at least 90 days before the due date.

#### 3.7.2 Periodic Review Scope

The periodic review shall assess whether the system remains in a validated state and is operating in accordance with its intended GxP purpose. The review shall examine:

- Changes implemented since the last review: all change records shall be reviewed to confirm that each was appropriately assessed and that validation documentation was updated
- Deviation and incident history: all system-related deviations, incidents, and near-misses shall be reviewed for trends indicating systemic issues
- Audit trail review: a sample audit trail review shall be performed to confirm the audit trail is operating correctly and that no unauthorised access or data modification events are present
- User access review: current user list and role assignments shall be reviewed; access for leavers or role-changed users shall be confirmed as removed or updated
- SOP and training currency: all associated SOPs and user training curricula shall be confirmed as current and effective
- Vendor status: vendor certification (SOC 2, ISO 27001) shall be confirmed as current; any vendor security notifications or product advisories shall be reviewed
- Regulatory change review: any changes to applicable regulations (FDA, EMA) since the last review shall be assessed for impact on the validated system

#### 3.7.3 Periodic Review Outcome

The Periodic Review shall be documented on the Periodic Review Report Template (GPS-T-VAL-006). The outcome shall be one of:

- **System confirmed in validated state** — no action required; update Periodic Review Schedule
- **System requires minor remediation** — action items identified, assigned, and tracked to closure; next review at standard interval
- **System requires re-validation** — formal re-validation initiated per this SOP; system may remain in operation with QA-documented risk acceptance during re-validation unless the issues identified present an immediate GxP risk

The completed Periodic Review Report shall be approved by the System Owner and Quality Assurance.

---

## 4. Document Requirements

The following documents are required for each validation phase. All documents shall be stored in the Validation Master File (VMF) maintained by the IT Quality department.

### 4.1 Validation Initiation Phase

| Document | Template Reference | Owner | Approver(s) |
|---|---|---|---|
| GxP Impact Assessment | GPS-F-VAL-001 | System Owner | IT Quality, QA |
| Validation Master Plan (VMP) | GPS-T-VAL-001 | Validation Team | QA, System Owner |
| Vendor Assessment Report | GPS-F-VAL-002 | Validation Team | QA |
| User Requirements Specification (URS) | GPS-T-VAL-002 | System Owner | IT Quality, QA |
| Risk Assessment (FMEA) | GPS-T-VAL-003 | Validation Team | QA, System Owner |

### 4.2 Testing Phase

| Document | Template Reference | Owner | Approver(s) |
|---|---|---|---|
| IQ Protocol | GPS-T-VAL-004a | Validation Team / Vendor | IT Quality, QA |
| OQ Protocol | GPS-T-VAL-004b | Validation Team | IT Quality, QA |
| UAT Protocol | GPS-T-VAL-004c | Validation Team / System Owner | IT Quality, QA |
| Deviation Records | GPS-F-VAL-004 | Tester | Validation Team, QA |
| Test Traceability Matrix | GPS-T-VAL-007 | Validation Team | IT Quality, QA |

### 4.3 Release Phase

| Document | Template Reference | Owner | Approver(s) |
|---|---|---|---|
| Validation Summary Report (VSR) | GPS-T-VAL-005 | Validation Team | System Owner, QA |
| System Release Certificate | GPS-F-VAL-006 | IT Quality | Head of QA |
| User Training Records | Per SOP-HR-004 | Training Manager | System Owner |

### 4.4 Lifecycle Phase

| Document | Template Reference | Owner | Approver(s) |
|---|---|---|---|
| Change Request and Impact Assessment | GPS-F-VAL-005 | System Owner / IT | Validation Team, QA |
| Periodic Review Report | GPS-T-VAL-006 | Validation Team | System Owner, QA |
| System Retirement Report | GPS-F-VAL-007 | IT Quality | QA |

---

## 5. Regulatory References

| Reference | Description | Application |
|---|---|---|
| **FDA 21 CFR Part 11** | Electronic Records and Electronic Signatures — Scope and Application | Mandatory for all systems creating or managing electronic GxP records in the US market |
| **FDA 21 CFR Part 211** | Current Good Manufacturing Practice for Finished Pharmaceuticals | Governs computerised system use in manufacturing operations |
| **EU GMP Annex 11** | Computerised Systems | Mandatory for all GxP computerised systems in the EU market; covers lifecycle, validation, data integrity, and access control |
| **EU GMP Annex 15** | Qualification and Validation | Provides the validation lifecycle framework; referenced for IQ/OQ/PQ methodology |
| **EU GMP Chapter 4** | Documentation | Record retention and document management requirements |
| **GAMP5 (2nd Ed, 2022)** | Good Automated Manufacturing Practice Guide, ISPE | Industry guidance for risk-based validation approach; defines software categories |
| **ALCOA+ Principles** | Attributable, Legible, Contemporaneous, Original, Accurate + | Data integrity framework applied to all electronic records |
| **ICH Q10** | Pharmaceutical Quality System | Change management and continual improvement framework |
| **PIC/S PI 011-3** | Good Practices for Computerised Systems in Regulated GxP Environments | International harmonised guidance; applied where relevant |
| **FDA Guidance (2003)** | Guidance for Industry: Part 11, Electronic Records; Electronic Signatures — Scope and Application | FDA interpretation guidance; referenced for risk-based Part 11 implementation |

---

## 6. Revision History

| Version | Date | Author | Description of Change | Approved By |
|---|---|---|---|---|
| 1.0 | 12 June 2019 | A. Kumar, IT Quality | Initial release of CSV procedure. Covers GAMP5 Cat 3–5 systems. Basic IQ/OQ/UAT framework. | Dr. C. Novak, VP Quality |
| 2.0 | 05 September 2021 | A. Kumar, IT Quality | Major revision: added GAMP5 Category 2 guidance; expanded risk assessment section (FMEA method); added Vendor Assessment requirement; updated regulatory references to align with EU Annex 11 (2011 revision). | Dr. C. Novak, VP Quality |
| 2.1 | 10 March 2024 | R. Patel, IT Quality Manager | Minor revision: updated change control section to align with new CAB process (SOP-IT-007); corrected form reference GPS-F-VAL-004 (previously GPS-F-VAL-003); updated distribution list following department restructure. | S. O'Brien, Head of QA |
| 3.0 | 15 January 2026 | R. Patel, IT Quality Manager | Major revision: updated GAMP5 references to 2nd Edition (2022); added Cloud/SaaS system guidance; expanded Section 3.7 Periodic Review to include audit trail sampling and vendor certification review; added Emergency Change classification; added ALCOA+ references throughout; added UAT independence requirement; updated all template references to current versions. | Dr. M. Lindqvist, VP Quality & Regulatory |

---

*End of Document — SOP-IT-001 v3.0 — Effective 15 January 2026*
*Global Pharma Solutions Ltd — Confidential — Uncontrolled if Printed*
