---
Document: Sample URS — Anonymized
Purpose: Demonstration document for CSV Validation AI Agent testing and knowledge base grounding
System: Document Control System
Company: [COMPANY NAME]
Version: 1.0
Status: Anonymized Sample
Note: All identifying information removed. Regulatory requirements preserved.
---

# User Requirements Specification (URS)
## System: Document Control System
**Document ID:** URS-000-XXX
**Version:** 1.0
**Status:** Approved (Anonymized Sample)

---

## Document Approvals

| Reason For Signature | Name | Position | Signature | Date |
|---------------------|------|----------|-----------|------|
| Prepared by | [AUTHOR] | Project Manager | | |
| Checked for accuracy and completeness by | | Quality Management Representative | | |
| Checked for accuracy and completeness by | | Quality Management Representative | | |
| Approved by | [APPROVER] | Director, Quality Management | | |

---

## Version History

| Version Number | Reason | Author | Version Date |
|---------------|--------|--------|-------------|
| 1.0 | Initial Version | [AUTHOR] | [DATE] |
| | | | |
| | | | |

---

## Table of Contents

1. [Introduction](#1-introduction)
   - 1.1 Purpose of This Document
   - 1.2 Scope
2. [Overview](#2-overview)
   - 2.1 Background
3. [Functional Requirements](#3-functional-requirements)
   - 3.1 Shared Requirements for Electronic Data Systems
     - 3.1.1 General Use of System
     - 3.1.2 System Access
     - 3.1.3 Audit Trails / Event Logs
     - 3.1.4 Electronic Records
     - 3.1.5 Electronic Signatures
   - 3.2 Requirements for Document Control
     - 3.2.1 Creating a Controlled Document
     - 3.2.2 Reviewing a Controlled Document
     - 3.2.3 Approving a Controlled Document
     - 3.2.4 Archiving a Controlled Document
     - 3.2.5 Environmental Requirements
     - 3.2.6 Interface Requirements
   - 3.3 Constraints
     - 3.3.1 Logistical Constraints
     - 3.3.2 Maintenance and Support
   - 3.4 Implementation Requirements
     - 3.4.1 Conversion of Existing Documents to New System
     - 3.4.2 Training
     - 3.4.3 Ongoing System Use and Management

---

## 1 Introduction

### 1.1 Purpose of This Document

The purpose of this document is to capture the major user and functional requirements of a document control system.

All requirements are identified with a unique number in order to provide the ability to cross-reference requirements to testing in a traceability matrix, if required. The requirements have been organised in sections. The order of the sections and requirements within the sections does not indicate any priority within the system.

### 1.2 Scope

The requirements will cover:

- General system use
- Regulatory requirements, such as audit trails, electronic records, and electronic signatures
- Document control requirements
- Environmental requirements
- Interface requirements
- Implementation requirements

---

## 2 Overview

### 2.1 Background

[COMPANY NAME] is a pharmaceutical company involved in the manufacturing of medicinal liquid products. The company is in a state of rapid growth and is actively looking for a document management system as a means of creating and managing compliance documents, and other types of documents used within the company.

The purpose of the document control system will be to:

- Capture and control the documents produced during the development lifecycle of the company's products
- Capture and control the documents used in production, such as raw material specifications, finished product specifications, and batch records
- Act as a historical archive for the IP developed during specific phases of product development
- Monitor and record documents sent to partners for the purposes of technology transfer
- Act as a repository for all company SOPs

---

## 3 Functional Requirements

### 3.1 Shared Requirements for Electronic Data Systems

#### 3.1.1 General Use of System

| Reference | Requirement |
|-----------|-------------|
| 3.1.1.1 | The system should be capable of operating on the current infrastructure without significant upgrades being required. |
| 3.1.1.2 | The system must support the use and management of both hardcopy, hand-signed original documents and electronic copies of documents. |
| 3.1.1.3 | The system should support automatic escalation of overdue actions via the company email system. |

#### 3.1.2 System Access

| Reference | Requirement |
|-----------|-------------|
| 3.1.2.1 | System access must be restricted to authorised users only and authority checks of users for access and use privileges must be in place. |
| 3.1.2.2 | Authorised users must first be logged into the WAN/LAN before they are able to log into the application. |
| 3.1.2.3 | The network and server hardware must be physically secure. |

#### 3.1.3 Audit Trails / Event Logs

| Reference | Requirement |
|-----------|-------------|
| 3.1.3.1 | The system must have audit trail functionality that identifies record changes, user ID, date and time, and reason for action/change. The record changes must not obscure preceding data or previously recorded information. |
| 3.1.3.2 | Users must not be allowed to disable the audit trail function. |

#### 3.1.4 Electronic Records

| Reference | Requirement |
|-----------|-------------|
| 3.1.4.1 | The system must provide the ability to generate accurate and complete records in human-readable and electronic form. |
| 3.1.4.2 | The system must be able to quickly retrieve (within 4 hours) electronic records and audit trail records throughout the retention period. |
| 3.1.4.3 | The system must ensure that the electronic signature cannot be excised, copied, or otherwise transferred to falsify an electronic record by ordinary means. |
| 3.1.4.4 | Records must be secured from unauthorised access. |

#### 3.1.5 Electronic Signatures

| Reference | Requirement |
|-----------|-------------|
| 3.1.5.1 | Electronic signatures must be linked to electronic records. |
| 3.1.5.2 | If a user makes a change to an electronic record, the user must be prompted to re-authenticate. |

---

### 3.2 Requirements for Document Control

#### 3.2.1 Creating a Controlled Document

| Reference | Requirement |
|-----------|-------------|
| 3.2.1.1 | The system must allow any authorised user to create a document. |
| 3.2.1.2 | There should be the ability to apply approved templates for each document type. |

#### 3.2.2 Reviewing a Controlled Document

| Reference | Requirement |
|-----------|-------------|
| 3.2.2.1 | The system should notify a reviewer that there is a draft document for review. |
| 3.2.2.2 | The system should allow for more than one reviewer of a draft document. |

#### 3.2.3 Approving a Controlled Document

| Reference | Requirement |
|-----------|-------------|
| 3.2.3.1 | There should be only one document approver. This will usually be Quality Management. |
| 3.2.3.2 | The system should automatically notify the approver that there is a document for approval. |

#### 3.2.4 Archiving a Controlled Document

| Reference | Requirement |
|-----------|-------------|
| 3.2.4.1 | The system should allow for the archiving of controlled documents when: (a) the document is no longer required (obsolete), or (b) the document has been superseded by a new version. |

#### 3.2.5 Environmental Requirements

Users of the Document Control system will be office and laboratory-based staff at the company's primary site. There are no major unique environmental requirements for this system.

| Reference | Requirement |
|-----------|-------------|
| 3.2.5.1 | The server should be installed in a secured (logical and physical) computer room. |

#### 3.2.6 Interface Requirements

##### 3.2.6.1 User Interface

| Reference | Requirement |
|-----------|-------------|
| 3.2.6.1.1 | Client PCs should access the system using a browser and standard Microsoft Office software. |

##### 3.2.6.2 System Interface

There are no expected interfaces to systems other than email.

| Reference | Requirement |
|-----------|-------------|
| 3.2.6.2.1 | Notifications from the system should occur automatically, and therefore there will be a link to the company email system. |

##### 3.2.6.3 Equipment Interface

There is no requirement to interface to any laboratory or manufacturing equipment or instrumentation.

| Reference | Requirement |
|-----------|-------------|
| 3.2.6.3.1 | The system must be able to support the use of network printers. |

---

### 3.3 Constraints

#### 3.3.1 Logistical Constraints

| Reference | Requirement |
|-----------|-------------|
| 3.3.1.1 | Users of the system will be from within several departments at the primary site. |

#### 3.3.2 Maintenance and Support

| Reference | Requirement |
|-----------|-------------|
| 3.3.2.1 | Local support is preferred. Support levels are defined as: Level 1 — Company personnel; Level 2 — Local/regional supplier support; Level 3 — Supplier of the Document Control system. |

---

### 3.4 Implementation Requirements

#### 3.4.1 Conversion of Existing Documents to New System

| Reference | Requirement |
|-----------|-------------|
| 3.4.1.1 | There should be provision to automatically migrate existing documents to the new document management system. The mechanism should be documented as either a plan or a procedure. |
| 3.4.1.2 | All documents of a particular type should be migrated, even if they are becoming due for review. |

#### 3.4.2 Training

| Reference | Requirement |
|-----------|-------------|
| 3.4.2.1 | All personnel involved in configuration, validation, protocol establishment, scheduling, test result entry, and reporting will be trained for the required functionality and have their training records documented. |

#### 3.4.3 Ongoing System Use and Management

The following procedures should be created prior to system go-live.

| Reference | Requirement |
|-----------|-------------|
| 3.4.3.1 | A procedure for the use of the system must be created and approved. |
| 3.4.3.2 | A change control procedure for the system covering hardware and software changes must be created and approved. |

---

*Sample URS — Anonymized | Version 1.0 | For use in CSV Validation AI Agent demonstration and testing*
*All company and individual identifying information has been removed. Regulatory and functional requirements are preserved as-is for demonstration purposes.*
