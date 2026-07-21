---
Document: GAMP5 Reference Guide
Purpose: GAMP5 framework knowledge for CSV Validation AI Agent
Used By: ICA Context Studio Knowledge Base
Layer: Fixed Regulatory Layer
Version: 1.0
Source: Based on ISPE GAMP5 publicly known principles and industry interpretations
Cross Reference: FDA 21 CFR Part 11, EU Annex 11, ALCOA+
---

# GAMP5 — Good Automated Manufacturing Practice (5th Edition)
## Comprehensive Reference Guide for Pharmaceutical CSV Validation

---

## Section 1: What is GAMP5?

**What GAMP5 Is:**
GAMP5 (Good Automated Manufacturing Practice, 5th Edition) is a guidance document published by the International Society for Pharmaceutical Engineering (ISPE) that provides a practical framework for the validation of automated and computerised systems used in pharmaceutical manufacturing and related GxP activities. It defines a risk-based, lifecycle approach to Computer System Validation (CSV) that is widely accepted by regulators and the pharmaceutical industry worldwide.

**Who Published It:**
GAMP5 is published and maintained by the **International Society for Pharmaceutical Engineering (ISPE)** through its GAMP Community of Practice. The 5th edition was published in 2008, with GAMP5 Second Edition published in 2022. The framework represents industry consensus on best practices for computerised system validation.

**Why It Was Created:**
GAMP5 was created to provide pharmaceutical companies with a practical, risk-based alternative to the prescriptive and often disproportionate validation approaches that preceded it. Earlier approaches frequently applied the same intensive documentation and testing effort to every system regardless of its GxP risk level — leading to excessive cost without proportionate benefit to product quality or patient safety. GAMP5 introduced the concept of validation effort scaled to system risk and complexity.

**Who Uses It:**
- Pharmaceutical manufacturers validating GxP computerised systems
- Medical device manufacturers
- Biotechnology companies
- Contract research organisations (CROs) and contract manufacturing organisations (CMOs)
- Regulatory affairs professionals
- Quality assurance teams
- IT departments supporting GxP operations
- Regulatory inspectors familiar with GAMP5 as the industry standard framework

**How It Relates to FDA and EU Regulations:**
GAMP5 is not a regulation — it is an industry guidance document. However, it is closely aligned with and directly referenced in both FDA and EU regulatory guidance:
- **FDA:** The FDA's 2003 Guidance on 21 CFR Part 11 Scope and Application and FDA's General Principles of Software Validation (2002) are consistent with GAMP5's risk-based lifecycle approach. FDA inspectors are familiar with GAMP5 as the pharmaceutical industry standard for CSV.
- **EU Annex 11:** EU GMP Annex 11 (2011) explicitly encourages the use of risk management throughout the computerised system lifecycle — a core GAMP5 principle. The PIC/S Annex 11 guidance document directly references GAMP5.
- **Regulatory acceptance:** GAMP5-compliant validation packages are generally accepted by both FDA and EU/national competent authority inspectors as evidence of a structured, defensible validation approach.

**Why It Is Important for CSV Validation:**
GAMP5 provides the practical "how to" that regulations require but do not fully specify. Regulations tell you *what* must be achieved (validated systems, protected records, audit trails); GAMP5 tells you *how* to achieve it in a proportionate, risk-based, and documented manner. Without a structured framework like GAMP5, validation teams would have no consistent method for determining how much testing is enough, which documents are required, or how to classify and treat different types of systems.

**How It Differs from Regulation (Guidance vs Requirement):**
GAMP5 compliance is not legally mandated. A pharmaceutical company that does not follow GAMP5 but can demonstrate validated, compliant systems through another defensible approach would satisfy regulatory requirements. In practice, however, GAMP5 is so widely adopted that deviating from it requires strong justification. Regulators expect to see GAMP5-consistent approaches and may ask for explanation if significantly different methods are used.

**Current Edition and Key Changes from GAMP4:**
GAMP4 used a category system with 5 categories (1–5). GAMP5 retained the category numbering but eliminated Category 2 (Fixed-use software was absorbed into Category 1 or reassessed under new criteria) and renumbered the remaining categories. The most significant changes from GAMP4 to GAMP5 were:
- Introduction of a formal, documented risk-based approach as the foundation of all validation decisions
- Greater emphasis on leveraging supplier testing and validation documentation
- Explicit recognition of the integrated team (IT + Quality + Business) as the validation model
- Alignment with ICH Q9 (Quality Risk Management) and ICH Q10 (Pharmaceutical Quality System)
- Shift from "document everything the same way" to "document proportionately to risk"

---

## Section 2: GAMP5 Core Principles

---

### Principle 1: Life Cycle Approach

**Definition:**
Validation is not a one-time event that ends at system go-live — it is a continuous activity that spans the entire life of the system from initial concept through operation to eventual retirement. Every phase of the system's life has specific validation activities and documentation requirements.

**Practical Application:**
Validation teams create a Validation Plan at the start of the project that explicitly covers all lifecycle phases. Change control, periodic review, and incident management are recognised as ongoing validation activities — not post-validation maintenance tasks. When a system is retired, a retirement plan ensures data is archived and accessible before the system is decommissioned.

**Validation Implication:**
Validation documentation must address the entire lifecycle. The Validation Summary Report is not the end of validation — it is the end of the project phase. The operation phase begins at go-live and continues until retirement, with periodic reviews and change control maintaining the validated state.

**URS Impact:**
The URS must not only address what the system must do when it goes live, but must also address ongoing operational requirements: how changes will be controlled, how the system will be reviewed periodically, how it will be retired, and how data will be archived at end of life.

---

### Principle 2: Scalability and Flexibility

**Definition:**
The validation effort applied to a computerised system must be proportionate to the complexity and risk of that system. A simple, low-risk system requires less validation documentation and testing than a complex, high-risk system. There is no single prescribed set of documents or tests that applies to every system.

**Practical Application:**
Validation teams use the system category (Categories 1–5) and the GxP risk assessment to scale the validation approach. A Category 1 infrastructure component requires minimal formal validation documentation. A Category 5 bespoke application requires full lifecycle documentation including requirements, design specifications, code review, and comprehensive testing at every level.

**Validation Implication:**
The Validation Plan must explicitly state the rationale for the validation approach and documentation level chosen. Applying less than the maximum validation effort must be justified by the risk assessment — it is not an excuse to skip validation but a principled decision to apply effort where it adds value.

**URS Impact:**
The URS for a Category 3 configured system will typically be shorter and less detailed than a URS for a Category 5 custom application. The level of functional and technical detail required in the URS scales with the system category and the risk assessment outcome.

---

### Principle 3: Science and Risk Based Approach

**Definition:**
All validation decisions — which functions to test, how deeply to test them, which documents to produce, and how many test executions are required — must be based on a documented assessment of GxP risk rather than on habit, precedent, or blanket application of rules.

**Practical Application:**
A formal risk assessment is performed for every GxP system before validation activities begin. The risk assessment identifies which system functions are critical (i.e., directly affect product quality, patient safety, or data integrity) and which are not. Testing effort and documentation depth are then concentrated on the critical functions identified.

**Validation Implication:**
The risk assessment output directly determines test script scope. Functions identified as high-risk or critical receive more extensive testing (multiple test cases, boundary testing, failure mode testing). Functions identified as low-risk may require only basic functional verification. All risk decisions must be documented and approved.

**URS Impact:**
The URS must include a statement of GxP impact and must identify which requirements are critical (safety, quality, data integrity implications) versus non-critical (administrative, convenience functions). This distinction drives the validation strategy.

---

### Principle 4: Leveraging Supplier Work

**Definition:**
Pharmaceutical companies do not need to repeat testing that has already been competently performed by the system supplier. Where a supplier has performed development testing, factory testing, or provided validation documentation for their product, the regulated company can leverage that work — provided the supplier's quality system and testing have been appropriately assessed.

**Practical Application:**
Supplier assessment (audit or questionnaire) is performed to establish confidence in the supplier's development and testing practices. Supplier documentation (test reports, design specifications, validation packages) is reviewed and incorporated into the validation package by reference or summary. The regulated company then focuses their own testing on configuration-specific functions and GxP-critical features that the supplier's generic testing may not have covered.

**Validation Implication:**
The validation package for a Category 3 configured system will typically include a supplier assessment summary and reference to supplier testing, reducing the total volume of user-generated test scripts required. This does not mean testing is skipped — it means tested risk is transferred to the supplier for the elements they have demonstrated competency in testing.

**URS Impact:**
The URS must identify which requirements are met by standard product functionality (covered by supplier testing) and which require company-specific configuration. This distinction allows the validation team to target their own testing effort at the configuration-specific and company-specific requirements.

---

### Principle 5: Integrated Team Approach

**Definition:**
Effective computer system validation requires collaboration between three groups: the business/process owners (who define requirements and own the system), the IT organisation (who install, configure, and maintain the system), and the Quality/Validation team (who ensure compliance). No single group can validate a system in isolation.

**Practical Application:**
A project team is established at the start of the validation project with defined roles: System Owner (business), IT Lead, Validation Lead, and QA representative. Each role has specific responsibilities in the validation lifecycle. Approval authorities for validation documents are shared across the team rather than concentrated in one function.

**Validation Implication:**
Validation protocols must be executed and approved by the appropriate combination of roles. The process owner approves the URS and UAT. IT approves the IQ. The validation lead approves OQ protocols. QA reviews and approves all validation documents. A single-author, single-reviewer validation package is a risk indicator.

**URS Impact:**
The URS is owned and approved by the business process owner — not by IT or Quality in isolation. The process owner is accountable for ensuring the URS accurately reflects the operational requirements and regulatory obligations of the process the system will support.

---

### Principle 6: Documented Evidence

**Definition:**
All validation activities must be documented at the time they are performed. The documentation must be sufficient to demonstrate to a third party (regulator, auditor, quality reviewer) that the system has been validated and operates in a validated manner. Documentation that cannot be produced is equivalent to validation that was not performed.

**Practical Application:**
Every validation activity — risk assessments, protocol executions, deviations, approvals — generates a documented record. Documents are approved before execution and retained in a controlled system. No validation activity may be performed before its protocol is approved. Results are recorded at the time of execution, not reconstructed afterwards.

**Validation Implication:**
The Validation Summary Report must reference and summarise all documentation generated during the validation project. Every test protocol must include expected results defined before execution. Every deviation from expected results must be formally documented and resolved before the system is released for GxP use.

**URS Impact:**
The URS is itself a critical validation document and must meet documentation standards: authored by an identified owner, reviewed by identified reviewers, approved by the appropriate authority, version-controlled, and retained in the controlled document management system.

---

## Section 3: GAMP5 System Categories

The GAMP5 system category determines the validation approach, documentation level, and testing requirements for a computerised system. Every GxP computerised system must be assigned a category before the validation strategy is defined.

---

### Category 1: Infrastructure Software

**Definition:**
Software that provides the underlying platform and environment on which application software runs, but which itself does not directly process or store GxP data. Includes operating systems, database engines (as infrastructure, not the application), network software, middleware, and virtualisation platforms.

**Examples:**
- Microsoft Windows Server (operating system)
- Oracle Database (as infrastructure platform)
- VMware vSphere (virtualisation)
- Cisco network operating systems
- Active Directory (identity management infrastructure)
- Microsoft SQL Server (as database engine only)

**Validation Requirements:**
Infrastructure qualification rather than full validation. Focus on confirming correct installation, configuration, and qualification of the infrastructure components that will host GxP applications. Supplier testing and industry-standard qualification approaches are leveraged extensively.

**Required Documentation:**
- Infrastructure Qualification Plan
- Installation Qualification (IQ) protocol and report
- Configuration documentation (infrastructure baseline)
- Evidence of supplier qualifications (OS vendor, database vendor)

**Testing Requirements:**
Primarily IQ — confirming correct installation, version, patch level, and configuration. OQ is limited to infrastructure-level functional checks (e.g., database connectivity, network availability, backup function). No PQ or UAT required for infrastructure itself — PQ/UAT occurs at the application level.

**Risk Level:**
Indirect GxP risk. Infrastructure failures affect GxP applications but the infrastructure itself does not process GxP data. Risk management focuses on availability and integrity of the hosting environment.

**URS Implications:**
URS for Category 1 components typically takes the form of an Infrastructure Qualification Specification rather than a traditional URS. Requirements focus on availability, performance, security controls, and compatibility with the hosted GxP applications.

---

### Category 2: Non-Configured Software

**Definition:**
Standard, commercially available software used exactly as supplied by the vendor, with no configuration, customisation, or programming by the user. The software performs a fixed, defined function that does not vary between installations.

**Examples:**
- Standard office productivity software used in a fixed, non-GxP-critical supporting role
- PDF viewer used to view regulatory documents
- Commercially available operating system utilities used for non-GxP functions
- Note: In GAMP5, Category 2 has been largely absorbed into Category 1 (infrastructure) or Category 3 (if any user configuration is applied). True Category 2 systems are uncommon in modern pharmaceutical environments.

**Validation Requirements:**
Minimal validation required. Confirmation that the software is the version specified and that it performs its intended function. Testing focuses on confirming the software works as the vendor intends in the specific deployment environment.

**Required Documentation:**
- Documented rationale for Category 2 classification
- Basic installation record
- Evidence of intended function verification

**Testing Requirements:**
IQ to confirm correct installation and version. Basic functional check to confirm software operates as the vendor specifies. No OQ or PQ required beyond basic installation verification in most cases.

**Risk Level:**
Low to indirect GxP risk. Category 2 classification is only appropriate where the software has no configurable GxP-critical functions.

**URS Implications:**
A brief requirements document or functional specification confirming the intended use and confirming that no configuration is applied. If any configuration is identified, the system must be reclassified to Category 3.

---

### Category 3: Configured Software

**Definition:**
Standard commercial software (COTS — Commercial Off The Shelf) that is configured by the user to meet specific business and regulatory requirements. Configuration changes how the system behaves without creating new code. This is the **most common category** in pharmaceutical computerised system validation.

**Examples:**
- Laboratory Information Management Systems (LIMS) configured for specific sample types and workflows
- Electronic Document Management Systems (EDMS) configured for controlled documents
- Enterprise Resource Planning (ERP) systems configured for GxP modules
- Electronic Batch Record (EBR) systems
- Chromatography Data Systems (CDS) configured for specific methods
- Quality Management Systems (QMS) configured for pharmaceutical workflows

**Validation Requirements:**
Full validation lifecycle with documentation proportionate to risk. Supplier assessment required. Leverage of supplier testing for standard functionality. User testing focuses on configuration-specific requirements and GxP-critical functions identified in the risk assessment.

**Required Documentation:**
- Validation Plan
- URS
- Functional Requirements Specification (optional but recommended for complex systems)
- Configuration Specification
- Supplier Assessment evidence
- IQ Protocol and Report
- OQ Protocol and Report
- PQ / UAT Protocol and Report
- Traceability Matrix
- Validation Summary Report

**Testing Requirements:**
IQ — installation and configuration verification. OQ — testing of configured functions against specifications, including GxP-critical functions, access controls, audit trails, and data integrity controls. PQ/UAT — testing with realistic business scenarios by end users confirming the system meets operational requirements.

**Risk Level:**
Medium to high GxP risk depending on system function and data handled. Most pharmaceutical GxP computerised systems fall into this category.

**URS Implications:**
URS must explicitly document all configuration requirements. Standard out-of-the-box functionality must be distinguished from customer-specific configuration. GxP requirements (audit trails, access controls, data integrity) must be explicitly stated — they cannot be assumed from the vendor's marketing materials.

---

### Category 4: Configured Software with Custom Code

**Definition:**
Standard commercial software (COTS) that has been extended with custom code — such as custom reports, interfaces to other systems, macros, scripts, or workflow extensions — in addition to standard configuration. The custom code elements require development, testing, and documentation at a higher level than configuration alone.

**Examples:**
- LIMS with a custom interface to a laboratory instrument not natively supported
- ERP system with a custom-developed batch record report
- DMS with a custom workflow module developed by the supplier or a third party
- MES (Manufacturing Execution System) with custom production logic modules
- CDS with custom data export scripts feeding a regulatory submission database

**Validation Requirements:**
All Category 3 requirements plus additional validation activities for the custom code elements. Custom code requires design specification, code review (or equivalent assurance), unit testing, and integration testing in addition to the standard IQ/OQ/PQ approach.

**Required Documentation:**
All Category 3 documents plus:
- Design Specification for custom code elements
- Code review record or supplier development assurance evidence
- Unit test records for custom code
- Integration test records for interfaces
- Updated Configuration Specification covering custom elements

**Testing Requirements:**
All Category 3 testing plus specific testing of each custom code element: unit testing (typically supplier), integration testing (interface behaviour), and OQ/UAT testing of the custom functionality in the configured environment.

**Risk Level:**
High GxP risk. Custom code introduces risks not present in standard configured software: code defects, interface failures, and the possibility that custom code interacts with standard functions in unexpected ways.

**URS Implications:**
URS must clearly identify and separately document all requirements met by custom code (as distinct from standard configuration). Custom interface requirements must specify data mapping, transformation rules, error handling, and frequency. Custom report requirements must specify all fields, formats, and access controls.

---

### Category 5: Custom Software

**Definition:**
Bespoke software written specifically for the pharmaceutical company to meet requirements that cannot be satisfied by any available commercial product. Every aspect of the software — design, development, testing, and documentation — is the responsibility of the commissioning company and/or their development partner.

**Examples:**
- Bespoke process control software written for a unique manufacturing process
- Custom laboratory data acquisition and processing system
- Proprietary environmental monitoring system developed in-house
- Custom statistical analysis software for unique analytical methods
- Legacy in-house developed systems with no commercial equivalent

**Validation Requirements:**
Full software development lifecycle validation including all phases from requirements through design, development, testing (unit, integration, system), qualification (IQ/OQ/PQ), and operation. The regulated company bears full responsibility for all validation activities — no supplier validation work can be leveraged unless a qualified development partner performed it under a formal quality agreement.

**Required Documentation:**
All previous category documents plus:
- Software Development Plan
- Software Requirements Specification (detailed)
- Detailed Design Specification
- Code review records
- Unit test records
- Integration test records
- System test records
- All IQ/OQ/PQ/UAT protocols and reports
- Comprehensive Traceability Matrix
- Validation Summary Report

**Testing Requirements:**
Most extensive testing of all categories. Unit testing (each software module), integration testing (modules interacting), system testing (full system behaviour), IQ, OQ, PQ/UAT. All test levels must be documented with expected results and pass/fail criteria.

**Risk Level:**
Highest GxP risk. Custom software carries all the risks of Categories 3 and 4 plus the risk of design errors, undocumented behaviour, and lack of industry-wide testing that commercial products benefit from through their user base.

**URS Implications:**
URS must be comprehensive and detailed — it becomes the primary basis for design and development. Every functional and non-functional requirement must be explicitly documented. Ambiguous or incomplete URS requirements for Category 5 systems create high risk of development rework and validation failures.

---

### Category Determination Decision Tree

```
START: Is the system used in GxP activities?
│
├─ NO → Not in scope for GAMP5 validation
│
└─ YES → Does the system use software?
          │
          ├─ NO → Qualify as equipment (not GAMP5 scope)
          │
          └─ YES → Is it operating system / database engine / network software only?
                    │
                    ├─ YES → CATEGORY 1 (Infrastructure)
                    │
                    └─ NO → Is it standard commercial software used exactly as supplied?
                              │
                              ├─ YES (no config at all) → CATEGORY 2 (Non-configured)
                              │
                              └─ NO → Is it standard commercial software with configuration only?
                                        │
                                        ├─ YES (no custom code) → CATEGORY 3 (Configured)
                                        │
                                        └─ NO → Does it include custom code added to a COTS platform?
                                                  │
                                                  ├─ YES → CATEGORY 4 (Configured + Custom Code)
                                                  │
                                                  └─ NO → Is it bespoke / written from scratch?
                                                            │
                                                            └─ YES → CATEGORY 5 (Custom Software)
```

---

### Common Misclassification Errors

1. **Classifying a configured LIMS as Category 2** — Any system where the user has configured workflows, access roles, report formats, or data fields is at minimum Category 3. Configuration means the system's behaviour was shaped by user decisions.

2. **Classifying custom reports as still Category 3** — Once any custom code (SQL reports, custom scripts, macros, or add-ins) is added to a COTS platform, it must be Category 4 at minimum.

3. **Treating infrastructure components as out of scope** — Operating systems and database engines that host GxP applications must be qualified as Category 1. "Out of scope" is not a valid classification for infrastructure components running GxP systems.

4. **Classifying legacy in-house systems as Category 3** — Legacy systems written from scratch by the company or a development partner are Category 5 regardless of age. Legacy status does not change the category.

5. **Reclassifying down after a supplier acquisition** — When a previously custom system is acquired by a vendor and sold commercially, re-evaluate whether it can genuinely be reclassified. The validation approach must still address the system as it was developed and deployed.

---

### Impact of Wrong Classification

| Misclassification | Direction | Impact |
|-------------------|-----------|--------|
| Category 5 treated as Category 3 | Under-validated | Missing design specs, code review, and unit testing; system defects not detected; regulatory finding likely |
| Category 3 treated as Category 5 | Over-validated | Excessive cost and effort with no proportionate quality benefit; delays release; resources wasted on unnecessary documentation |
| Category 1 treated as out of scope | Under-qualified | Infrastructure not qualified; GxP applications running on unqualified platforms; audit finding if discovered |
| Category 4 treated as Category 3 | Under-validated | Custom code elements not formally tested; interface defects not detected; data integrity risk |

---

## Section 4: GAMP5 Validation Lifecycle

---

### Phase 1: Concept Phase

**Purpose:**
Establish whether a computerised system is needed, define the business case, assess GxP impact, and determine the initial system category and validation approach.

**Key Activities:**
- Define the business need and high-level requirements
- Assess GxP impact — does the system affect product quality, patient safety, or regulatory compliance?
- Assign initial GAMP5 system category
- Define the validation strategy at a high level
- Identify applicable regulations
- Obtain initial project approval

**Required Documents:**
- Business Case or Project Initiation Document
- GxP Impact Assessment
- Initial system category determination
- High-level Validation Strategy statement

**Entry Criteria:**
Business need identified; decision to evaluate a computerised solution made.

**Exit Criteria:**
GxP impact assessed and documented; system category assigned; decision to proceed to project phase approved by Quality and business owner.

**Regulatory Basis:**
FDA General Principles of Software Validation (2002) — system lifecycle concept; EU Annex 11 Section 1 — risk management throughout the lifecycle begins here.

---

### Phase 2: Project Phase — Specification

**Purpose:**
Translate the business need into documented requirements that will drive all subsequent design, configuration, and testing activities.

**Key Activities:**
- Develop and approve the Validation Plan
- Author the User Requirements Specification (URS)
- Author the Functional Requirements Specification (FRS) where appropriate
- Perform detailed risk assessment of system functions
- Define the traceability approach

**Required Documents:**
- Validation Plan (approved)
- User Requirements Specification (approved)
- Functional Requirements Specification (approved, for Category 4/5)
- Risk Assessment (approved)
- Supplier Assessment Plan

**Entry Criteria:**
Concept phase complete; GxP impact and category confirmed; project team assembled with defined roles.

**Exit Criteria:**
URS approved by process owner and QA; risk assessment approved; Validation Plan approved; supplier assessment initiated.

**Regulatory Basis:**
FDA §11.10(a) — system validation; EU Annex 11 Section 4 — validation evidence and traceability; EU Annex 11 Section 1 — risk assessment.

---

### Phase 3: Project Phase — Design

**Purpose:**
Define how the system will be configured, built, or developed to meet the approved requirements. Translate requirements into technical specifications that will guide configuration and development.

**Key Activities:**
- Author Configuration Specification or Design Specification
- Define system architecture (Category 4/5)
- Define integration specifications for interfaces
- Define data migration approach if applicable
- Review and approve supplier design documentation (Category 3/4)
- Continue supplier assessment activities

**Required Documents:**
- Configuration Specification (Category 3/4)
- Design Specification (Category 4/5)
- Interface Specification (where applicable)
- Data Migration Plan (where applicable)
- Supplier assessment evidence

**Entry Criteria:**
URS and risk assessment approved; supplier selected and under assessment.

**Exit Criteria:**
Design/Configuration Specification approved; Data Migration Plan approved (if applicable); supplier assessment complete or in progress with findings documented.

**Regulatory Basis:**
EU Annex 11 Section 3 — supplier assessment; EU Annex 11 Section 4 — validation documentation traceability.

---

### Phase 4: Project Phase — Build and Configure

**Purpose:**
Install the system in the target environment and configure or develop it to meet the approved specifications.

**Key Activities:**
- Install hardware and infrastructure (Category 1 qualification)
- Install application software to specified version
- Apply configuration per Configuration Specification
- Develop custom code (Category 4/5) under controlled development conditions
- Perform supplier Factory Acceptance Testing (FAT) if applicable
- Document all installation and configuration activities

**Required Documents:**
- Installation records
- Configuration records (as-built vs specification)
- FAT protocol and report (where applicable)
- Code review records (Category 4/5)
- Unit test records (Category 4/5)

**Entry Criteria:**
Configuration/Design Specification approved; development environment prepared; supplier contracts and QTA in place.

**Exit Criteria:**
System installed to specification; configuration verified against Configuration Specification; FAT complete (if performed); IQ entry criteria met.

**Regulatory Basis:**
EU Annex 11 Section 4 — validation must cover entire lifecycle; FDA §11.10(a) — installation as part of validation scope.

---

### Phase 5: Project Phase — Testing

**Purpose:**
Formally test the configured or developed system to provide documented evidence that it meets all requirements and is fit for its intended GxP use.

**Key Activities:**
- Execute IQ protocol — confirm correct installation
- Execute OQ protocol — confirm system functions as specified across all test cases
- Execute PQ/UAT protocol — confirm system performs in the operational environment
- Document all test results including deviations
- Perform Site Acceptance Testing (SAT) if FAT was performed
- Resolve all deviations and obtain QA approval

**Required Documents:**
- IQ Protocol (approved before execution) and IQ Report
- OQ Protocol (approved before execution) and OQ Report
- PQ/UAT Protocol (approved before execution) and PQ/UAT Report
- Deviation records
- Traceability Matrix (updated to link test results to requirements)

**Entry Criteria:**
Build and configure phase complete; IQ/OQ/UAT protocols approved; test environment confirmed; testers trained.

**Exit Criteria:**
All protocols executed; all deviations resolved or formally accepted with documented rationale; Traceability Matrix complete; QA approval of all test reports.

**Regulatory Basis:**
FDA §11.10(a) — validation testing; EU Annex 11 Section 4 — testing as validation evidence; EU Annex 11 Section 9 (Audit Trails) — audit trail must be tested during OQ.

---

### Phase 6: Project Phase — Reporting

**Purpose:**
Summarise all validation activities and formally declare that the system has been validated and is approved for GxP use.

**Key Activities:**
- Complete the Traceability Matrix confirming all requirements have been tested
- Author the Validation Summary Report
- Obtain all required approvals (process owner, IT, QA)
- Define the first periodic review date
- Transition operational procedures and system ownership to the business
- Archive all validation documentation

**Required Documents:**
- Validation Summary Report (approved by process owner, IT lead, and QA)
- Final Traceability Matrix
- Outstanding issues register (if any minor open items accepted)
- Operational procedures (SOPs) for system use, administration, and backup

**Entry Criteria:**
All test phases complete; all deviations resolved or formally accepted; Traceability Matrix complete.

**Exit Criteria:**
Validation Summary Report approved; system approved for GxP use; all validation documents archived in controlled system; operational procedures approved and in place; first periodic review date documented.

**Regulatory Basis:**
FDA §11.10(a) — validation documentation; EU Annex 11 Section 4 — validation summary; EU Annex 11 Section 11 — periodic review schedule established.

---

### Phase 7: Operation Phase

**Purpose:**
Maintain the system in a validated and compliant state throughout its operational life through change control, periodic review, incident management, and ongoing oversight.

**Key Activities:**
- Execute change control for all hardware, software, and configuration changes
- Perform periodic system reviews at the defined frequency
- Manage incidents and implement CAPAs
- Maintain and update user access in response to personnel changes
- Review audit trails as defined in the operational SOP
- Update validation documentation when significant changes occur

**Required Documents:**
- Change control records
- Periodic review reports
- Incident records and CAPA evidence
- Updated operational SOPs (as needed)
- Change impact assessments

**Entry Criteria:**
Validation Summary Report approved; system released for GxP use.

**Exit Criteria:**
Decision to retire the system; retirement criteria met.

**Regulatory Basis:**
EU Annex 11 Section 10 — change control; EU Annex 11 Section 11 — periodic evaluation; EU Annex 11 Section 13 — incident management; FDA lifecycle validation principles.

---

### Phase 8: Retirement Phase

**Purpose:**
Decommission the GxP computerised system in a controlled manner that ensures all GxP data is preserved, archived, and accessible for the full required retention period after the system is shut down.

**Key Activities:**
- Develop and approve a Retirement Plan
- Validate any data migration to an archive system or replacement system
- Confirm all GxP data is accessible in the archive before decommissioning
- Shut down the system and revoke all user access
- Archive all validation documentation alongside the GxP data
- Confirm ongoing data accessibility in the archive after retirement

**Required Documents:**
- Retirement Plan (approved)
- Data migration validation protocol and report
- Data archiving confirmation
- Retirement report (confirming all data preserved and accessible)

**Entry Criteria:**
Decision to retire system approved; replacement system or archive solution validated and ready; data migration or archiving plan approved.

**Exit Criteria:**
All GxP data confirmed accessible in archive; system decommissioned; all validation documentation archived; retirement report approved by QA.

**Regulatory Basis:**
EU Annex 11 Section 17 — archiving throughout retention period; FDA §11.10(c) — record protection throughout retention period; EU Annex 11 Section 4 — lifecycle approach includes retirement.

---

## Section 5: GAMP5 Risk Based Approach

---

### Risk Assessment in GAMP5

**GxP Impact Assessment:**
The first question for any computerised system is whether it is GxP relevant. A system has a GxP impact if it directly or indirectly affects: product quality, patient safety, data submitted to regulators, or the integrity of GxP records. The GxP impact assessment is documented, approved by QA, and drives the decision on whether validation is required and at what level.

A system is GxP relevant if it:
- Controls or monitors a GxP manufacturing or laboratory process
- Creates, modifies, maintains, or transmits GxP records
- Generates data used in regulatory submissions or batch release decisions
- Manages GxP documents or records

**Criticality Assessment:**
Within a GxP system, individual functions are classified as critical or non-critical based on their direct impact on product quality, patient safety, or data integrity. Critical functions receive intensive testing. Non-critical functions may require only basic functional verification. The criticality assessment is documented in the risk assessment and directly drives the test script content.

**Risk Factors:**
GAMP5 considers the following factors when assessing system risk:
- Direct impact on patient safety
- Direct impact on product quality attributes
- Data integrity implications (creation, modification, deletion of GxP records)
- Regulatory submission implications
- Complexity of the system and its configuration
- Maturity of the supplier's quality management system
- History of system incidents or failures

**Risk Based Testing:**
The risk assessment output is used to determine:
- Which functions require test scripts (all critical functions; selected non-critical)
- How many test cases per function (more test cases for higher-risk functions)
- Whether boundary and negative testing is required (required for critical functions)
- Whether performance testing is required (required for high-availability GxP systems)
- Which test phase covers each requirement (IQ, OQ, or UAT)

---

### Function Criticality Classification

| Function Type | GxP Impact | Risk Level | Testing Required |
|--------------|------------|------------|-----------------|
| Direct patient impact functions (e.g., dosing calculations, infusion control) | Direct patient safety | Critical | Extensive OQ testing with boundary, negative, and failure mode tests; PQ with realistic scenarios |
| Product quality functions (e.g., in-process control, specification checking, batch release) | Direct product quality | Critical | Comprehensive OQ testing; PQ with representative batch scenarios; all edge cases tested |
| Data integrity functions (e.g., audit trails, access controls, data storage) | GxP record integrity | Critical | Mandatory OQ testing for all data integrity controls; no exceptions or risk-based reduction |
| Regulatory submission functions (e.g., eCTD submission, regulatory data export) | Regulatory compliance | Critical | Full OQ testing; output verified against submission specification; UAT with regulatory team |
| Indirect GxP support functions (e.g., training record management, SOP distribution) | Indirect GxP support | Medium | OQ testing of core functions; UAT with process users; reduced negative testing scope |
| Administrative functions (e.g., user notifications, report scheduling, display preferences) | No direct GxP impact | Low | Basic OQ functional verification; UAT confirmation; no boundary or failure mode testing required |

---

### Validation Effort Proportionality

| Category | Risk Level | Validation Effort | Documentation Level |
|----------|------------|-------------------|---------------------|
| Category 1 — Infrastructure | Indirect (hosting environment) | Low — qualification focus | IQ documentation; baseline configuration record; supplier evidence |
| Category 2 — Non-configured | Low — fixed function | Minimal — installation verification | Installation record; basic functional check; rationale for Category 2 classification |
| Category 3 — Configured | Medium to High — configuration-dependent | Moderate — leverages supplier testing for standard functions | Full validation package: VP, URS, Config Spec, IQ/OQ/UAT, RTM, VSR |
| Category 4 — Configured + Custom Code | High — custom elements add risk | Substantial — full validation plus custom code testing | All Category 3 documents plus Design Spec, code review, unit and integration test records |
| Category 5 — Custom Software | Highest — all aspects custom | Extensive — full software development lifecycle | Full development lifecycle documentation: SRS, DDS, SDP, all test levels, full validation package |

---

## Section 6: GAMP5 Key Documents

---

### Document: Validation Plan

**Purpose:** Defines the overall strategy, scope, approach, responsibilities, and schedule for all validation activities for a specific system or project.

**When Created:** Project Phase — Specification. Must be approved before any validation activities begin.

**Who Creates It:** Validation Lead, with input from Process Owner, IT Lead, and QA.

**Key Contents:** System description and category; GxP impact statement; regulatory references; validation approach and rationale; list of validation documents to be produced; roles and responsibilities; test environment description; deviation management approach; change control reference; acceptance criteria; approval authorities.

**Review and Approval:** Reviewed by Process Owner and IT Lead; approved by QA and Validation Lead before execution begins.

**Regulatory Alignment:** FDA General Principles of Software Validation 2002; EU Annex 11 Section 4.

---

### Document: User Requirements Specification (URS)

**Purpose:** Defines what the system must do from the user and business perspective. Is the primary source document for all subsequent specifications and test scripts. Forms the basis of the traceability matrix.

**When Created:** Project Phase — Specification. Must be complete and approved before design or configuration activities begin.

**Who Creates It:** Process Owner (business) with support from Validation Lead. IT contributes technical constraints. QA reviews for regulatory completeness.

**Key Contents:** System description and intended use; functional requirements (what the system must do); regulatory requirements (GxP obligations); non-functional requirements (performance, security, availability); interface requirements; data requirements; audit trail requirements; access control requirements; exclusions and out-of-scope items.

**Review and Approval:** Reviewed by IT Lead, Validation Lead, and QA; approved by Process Owner and QA.

**Regulatory Alignment:** EU Annex 11 Section 4; FDA §11.10(a); all URS requirements must trace to test evidence in the Traceability Matrix.

---

### Document: Functional Requirements Specification (FRS)

**Purpose:** Translates the user requirements into more detailed functional descriptions of how the system will behave. Bridges the gap between the user-facing URS and the technical Design Specification.

**When Created:** Project Phase — Specification or Design. Primarily required for Category 4 and 5 systems.

**Who Creates It:** Validation Lead or Business Analyst, with input from IT and the supplier.

**Key Contents:** Detailed description of each system function; input/output specifications; interface behaviour; error handling requirements; workflow descriptions; screen and report specifications.

**Review and Approval:** Reviewed by Process Owner and IT; approved by Validation Lead and QA.

**Regulatory Alignment:** EU Annex 11 Section 4; supports traceability from URS to design to test.

---

### Document: Design Specification (DS)

**Purpose:** Describes how the system will be technically implemented to satisfy the functional requirements. For Category 4 and 5 systems, covers architecture, module design, database design, and interface design.

**When Created:** Project Phase — Design.

**Who Creates It:** IT Lead or supplier development team, reviewed by Validation Lead.

**Key Contents:** System architecture; module descriptions; database schema; interface specifications; security design; error handling design; configuration parameter descriptions.

**Review and Approval:** Reviewed by Validation Lead and Process Owner; approved by IT Lead and QA.

**Regulatory Alignment:** EU Annex 11 Section 4 — design specifications as part of validation lifecycle documentation.

---

### Document: Installation Qualification Protocol (IQP)

**Purpose:** Provides documented evidence that the system has been correctly installed in the target environment in accordance with the approved installation and configuration specifications.

**When Created:** Project Phase — Testing. Protocol approved before execution begins.

**Who Creates It:** IT Lead, reviewed by Validation Lead and QA.

**Key Contents:** Verification of software version and patch level; hardware specification verification; network and infrastructure checks; configuration baseline verification; security configuration checks; database installation verification; connection and interface verification.

**Review and Approval:** Protocol approved by IT Lead and QA before execution; report approved by IT Lead, Validation Lead, and QA after execution.

**Regulatory Alignment:** FDA §11.10(a); EU Annex 11 Section 4.

---

### Document: Operational Qualification Protocol (OQP)

**Purpose:** Provides documented evidence that the configured system operates as specified across its defined operating range, including GxP-critical functions, data integrity controls, and boundary conditions.

**When Created:** Project Phase — Testing. Protocol approved before execution.

**Who Creates It:** Validation Lead, with input from IT (for technical tests) and Process Owner (for functional tests).

**Key Contents:** Test cases for all GxP-critical functions; test cases for all requirements in the URS; access control and security tests; audit trail tests; data integrity tests; error handling tests; boundary condition tests; integration tests.

**Review and Approval:** Protocol approved by Validation Lead and QA before execution; report approved by Validation Lead and QA after execution, with Process Owner review for functional test results.

**Regulatory Alignment:** FDA §11.10(a)(d)(e); EU Annex 11 Sections 4, 9, 12.

---

### Document: Performance Qualification Protocol (PQP)

**Purpose:** Provides documented evidence that the system performs correctly under realistic operational conditions with actual or representative GxP data and scenarios, executed by end users in the intended environment.

**When Created:** Project Phase — Testing. Protocol approved before execution.

**Who Creates It:** Process Owner and Validation Lead jointly.

**Key Contents:** Representative business scenarios; real or realistic test data; end-to-end workflow tests; performance and load tests (if applicable); integration scenarios; disaster recovery test (if in scope).

**Review and Approval:** Protocol approved by Process Owner and QA before execution; report approved by Process Owner and QA after execution.

**Regulatory Alignment:** EU Annex 11 Section 4; FDA §11.10(a).

---

### Document: User Acceptance Testing Protocol (UATP)

**Purpose:** In many organisations UAT and PQ are combined or executed together. The UATP provides the formal test evidence from end users confirming that the system is fit for operational GxP use.

**When Created:** Project Phase — Testing.

**Who Creates It:** Process Owner, executed by end users, reviewed by Validation Lead and QA.

**Key Contents:** Business scenario-based test cases; user workflow tests; usability checks; regulatory approval workflow tests; report and printout verification; data review and approval scenarios.

**Review and Approval:** Approved by Process Owner and QA before execution; report approved by Process Owner and QA.

**Regulatory Alignment:** EU Annex 11 Section 4; aligned with business process validation expectations.

---

### Document: Traceability Matrix (RTM)

**Purpose:** Provides a comprehensive mapping showing that every requirement in the URS is covered by at least one test case, and that every test case traces back to at least one URS requirement. Demonstrates completeness of validation coverage.

**When Created:** Initiated during Specification phase; completed and finalised after all testing is complete.

**Who Creates It:** Validation Lead.

**Key Contents:** URS requirement reference; requirement description; test protocol reference; test case reference; test result (pass/fail); deviation reference (if applicable).

**Review and Approval:** Reviewed by QA; approved as part of the Validation Summary Report.

**Regulatory Alignment:** EU Annex 11 Section 4 — traceability throughout validation; FDA General Principles of Software Validation 2002.

---

### Document: Validation Summary Report (VSR)

**Purpose:** Summarises all validation activities performed, confirms that all requirements have been tested and all deviations resolved, and formally declares that the system is validated and approved for GxP use.

**When Created:** Project Phase — Reporting. Final document in the validation package.

**Who Creates It:** Validation Lead.

**Key Contents:** System description and category; summary of validation activities performed; list of all validation documents and their approval status; deviations summary and resolution status; outstanding items and risk acceptance; conclusion stating the system is validated; first periodic review date; approval signatures.

**Review and Approval:** Reviewed by IT Lead and Process Owner; approved by Process Owner, IT Lead, and QA.

**Regulatory Alignment:** FDA §11.10(a); EU Annex 11 Section 4; serves as the primary evidence of a validated state.

---

### Document: Configuration Specification

**Purpose:** Documents all configuration settings applied to a COTS system (Category 3/4) as part of the validation project. Establishes the configuration baseline that change control will maintain.

**When Created:** Project Phase — Design, finalised during Build and Configure.

**Who Creates It:** IT Lead or supplier, reviewed by Validation Lead.

**Key Contents:** All system configuration parameters and their configured values; rationale for configuration choices; access control configuration; audit trail configuration; interface configuration; backup configuration.

**Review and Approval:** Approved by IT Lead and QA; becomes the baseline against which all future changes are assessed.

**Regulatory Alignment:** EU Annex 11 Section 10 — configuration management.

---

### Document: Data Migration Plan

**Purpose:** Defines the approach, procedures, and acceptance criteria for migrating GxP data from a legacy system to a new system without loss, corruption, or alteration of original data.

**When Created:** Project Phase — Design.

**Who Creates It:** IT Lead and Validation Lead, with input from Process Owner.

**Key Contents:** Scope of data to be migrated; source and target system description; migration method and tools; data mapping and transformation rules; verification and reconciliation approach; acceptance criteria; rollback procedure; data integrity checks post-migration.

**Review and Approval:** Approved by Process Owner, IT Lead, and QA before migration execution.

**Regulatory Alignment:** EU Annex 11 Section 4 — data migration must be validated; ALCOA+ Original — original data must be preserved during migration.

---

## Section 7: GAMP5 Supplier Assessment

**Why Supplier Assessment Matters:**
The ability to leverage supplier validation work — a core GAMP5 principle — is directly dependent on having confidence in the supplier's quality management system. Without supplier assessment, the regulated company cannot know whether the supplier's development, testing, and documentation meet the standards required to support a pharmaceutical validation package. EU Annex 11 Section 3 requires formal agreements with suppliers. FDA GMP regulations require supplier controls. GAMP5 provides the practical framework for conducting and documenting supplier assessments.

**Supplier Assessment Activities:**
- **Supplier questionnaire:** For standard COTS products (Category 3), a detailed questionnaire covering the supplier's Software Development Lifecycle (SDLC), quality management system, testing practices, documentation standards, change notification procedures, and regulatory audit history.
- **Supplier audit:** For higher-risk Category 4 or 5 systems, or where questionnaire responses are unsatisfactory, an on-site or remote audit of the supplier's facilities and quality systems.
- **Supplier documentation review:** Review of the supplier's validation documentation package, test reports, design specifications, and certificate of conformance.
- **Reference checks:** Contact with other pharmaceutical customers of the supplier to assess their experience.

**Leveraging Supplier Documentation:**
Where the supplier has performed adequate development testing and can provide documentation evidence, the regulated company may:
- Accept supplier test reports as evidence for standard product functionality (not company-specific configuration)
- Reference supplier validation packages in the regulated company's validation package
- Reduce the scope of OQ testing for standard non-configured functions covered by supplier testing
- Accept supplier release notes and change documentation for software updates

The regulated company must document which elements of validation were leveraged from the supplier and must confirm that supplier testing is adequate for the intended regulatory purpose.

**Supplier Audit Considerations:**
Audits are typically required when:
- The system is Category 4 or 5 and the supplier's SDLC is critical to the validation approach
- The questionnaire reveals significant quality system gaps
- The supplier has a history of regulatory observations
- The system processes critical GxP data and the supplier is also the data processor (cloud/SaaS)
- No other pharmaceutical company has audited the supplier recently and shared findings

Questionnaires (without on-site audit) are typically sufficient for well-established, widely-used COTS products with a strong regulatory track record.

**URS Implications:**
The URS must identify which requirements are expected to be met by the standard product (to be covered by supplier testing leverage) and which are company-specific requirements arising from configuration. This distinction allows the validation team to plan which test scripts will leverage supplier evidence and which require independent user testing.

**FDA and EU Annex 11 Alignment:**
- **EU Annex 11 Section 3:** Explicit requirement for formal Quality Technical Agreements with all third-party suppliers; regulated company retains GxP responsibility; audit rights must be contractually established.
- **FDA:** Supplier controls addressed under 21 CFR Part 211 GMP regulations and FDA's Quality Systems guidance. FDA Part 11 does not address supplier management directly.
- **GAMP5 alignment:** GAMP5 supplier assessment directly supports EU Annex 11 Section 3 obligations and is consistent with FDA supplier management expectations.

---

## Section 8: GAMP5 Testing Strategy

---

### Testing Levels

| Test Type | Purpose | Category 3 | Category 4 | Category 5 | Document Required |
|-----------|---------|------------|------------|------------|-------------------|
| Factory Acceptance Testing (FAT) | Verify system meets requirements at supplier site before delivery; reduces on-site testing burden | Optional — recommended for complex configurations | Recommended — test custom code at supplier before delivery | Required — test complete custom system at developer site | FAT Protocol and FAT Report |
| Site Acceptance Testing (SAT) | Verify system performs correctly after delivery and installation at the user site; confirms FAT results hold in the real environment | Optional — performed when FAT was done | Recommended — confirm custom code works in real environment | Required — confirm complete system in production environment | SAT Protocol and SAT Report |
| Installation Qualification (IQ) | Confirm system is correctly installed; hardware, software version, configuration matches specification | Required | Required | Required | IQ Protocol and IQ Report |
| Operational Qualification (OQ) | Confirm system functions as specified; test all GxP-critical functions, security, and data integrity controls | Required — core test phase for Category 3 | Required — includes testing of custom code and interfaces | Required — most extensive test phase | OQ Protocol and OQ Report |
| Performance Qualification (PQ) | Confirm system performs in the intended operational environment under realistic conditions | Required | Required | Required | PQ Protocol and PQ Report |
| User Acceptance Testing (UAT) | End-user confirmation that the system meets operational business needs; often combined with PQ | Required | Required | Required | UAT Protocol and UAT Report |

---

### Test Script Requirements

**Factory Acceptance Testing (FAT)**
- *Objective:* Verify at the supplier site that the configured or developed system meets the URS and technical specifications before delivery.
- *Minimum test coverage:* All functions specified in the contract/specification; GxP-critical functions; all custom code elements (Category 4/5); interface connections (simulated).
- *Pass/fail criteria:* Each test step has a defined expected result; any deviation from expected result is a failure requiring resolution before FAT is closed.
- *Deviation handling:* FAT deviations documented; classified as blocking (must resolve before delivery) or non-blocking (resolve before IQ); tracked to closure.
- *Regulatory basis:* EU Annex 11 Section 4; GAMP5 — leveraging supplier testing; reduces IQ/OQ scope where FAT evidence is adequate.

**Site Acceptance Testing (SAT)**
- *Objective:* Confirm that FAT results are reproduced at the user site after delivery and installation; verify that delivery and installation have not introduced defects.
- *Minimum test coverage:* Subset of FAT test cases targeting functions most vulnerable to installation-related issues; all interfaces in the real environment.
- *Pass/fail criteria:* SAT results must match FAT results for equivalent test cases; any difference requires investigation.
- *Deviation handling:* SAT deviations investigated for root cause; installation-related deviations resolved before IQ.
- *Regulatory basis:* EU Annex 11 Section 4; GAMP5 — site-specific validation.

**Installation Qualification (IQ)**
- *Objective:* Provide documented evidence that the system is installed correctly and the installation matches the approved specification.
- *Minimum test coverage:* Software version verification; hardware specification check; configuration baseline verification; network connectivity; infrastructure qualification checks; security configuration.
- *Pass/fail criteria:* Every IQ check must exactly match the specification; no deviations acceptable without formal resolution.
- *Deviation handling:* IQ deviations must be resolved before OQ begins; OQ cannot proceed on an unqualified installation.
- *Regulatory basis:* FDA §11.10(a); EU Annex 11 Section 4.

**Operational Qualification (OQ)**
- *Objective:* Provide documented evidence that the system operates as specified across its full operating range including GxP-critical functions, boundary conditions, and defined failure modes.
- *Minimum test coverage:* All GxP-critical functions identified in the risk assessment; all access control and security functions; all audit trail functions; all data integrity controls; boundary conditions for critical inputs; negative testing for prohibited actions; all interfaces.
- *Pass/fail criteria:* Each test step has a documented expected result defined before execution; any result deviating from expected is a failure requiring formal deviation.
- *Deviation handling:* OQ deviations classified as critical (blocks PQ/UAT until resolved) or minor (acceptable with risk-based justification before PQ); all deviations documented and approved.
- *Regulatory basis:* FDA §11.10(a)(d)(e); EU Annex 11 Sections 4, 9, 12.

**Performance Qualification (PQ)**
- *Objective:* Provide documented evidence that the system performs correctly in the intended operational environment under realistic GxP conditions.
- *Minimum test coverage:* Representative end-to-end business workflows; realistic GxP data volumes; all integrated systems in operational configuration; disaster recovery verification (if in scope).
- *Pass/fail criteria:* Business scenarios produce expected outcomes with realistic data; system performs within defined performance parameters.
- *Deviation handling:* PQ deviations evaluated for GxP impact; any deviation affecting patient safety or product quality must be resolved before system release.
- *Regulatory basis:* EU Annex 11 Section 4; FDA §11.10(a).

**User Acceptance Testing (UAT)**
- *Objective:* Obtain documented confirmation from the business process owners and end users that the system meets their operational requirements and is acceptable for GxP use.
- *Minimum test coverage:* All key business workflows; all GxP approval and signature workflows; all reports and printed outputs; all user-facing error messages and guidance; system performance from user perspective.
- *Pass/fail criteria:* Business users confirm each scenario produces an operationally correct result; any scenario producing an operationally unacceptable result is a failure.
- *Deviation handling:* UAT deviations may be functional (system defect — must be resolved) or usability (system works but is hard to use — evaluated for risk and addressed before release).
- *Regulatory basis:* EU Annex 11 Section 4; FDA §11.10(a); UAT is the process owner's formal acceptance of the validated system.

---

## Section 9: GAMP5 and URS Requirements

---

### URS Requirements by System Category

| Category | URS Minimum Content | Additional Requirements |
|----------|--------------------|-----------------------|
| Category 1 — Infrastructure | Infrastructure specification: hardware spec, OS version, network requirements, performance requirements, availability requirements, security requirements | Hosting requirements for GxP applications; backup and recovery requirements; physical and logical security requirements |
| Category 2 — Non-configured | Brief description of intended use; confirmation that no configuration is applied; version specification; functional purpose | Rationale for Category 2 classification; statement that system is used exactly as supplied |
| Category 3 — Configured | Full URS: system description, functional requirements, regulatory requirements (GxP), configuration requirements, access control requirements, audit trail requirements, data integrity requirements, interface requirements, performance requirements, backup requirements | Supplier requirements; training requirements; operational procedure requirements; periodic review requirements; retirement and archiving requirements |
| Category 4 — Configured + Custom Code | All Category 3 requirements plus: explicit custom code requirements for each custom element; interface specification for each custom interface; performance requirements for custom functions; error handling requirements for custom code | Custom code development standards; code review requirements; unit testing requirements for custom code; interface testing requirements |
| Category 5 — Custom Software | All Category 4 requirements plus: detailed functional requirements for all system functions; technical architecture requirements; development standards and quality requirements; non-functional requirements (performance, scalability, maintainability); database design requirements | Software development lifecycle requirements; code quality standards; security design requirements; long-term maintainability requirements |

---

### URS Quality Criteria Under GAMP5

A GAMP5-compliant URS must meet the following quality criteria before it is used as the basis for validation activities:

- [ ] **Completeness:** All user requirements are captured; there are no known gaps; all GxP requirements are explicitly stated
- [ ] **Clarity:** Each requirement is stated in clear, unambiguous language; a requirement can only be interpreted one way
- [ ] **Testability:** Every requirement can be verified by a specific test; requirements are not so vague that a test cannot be designed
- [ ] **Uniqueness:** Each requirement appears once; no duplication that could create inconsistency if one instance is updated without updating the other
- [ ] **Necessity:** Every stated requirement is genuinely required; there are no "nice to have" items mixed with genuine requirements
- [ ] **Consistency:** Requirements do not contradict each other; regulatory requirements are consistent with applicable regulations
- [ ] **Risk consideration:** Critical requirements are identified and distinguished from non-critical; risk level is stated for GxP-critical requirements
- [ ] **Regulatory alignment:** All applicable regulatory obligations (FDA Part 11, EU Annex 11, ALCOA+) are explicitly stated as requirements, not assumed
- [ ] **Ownership:** The URS has a named author and a named approver (the process owner); it is version-controlled and stored in the document management system
- [ ] **Traceability readiness:** Each requirement has a unique identifier that can be referenced in the Traceability Matrix

---

### Common URS Deficiencies Under GAMP5

1. **Vague functional requirements** (e.g., "system must be user friendly") — Impact: Cannot be tested; no objective pass/fail criterion can be defined; validation team cannot determine what to test.

2. **Missing audit trail specification** — Impact: Audit trail may be implemented with incorrect scope (wrong fields, wrong trigger events); OQ tests will not know what to verify; EU Annex 11 Section 9 obligation not addressed.

3. **No access control requirements** — Impact: Roles and permissions are implemented based on IT assumptions rather than business and regulatory requirements; access control OQ tests cannot be defined; shared accounts may not be explicitly prohibited.

4. **Assumed rather than stated regulatory requirements** — Impact: Regulatory obligations (e.g., "system must have an audit trail per 21 CFR Part 11") must be stated explicitly in the URS; assumptions that "everyone knows" create gaps when the system is configured or when staff change.

5. **Requirements written as design solutions** (e.g., "system must use Oracle database") — Impact: Constrains supplier selection unnecessarily; conflates what the system must do (requirement) with how it will do it (design); creates traceability confusion.

6. **Missing data integrity requirements** — Impact: Data accuracy, completeness, original data preservation, and electronic record reliability are not specified; the system may be configured without these controls; ALCOA+ compliance not achievable.

7. **Undefined interface requirements** — Impact: Interfaces with other systems are implemented based on informal discussion; integration test coverage cannot be defined; data exchange accuracy cannot be verified.

8. **No retention period specified** — Impact: System may not be configured to enforce data retention; records deleted before regulatory obligation is met; EU Annex 11 Section 17 and ALCOA+ Enduring not satisfied.

9. **Missing non-functional requirements** (e.g., performance, availability, recovery time) — Impact: System may be technically functional but operationally unusable; performance failures discovered after go-live with no contractual basis for resolution.

10. **Scope creep — requirements added after URS approval without change control** — Impact: Traceability Matrix becomes invalid; test scripts may not cover all requirements; validation package is incomplete; regulatory risk if unapproved additions are identified during inspection.

11. **No separation between critical and non-critical requirements** — Impact: All requirements treated equally; risk-based testing approach cannot be applied; excessive testing of non-critical functions; insufficient testing of critical functions.

12. **Business requirements only — no regulatory requirements** — Impact: GxP obligations not addressed in the URS; system configured for business needs only; data integrity controls and audit trail requirements implemented (or not) based on IT defaults rather than regulatory requirements.

---

## Section 10: GAMP5 Cross Reference to Other Regulations

| GAMP5 Concept | FDA 21 CFR Part 11 | EU Annex 11 | ALCOA+ |
|--------------|-------------------|-------------|--------|
| System categorisation | Not explicitly defined; implied by §11.10(a) validation requirement; FDA recognises risk-based approach in 2003 Guidance | Not explicitly defined in Annex 11; GAMP5 categories are industry-accepted implementation of Annex 11 Section 1 risk-based approach | Categorisation drives the level of control needed to ensure Accurate, Complete, and Enduring data for each system type |
| Risk based validation | FDA 2003 Guidance on Part 11 Scope and Application explicitly endorses risk-based approach; §11.10(a) validation requirement | Section 1 — risk management throughout lifecycle explicitly required by Annex 11 | Risk level determines which ALCOA+ principles are most at risk for a given system and how extensively they must be tested |
| Lifecycle approach | FDA General Principles of Software Validation 2002 — full lifecycle from concept to retirement; §11.10(a) | Section 4 — validation must cover entire system lifecycle including retirement | ALCOA+ Enduring and Available principles require lifecycle management; data must be maintained throughout the lifecycle |
| Supplier assessment | Not explicit in Part 11; 21 CFR Part 211 supplier controls; FDA guidance endorses leveraging qualified supplier work | Section 3 — explicit requirement for formal QTA with all third-party suppliers; audit rights mandatory | Attributable — supplier controls ensure that supplier-generated data and configurations can be traced to qualified sources |
| Validation documentation | §11.10(a) — documented validation evidence required; FDA guidance specifies documentation expectations | Section 4 — validation evidence with traceability required; documentation must span entire lifecycle | Complete and Consistent — validation documentation must be complete with no gaps and consistently applied across all validation phases |
| Testing strategy | §11.10(a) — testing as part of validation; FDA guidance on IQ/OQ/PQ approach | Section 4 — testing as validation evidence; Sections 9, 12 specify what audit trail and security tests must cover | Accurate and Complete — testing verifies that system enforces data accuracy and captures complete records |
| Change control | §11.10(k) — operational and design checks; change control addressed in 21 CFR Part 211 GMP regulations | Section 10 — explicit requirement for controlled change management with GxP impact assessment | Consistent — change control ensures the system remains in a consistent, known, validated state after modifications |
| Periodic review | Not explicitly required in Part 11; implied by lifecycle validation approach and FDA GMP regulations | Section 11 — explicit mandatory requirement for documented periodic evaluation | Consistent — periodic review confirms system continues to apply processes consistently and that data integrity controls remain effective |
| Retirement | §11.10(c) — records must be retrievable throughout retention period regardless of system state | Section 17 — archiving requirements extend beyond system life; data must remain accessible after retirement | Enduring and Available — data must outlast the system; retirement must not create any gap in data availability or integrity |

---

## Section 11: GAMP5 URS Review Checklist

---

### Pre-Review Setup
- [ ] System category determined and documented
- [ ] GxP impact assessed and approved by QA
- [ ] Risk level established (high/medium/low)
- [ ] Applicable regulations identified (FDA Part 11, EU Annex 11, both, or other)
- [ ] URS version confirmed as the current approved version

### URS Content Checklist

#### For All Categories
- [ ] System description is complete and unambiguous
- [ ] Intended use is documented clearly
- [ ] User requirements are clearly stated in testable terms
- [ ] GxP requirements are explicitly identified (not assumed)
- [ ] Applicable regulatory references are included (FDA Part 11 sections, EU Annex 11 sections)
- [ ] Critical requirements are distinguished from non-critical requirements
- [ ] All requirements have unique identifiers suitable for Traceability Matrix use
- [ ] URS has a named author, reviewer(s), and approving process owner
- [ ] URS is version-controlled and stored in the controlled document management system

#### For Category 3 Systems
- [ ] Configuration requirements are explicitly specified (not "system will be configured appropriately")
- [ ] Standard product functionality requirements are distinguishable from configuration requirements
- [ ] Customisation scope is defined — and explicitly confirmed as none (if Category 3 not Category 4)
- [ ] Interface requirements are documented for all system integrations
- [ ] Audit trail requirements specify which fields and events are in scope
- [ ] Access control requirements specify all user roles and their permitted access

#### For Category 4 Systems
- [ ] All Category 3 requirements met
- [ ] Custom code requirements specified for each custom element (what the code must do, not how it will do it)
- [ ] Interface specifications included for each custom interface (data fields, direction, frequency, error handling)
- [ ] Performance requirements defined for custom functions
- [ ] Error handling requirements defined for all custom code failure modes

#### For Category 5 Systems
- [ ] All Category 3 and 4 requirements met
- [ ] Detailed functional requirements documented for every system function
- [ ] Technical architecture requirements specified (if company has architectural standards to enforce)
- [ ] Development standards referenced (coding standards, code review requirements)
- [ ] Maintainability requirements included (source code ownership, documentation standards)

### Risk and Compliance
- [ ] Critical functions identified and listed
- [ ] Data integrity requirements explicit (accuracy, completeness, original data preservation)
- [ ] Audit trail requirements specified (scope, elements, protection, review)
- [ ] Access control requirements defined (individual accounts, roles, lockout, review)
- [ ] Backup and recovery requirements included (frequency, retention, RTO, RPO)
- [ ] Data retention requirements specified for each GxP data category
- [ ] Change control requirements referenced
- [ ] Training requirements included
- [ ] Periodic review requirements included (for EU Annex 11 compliance)
- [ ] Archiving and retirement requirements addressed

---

## Section 12: Common GAMP5 Misconceptions

---

### Misconception 1: GAMP5 is a Regulation

**Reality:** GAMP5 is an industry guidance document published by ISPE. It is not a regulation, not legally binding, and not enforced directly by any regulatory authority. Compliance with GAMP5 does not automatically mean compliance with FDA 21 CFR Part 11 or EU Annex 11 — those are regulations that must be independently satisfied.

**Impact of Misconception:** Companies may satisfy GAMP5 requirements while failing to address specific regulatory obligations (e.g., EU Annex 11's explicit periodic review requirement, or FDA Part 11's specific electronic signature component requirements). Alternatively, companies may treat GAMP5 non-compliance as a regulatory violation, creating unnecessary anxiety about deviations from the GAMP5 framework that are fully acceptable if the underlying regulatory requirements are still met.

**Correct Approach:** Use GAMP5 as the practical framework for achieving regulatory compliance. Always map GAMP5 activities back to the specific regulatory requirements they satisfy. Document which regulations apply to your system and how GAMP5 activities address those regulatory obligations.

---

### Misconception 2: All Systems Need the Same Validation Effort

**Reality:** The entire purpose of GAMP5 is to enable proportionate validation. A Category 1 infrastructure component requires minimal qualification documentation. A Category 5 bespoke application requires full lifecycle documentation. Applying the same intensive effort to every system regardless of risk wastes resources and does not improve compliance.

**Impact of Misconception:** Validation teams spend disproportionate effort on low-risk systems, creating enormous documentation burdens without corresponding quality benefit. This leads to validation fatigue, shortcuts on genuinely high-risk systems, and difficulty sustaining the validation programme over time.

**Correct Approach:** Perform a documented risk assessment for every system. Use the system category and risk level to determine the appropriate validation effort. Document the rationale for the validation approach chosen — justify why you applied more or less effort than a different system received.

---

### Misconception 3: Category 1 Systems Need No Validation

**Reality:** Category 1 infrastructure components do not require application-level validation but they do require installation qualification and infrastructure qualification. Operating systems, database engines, and network components that host GxP applications must be qualified to confirm they are correctly installed, configured, and fit for the purpose of hosting GxP systems.

**Impact of Misconception:** GxP applications running on unqualified infrastructure; security configurations not verified; backup and recovery not tested; regulatory finding if infrastructure qualification cannot be evidenced during inspection.

**Correct Approach:** Perform Infrastructure Qualification (IQ) for all Category 1 components hosting GxP applications. Document the qualification activities, approved versions, configuration settings, and qualification approval. Treat Category 1 qualification as the foundation on which all higher-category application validation rests.

---

### Misconception 4: Vendor Validation Replaces User Validation

**Reality:** Supplier/vendor validation work can be leveraged to reduce the user's own testing scope — but it cannot replace user validation entirely. The regulated company is always responsible for validating that the system meets their specific requirements in their specific environment. Vendor validation demonstrates that the standard product works as intended by the vendor — it does not demonstrate that the company's configuration meets their regulatory and business requirements.

**Impact of Misconception:** Companies accept vendor validation packages as complete validation, perform no user testing, and go live with unvalidated configurations. During inspections, regulators find no evidence of user-specific testing — the vendor validation covers the standard product, not the company's configuration.

**Correct Approach:** Assess the vendor's validation documentation through a formal supplier assessment. Identify which elements of the vendor's testing can be leveraged (standard product functions). Perform user testing covering: configuration-specific requirements, company-specific GxP requirements, integration with other company systems, and end-to-end business scenarios.

---

### Misconception 5: IQ OQ PQ is Always Mandatory

**Reality:** IQ, OQ, and PQ are useful frameworks but GAMP5 does not mandate that every system must have separately labelled IQ, OQ, and PQ protocols. The actual requirement is that validation testing provides documented evidence that the system is correctly installed, operates as specified, and performs in the intended environment. For simple Category 3 systems, a combined IQ/OQ protocol may be appropriate. For Category 1 infrastructure, a simple qualification checklist may suffice.

**Impact of Misconception:** Teams produce separate IQ, OQ, and PQ protocols for systems where a combined approach would be simpler and equally rigorous, creating unnecessary documentation overhead. Alternatively, teams create the three document types but populate them with insufficient content, producing compliant-looking but inadequately tested systems.

**Correct Approach:** Use the risk assessment and system category to determine the appropriate testing approach. For complex Category 4/5 systems, separate IQ, OQ, and PQ phases are appropriate and necessary. For simpler Category 3 systems with well-established supplier testing, a combined approach proportionate to the risk may be equally valid — provided the rationale is documented.

---

### Misconception 6: GAMP5 Only Applies to Manufacturing

**Reality:** GAMP5 applies to all GxP computerised systems across the entire pharmaceutical organisation — not only manufacturing. Laboratory systems (LIMS, CDS), quality systems (QMS, DMS), clinical trial systems, regulatory affairs systems, and supply chain systems with GxP functions are all in scope for GAMP5.

**Impact of Misconception:** Laboratory systems validated under different or less rigorous frameworks; quality management systems deployed without formal validation; regulatory submission databases without proper data integrity controls. Inspectors find unvalidated GxP systems in non-manufacturing functions.

**Correct Approach:** Apply GAMP5 to all GxP computerised systems regardless of the business function they support. The GxP impact assessment determines whether a system is in scope — the answer depends on whether the system affects product quality, patient safety, or regulatory records, not on which department operates it.

---

### Misconception 7: Legacy Systems Do Not Need Validation

**Reality:** A legacy system — one that was deployed without proper validation documentation or before current validation standards were established — is not exempt from validation requirements. Legacy systems must be retrospectively validated (sometimes called "retrospective qualification") to confirm they are fit for continued GxP use, or must be retired and replaced with properly validated systems.

**Impact of Misconception:** Legacy systems continue to be used for GxP activities without any validation evidence; data generated by legacy systems is used for batch release, regulatory submissions, or patient safety decisions without evidence of system reliability; inspectors find critical systems with no validation documentation.

**Correct Approach:** Identify all GxP computerised systems including legacy systems. Assess the validation status of each legacy system. For systems with inadequate validation documentation, perform a retroactive risk assessment and determine whether a retrospective validation, system upgrade with new validation, or system replacement is the appropriate remediation. Document and execute the remediation plan with QA approval.

---

*Document Version 1.0 | GAMP5 Reference Guide | Based on ISPE GAMP5 publicly known principles and industry interpretations*
*Cross-reference: FDA 21 CFR Part 11 | EU GMP Annex 11 | ALCOA+ Principles | ICH Q9 | ICH Q10*
*For use in ICA Context Studio Regulatory Knowledge Base*
