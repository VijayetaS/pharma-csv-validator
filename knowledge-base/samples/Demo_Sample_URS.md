# User Requirements Specification (URS)
## PharmaDocs Document Management System v2.0

---

| Field | Details |
|---|---|
| **Document Number** | GPS-URS-DMS-001 |
| **System Name** | PharmaDocs Document Management System v2.0 |
| **Company** | Global Pharma Solutions Ltd |
| **Site** | Headquarters – Cambridge, UK / US Operations – Boston, MA |
| **Document Version** | 1.0 Draft |
| **Date** | July 2026 |
| **Classification** | GxP Critical |
| **Prepared By** | V. Singh, Validation Lead |
| **Reviewed By** | TBD |
| **Approved By** | TBD |
| **GAMP5 Category** | Category 4 – Configured Software |
| **Regulatory Scope** | FDA 21 CFR Part 11, EU Annex 11, ALCOA+ |

---

## 1. Introduction and Purpose

### 1.1 Document Purpose

This User Requirements Specification (URS) defines the functional and compliance requirements for the PharmaDocs Document Management System v2.0 (hereafter referred to as "the System") to be implemented at Global Pharma Solutions Ltd. This document serves as the primary input for Vendor Assessment, System Design Specification (SDS), and the Validation Master Plan (VMP).

### 1.2 Scope

The System shall provide a centralised, compliant electronic document management capability for all GxP-controlled documentation across Global Pharma Solutions Ltd's UK and US operations. The System replaces the current paper-based and legacy SharePoint document management processes.

### 1.3 Regulatory Context

Global Pharma Solutions Ltd operates under the following regulatory frameworks:

- **United States**: FDA 21 CFR Part 11 (Electronic Records and Signatures), FDA 21 CFR Part 211 (cGMP for Finished Pharmaceuticals)
- **European Union**: EU GMP Annex 11 (Computerised Systems), EU GMP Annex 15 (Qualification and Validation)
- **Global**: ICH Q10 (Pharmaceutical Quality System), GAMP5 Second Edition

All electronic records and signatures captured by the System must comply with FDA 21 CFR Part 11 and EU Annex 11.

---

## 2. System Description

### 2.1 System Overview

PharmaDocs v2.0 is a cloud-hosted, SaaS-based electronic document management system designed specifically for pharmaceutical and life sciences organisations. The System provides end-to-end management of GxP-controlled documents including Standard Operating Procedures (SOPs), Work Instructions (WIs), Batch Manufacturing Records (BMRs), Specifications, and Validation Documentation.

### 2.2 User Base

| User Category | Estimated Count | Access Type |
|---|---|---|
| Concurrent Users (peak) | 50 | Web browser |
| Total Named Users | 200 | Web browser + mobile |
| Administrative Users | 5 | Full system administration |
| Read-Only External Auditors | 10 | Restricted read access |

### 2.3 Technical Environment

- **Deployment Model**: Cloud-hosted SaaS (multi-tenant with logical data segregation)
- **Hosting Region**: EU (primary) and US (secondary) for data residency compliance
- **Access Method**: Web browser (Chrome, Edge, Safari) — no client installation required
- **Mobile Access**: iOS and Android responsive interface for review and approval
- **Authentication**: Integration with company Microsoft Azure Active Directory (Azure AD)

### 2.4 System Integrations

The System shall integrate with the following existing business systems:

| System | Vendor | Integration Type | Purpose |
|---|---|---|---|
| SAP ERP (S/4HANA) | SAP SE | API (REST) | Material master, batch record linkage |
| LabWorks LIMS | Labworks Inc. | API (REST) | Laboratory specification and method linking |
| Azure Active Directory | Microsoft | SAML 2.0 / OAuth 2.0 | Single Sign-On and user provisioning |
| ServiceNow ITSM | ServiceNow | Webhook | Change request and CAPA linkage |

### 2.5 Document Types in Scope

- Standard Operating Procedures (SOPs)
- Work Instructions (WIs)
- Batch Manufacturing Records (BMRs) and templates
- Product Specifications (raw material, in-process, finished product)
- Analytical Methods
- Validation and Qualification Documents (URS, FDS, IQ, OQ, PQ, VMP)
- Training Records and Curricula
- Regulatory Submissions support documents
- Quality Agreements and Supplier documentation

---

## 3. Functional Requirements

---

### REQ-001 — User Authentication

**Priority**: High

**Requirement Text**: The System shall authenticate all users prior to granting access to any system function or record. Authentication shall use a unique user ID and password combination as a minimum. The System shall enforce the following password policy:

- Minimum password length: 12 characters
- Complexity: at least one uppercase letter, one lowercase letter, one number, and one special character
- Password expiry: 90 days maximum
- Password history: last 12 passwords shall not be reused
- Account lockout: after 5 consecutive failed login attempts, the account shall be locked and require administrator or automated unlock via verified email

The System shall support Multi-Factor Authentication (MFA) via Azure Authenticator or equivalent TOTP application. MFA shall be mandatory for all users with document approval or electronic signature authority.

The System shall integrate with Global Pharma Solutions Ltd's Azure Active Directory for Single Sign-On (SSO) using SAML 2.0 or OAuth 2.0. Local accounts shall only be permitted for emergency break-glass scenarios with mandatory audit logging.

**Regulatory Basis**: FDA 21 CFR Part 11.200(a), EU Annex 11 clause 12

---

### REQ-002 — Role-Based Access Control

**Priority**: High

**Requirement Text**: The System shall implement role-based access control (RBAC) to restrict access to system functions and document content based on the user's assigned role. The following minimum roles shall be supported:

| Role | Permissions |
|---|---|
| Document Author | Create, edit draft documents, submit for review |
| Document Reviewer | Review and annotate documents, approve or reject |
| Document Approver | Final approval and electronic signature authority |
| Training Manager | Manage training curricula and assign training tasks |
| System Administrator | User management, system configuration, role assignment |
| Read-Only User | View and download approved documents only |
| Auditor | Read-only access to documents and audit trail reports |

Role assignments shall be managed by the System Administrator and shall require a separate approval step before activation. The System shall enforce separation of duties such that a document Author cannot be the sole Approver for the same document.

Users may hold multiple roles. Access shall be limited to documents relevant to the user's department or site unless explicitly granted cross-site access.

**Regulatory Basis**: FDA 21 CFR Part 11.10(d), EU Annex 11 clause 12.1

---

### REQ-003 — Audit Trail

**Priority**: High

**Requirement Text**: The System shall log changes made to documents and user records.

> ⚠️ **[INTENTIONAL GAP — for demo purposes]**: This requirement is deliberately vague. It does not specify: what events must be logged, the minimum data fields required per log entry (user ID, timestamp, action type, original value, new value), whether the audit trail must be computer-generated (not user-modifiable), the retention period for audit trail records, or how audit trail reports are accessed and protected. FDA 21 CFR Part 11.10(e) requires a detailed, time-stamped, computer-generated audit trail.

**Regulatory Basis**: FDA 21 CFR Part 11.10(e), EU Annex 11 clause 9

---

### REQ-004 — Document Versioning

**Priority**: High

**Requirement Text**: The System shall maintain a complete version history for every controlled document from initial creation through to obsolescence or archival. Each version shall be uniquely identified by a version number following the format Major.Minor (e.g., 1.0, 1.1, 2.0). The System shall:

- Prevent editing of approved or superseded document versions
- Retain all previous versions in a read-only state permanently
- Display the current approved version as the default when a document is retrieved
- Clearly label superseded and obsolete versions with status indicators
- Allow authorised users to compare differences between any two versions (diff view)
- Record the reason for version change in a mandatory change reason field upon each new version creation

A new major version (x.0) shall be created upon re-approval after substantive content change. A new minor version (x.1, x.2…) shall be used for administrative or formatting corrections that do not alter the technical content.

**Regulatory Basis**: EU Annex 11 clause 4.8, ICH Q10 section 4

---

### REQ-005 — Electronic Signatures

**Priority**: High

**Requirement Text**: The System shall support electronic signatures for document approval steps. Each electronic signature shall capture the signer's full name and the date and time of signing.

> ⚠️ **[INTENTIONAL GAP — for demo purposes]**: This requirement is missing the mandatory **meaning of the signature** field (e.g., "Approved", "Reviewed", "Authored"). FDA 21 CFR Part 11.50(a) explicitly requires that electronic signatures include: (1) the printed name of the signer, (2) the date and time of signing, and **3) the meaning associated with the signature**. This gap would result in a direct Part 11 non-compliance finding. Additionally, the requirement does not address re-authentication at the point of signing (Part 11.200(a)(1)) or the prohibition of signature delegation.

**Regulatory Basis**: FDA 21 CFR Part 11.50, FDA 21 CFR Part 11.200

---

### REQ-006 — Document Approval Workflow

**Priority**: High

**Requirement Text**: The System shall provide a configurable multi-step document approval workflow. The minimum workflow for a controlled SOP shall comprise:

1. **Authoring** – Document Author creates content and marks as ready for review
2. **Peer Review** – One or more designated Reviewers provide comments or approve progression
3. **Quality Review** – Quality Assurance Reviewer checks for compliance and formatting
4. **Final Approval** – Document Approver applies electronic signature for release
5. **Effective Date Setting** – System or Approver sets the effective date (immediate or scheduled)
6. **Training Assignment** – System automatically identifies and notifies affected training groups upon document approval

The System shall send automated email notifications to the next workflow participant upon each stage transition. Overdue workflow tasks shall escalate to the document owner and the relevant department manager after a configurable number of days (default: 5 business days).

Workflow stage rejection shall route the document back to the Author with mandatory comments explaining the reason for rejection.

**Regulatory Basis**: EU Annex 11 clause 10, FDA 21 CFR Part 211.68

---

### REQ-007 — Search and Retrieval

**Priority**: High

**Requirement Text**: The System shall provide full-text search and metadata-based filtering to enable rapid retrieval of controlled documents. Search capabilities shall include:

- Free-text search across document title, content body, document number, and keywords
- Metadata filters: document type, status, department, site, effective date range, author, version
- Advanced Boolean search operators (AND, OR, NOT)
- Search results shall be returned within 3 seconds for typical queries (up to 100,000 documents in the repository)
- Search results shall display document title, number, version, status, effective date, and owning department

The System shall provide a "Quick Links" feature allowing users to bookmark frequently accessed documents. The System shall also support QR code generation per approved document for direct retrieval via mobile devices on the production floor.

**Regulatory Basis**: EU Annex 11 clause 7.1, FDA 21 CFR Part 11.10(b)

---

### REQ-008 — Backup and Recovery

**Priority**: High

**Requirement Text**: The System shall perform automated backups of all system data and documents.

> ⚠️ **[INTENTIONAL GAP — for demo purposes]**: This requirement does not specify: the backup frequency (e.g., daily, hourly), the backup retention period (how long backups are kept before deletion), the Recovery Time Objective (RTO — how quickly the system must be restored), the Recovery Point Objective (RPO — maximum acceptable data loss window), or the requirement to test backup restoration on a periodic basis. EU Annex 11 clause 7.2 requires that backup data be regularly tested and that data backup be performed at defined intervals. Without these specifics, this requirement cannot be tested in OQ.

**Regulatory Basis**: EU Annex 11 clause 7.2, FDA 21 CFR Part 11.10(c)

---

### REQ-009 — System Availability

**Priority**: High

**Requirement Text**: The System shall be available 99.5% of the time measured monthly, excluding scheduled maintenance windows. Scheduled maintenance shall be performed outside of core business hours (08:00–18:00 local time, Monday–Friday) and shall be communicated to all users a minimum of 5 business days in advance via the in-system notification banner and email.

Unplanned system downtime exceeding 2 hours shall trigger an incident notification to the System Administrator and the Quality Director. The vendor shall provide an incident report within 5 business days of any unplanned outage exceeding 4 hours.

Performance under peak load (50 concurrent users) shall not degrade page load times beyond 4 seconds for standard document retrieval operations.

**Regulatory Basis**: EU Annex 11 clause 3 (risk management), FDA 21 CFR Part 11.10(c)

---

### REQ-010 — Data Retention

**Priority**: High

**Requirement Text**: The System shall retain all GxP records for the required regulatory period.

> ⚠️ **[INTENTIONAL GAP — for demo purposes]**: This requirement states no specific retention period. Retention requirements vary by record type and market: FDA 21 CFR Part 211.180(c) requires batch production records be retained for at least 1 year after the expiry date of the batch (minimum 3 years for products with 2-year shelf life). EU GMP Chapter 4 requires at least 1 year post-expiry. ALCOA+ principles require data retention to be defined, documented, and enforced. This requirement must specify retention periods per document category, the process for defensible deletion after the retention period, and legal hold procedures.

**Regulatory Basis**: FDA 21 CFR Part 211.180, EU GMP Chapter 4, ALCOA+ (Enduring)

---

### REQ-011 — Training Records

**Priority**: High

**Requirement Text**: The System shall maintain a complete and auditable training record for each user against assigned controlled documents. Upon approval and release of a new or revised document, the System shall:

- Automatically identify all users whose roles require training on the updated document
- Generate and assign training tasks with a configurable due date (default: 14 calendar days from effective date)
- Require each user to confirm reading and understanding via electronic signature within the System
- Record the training completion date, document version trained against, and the user's electronic signature
- Send automated reminders at 7 days and 2 days before the training due date
- Escalate overdue training to the user's line manager and the Training Manager after the due date

Training completion reports shall be available to System Administrators and Training Managers by department, site, and document type.

**Regulatory Basis**: FDA 21 CFR Part 211.68, EU GMP Chapter 2.9, GAMP5 Appendix M7

---

### REQ-012 — Change Control

**Priority**: Medium

**Requirement Text**: The System shall enforce a documented change control process for all modifications to approved controlled documents. Prior to initiating a document revision, the Author shall be required to raise a Change Request record within the System (or via linked ServiceNow ITSM) capturing:

- Reason for change (mandatory free text)
- Change classification: Minor (administrative), Major (technical content), or Critical (safety/regulatory impact)
- Affected document list
- Impact assessment on related documents, processes, and training

Major and Critical change classifications shall require Quality Assurance approval of the Change Request before the document can be unlocked for editing. The Change Request number shall be permanently linked to the resulting document version.

**Regulatory Basis**: EU Annex 11 clause 10, ICH Q10 section 3.2.3

---

### REQ-013 — Report Generation

**Priority**: Medium

**Requirement Text**: The System shall provide a library of standard GxP compliance reports accessible to authorised users. The following reports shall be available as a minimum:

| Report | Description |
|---|---|
| Document Status Report | All documents by status (Draft, In Review, Approved, Obsolete) |
| Overdue Training Report | Users with outstanding training tasks past due date |
| Audit Trail Report | All system events within a specified date range and user filter |
| Document Review Due Report | Documents approaching periodic review date |
| Electronic Signature Log | All e-signatures applied within a date range |
| User Access Report | Current user roles and access permissions |

All reports shall be exportable in PDF and CSV format. Reports containing electronic records shall include a cover page with report generation metadata (generated by, date/time, filter criteria applied) to support their use as GxP evidence.

**Regulatory Basis**: FDA 21 CFR Part 11.10(b), EU Annex 11 clause 8.2

---

### REQ-014 — Periodic Review

**Priority**: Medium

**Requirement Text**: The System shall support the periodic review process for controlled documents. Each document shall have a configurable review frequency assigned at document creation (default: 24 months). The System shall:

- Automatically trigger a review task to the document owner 60 days before the review due date
- Send escalation reminders at 30 days and 7 days before the due date
- Prevent a document from becoming overdue without a System Administrator override with mandatory justification comment
- Allow the reviewer to confirm the document remains current (no-change review) or initiate a revision
- Record the periodic review date, reviewer, and outcome in the document history regardless of whether content was changed

**Regulatory Basis**: EU GMP Chapter 4.20, FDA 21 CFR Part 211.100

---

### REQ-015 — Supplier Qualification Documentation

**Priority**: Low

**Requirement Text**: The System shall provide a dedicated document category for Supplier Qualification documentation, enabling storage and lifecycle management of Quality Agreements, Supplier Audits, and Approved Supplier Lists. Documents in this category shall follow the standard approval workflow (REQ-006) and shall be linked to the relevant supplier record in SAP via the SAP integration (see Section 2.4).

Expiry date tracking shall be available for time-limited documents such as Quality Agreements and supplier audit certificates, with automated notification to the Quality Director 90 days before expiry.

**Regulatory Basis**: EU GMP Chapter 7 (Outsourced Activities), FDA 21 CFR Part 211.84

---

## 4. Non-Functional Requirements

### 4.1 Performance

- The System shall support 50 concurrent users without performance degradation.
- Document upload (up to 50 MB per file) shall complete within 10 seconds under normal network conditions.
- Full-text search results shall be returned within 3 seconds.

### 4.2 Security

- All data in transit shall be encrypted using TLS 1.2 or higher.
- All data at rest shall be encrypted using AES-256.
- The System shall undergo annual third-party penetration testing; reports shall be provided to Global Pharma Solutions Ltd on request.
- The System shall maintain ISO 27001 certification throughout the contract term.

### 4.3 Usability

- The System shall provide an English-language interface as standard.
- All primary workflows (document creation, review, approval, training sign-off) shall be completable without System Administrator assistance after standard user training.

### 4.4 Scalability

- The System shall be capable of scaling to support up to 500 named users and 500,000 documents without architectural change.

---

## 5. Compliance and Validation Requirements

The vendor shall provide the following validation documentation package:

| Document | Required |
|---|---|
| Vendor Audit Report / SOC 2 Type II | Yes |
| Software Design Specification (SDS) | Yes |
| Factory Acceptance Test (FAT) Protocol and Report | Yes |
| Installation Qualification (IQ) Protocol Template | Yes |
| Operational Qualification (OQ) Protocol Template | Yes |
| Traceability Matrix (URS → Test Scripts) | Yes |
| Summary Validation Report Template | Yes |

Global Pharma Solutions Ltd reserves the right to audit the vendor's development and quality management processes prior to system procurement.

---

## 6. Assumptions and Constraints

- Global Pharma Solutions Ltd will provide a dedicated Project Manager and Validation Lead for the implementation project.
- The Azure AD tenant is already configured and operational.
- SAP S/4HANA and LabWorks LIMS API documentation will be provided to the vendor within 4 weeks of project kick-off.
- The System must be validated and operational within 9 months of contract execution.
- Training for end users will be delivered by the vendor's implementation team for the initial rollout.

---

## 7. Glossary

| Term | Definition |
|---|---|
| ALCOA+ | Attributable, Legible, Contemporaneous, Original, Accurate + Complete, Consistent, Enduring, Available |
| BMR | Batch Manufacturing Record |
| CAPA | Corrective and Preventive Action |
| CFR | Code of Federal Regulations |
| DMS | Document Management System |
| FDA | US Food and Drug Administration |
| GAMP5 | Good Automated Manufacturing Practice, 5th Edition |
| GxP | Good (Manufacturing / Laboratory / Clinical / Distribution) Practice |
| IQ | Installation Qualification |
| LIMS | Laboratory Information Management System |
| MFA | Multi-Factor Authentication |
| OQ | Operational Qualification |
| RBAC | Role-Based Access Control |
| SOP | Standard Operating Procedure |
| URS | User Requirements Specification |
| VMP | Validation Master Plan |

---

*End of Document — GPS-URS-DMS-001 v1.0 Draft — July 2026*
*Global Pharma Solutions Ltd — Confidential*
