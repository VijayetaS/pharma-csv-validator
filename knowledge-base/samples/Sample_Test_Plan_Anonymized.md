---
Document: Sample Test Plan — Anonymized
Purpose: Demonstration document for CSV Validation AI Agent testing and knowledge base grounding
System: [SYSTEM NAME]
Company: [COMPANY NAME]
Version: [VERSION]
Status: Anonymized Sample
Regulatory Basis: FDA 21 CFR Part 11, EU Annex 11, GAMP5, ALCOA+ Principles
Note: All identifying information removed. Test methodology and cases preserved.
---

# Test Plan

| Field | Value |
|---|---|
| **System** | [SYSTEM NAME] Document Control Solution |
| **Document ID** | TP000xxx |
| **Version** | 1 |

---

## Document Approvals

| Reason For Signature | Name | Position | Signature | Date |
|---|---|---|---|---|
| Prepared by | | Project Manager | | |
| Checked for accuracy & completeness by | | Quality Management Representative, [COMPANY] | | |
| Checked for accuracy & completeness by | | Quality Management Representative, [COMPANY] | | |

---

## Version History

| Version Number | Reason | Author | Version Date |
|---|---|---|---|
| 1.0 | Initial Version | | [DATE] |
| | | | |
| | | | |

---

## Table of Contents

1. [Introduction](#1-introduction)
2. [System Description](#2-system-description)
3. [Executive Overview](#3-executive-overview)
4. [Expected Test Execution](#4-expected-test-execution)
5. [Results](#5-results)
6. [Review and Approval Responsibilities](#6-review-and-approval-responsibilities)
7. [Acceptance Criteria](#7-acceptance-criteria)
- Attachment A — Discrepancy Report Form
- Attachment B — Discrepancy Log

---

## 1. Introduction

This document describes the testing plan covering Installation Qualification (IQ), Operational Qualification (OQ), and Performance Qualification (PQ) for the implementation of [SYSTEM NAME] version [VERSION] at [COMPANY NAME] ([COMPANY ABBREVIATION]), located in [LOCATION].

This document includes an explanation of the intended execution, which addresses:
- Adherence to test procedures
- Acceptability of results
- Potential deviations from the plan or unexpected results
- References to all forms and documentation intended for execution of the plan

**IQ (Installation Qualification)** is the documented verification that all key components of the system have been correctly installed according to manufacturer's and/or developer's requirements.

**OQ (Operational Qualification)** is the documented verification that provides assurance that the hardware and software, once installed, functions as designed.

**PQ (Performance Qualification)** is the documented verification that the system operates as intended by [COMPANY ABBREVIATION].

The requirements of the system are documented in the System Requirements Document (Doc ID: URS 000XXX).

---

## 2. System Description

[SYSTEM NAME] is a web-based application with all components centralized at the [COMPANY ABBREVIATION] site in [LOCATION]. There is one dedicated server, hosting the application and related data.

Three instances of the software will be installed:

| Instance | Purpose |
|---|---|
| **DEVELOPMENT** | Development and configuration environment |
| **TEST** | Testing and validation environment |
| **PRODUCTION** | Live operational environment |

---

## 3. Executive Overview

Validation testing documentation consists mainly of test scripts that have been sourced from [VENDOR NAME]. These scripts relate to [SYSTEM NAME] version [VERSION]. A risk-based approach to testing will be taken, to ensure that effort is focused on the critical aspects of the system.

### GxP Risk Classification

The [SYSTEM NAME] system installed at [COMPANY ABBREVIATION] can be considered **medium risk** (in terms of GxP and business risk) because:

- [COMPANY ABBREVIATION] uses it to control documents such as batch records and specifications used in production
- Product quality attributes could be compromised if the correct version of the SOPs are not followed

### Installation Approach

The server will be provided from [COMPANY ABBREVIATION] to [VENDOR NAME] with the operating system already installed. [VENDOR NAME] will install the required software components and configure the software to requirements. The system will then be installed into the [COMPANY ABBREVIATION] environment.

### Testing Scope by Phase

| Phase | Scope |
|---|---|
| **IQ 1** | Installation of system components onto the server at [VENDOR] site |
| **IQ 2** | Installation of the server into the [COMPANY ABBREVIATION] environment and testing of network connections |
| **OQ** | Testing of functions that: (a) are critical to system security; (b) have not been implicitly tested during configuration; (c) will not be demonstrated during user and administrator training; (d) will not be covered during PQ |
| **PQ** | Specific testing of workflows required by [COMPANY ABBREVIATION], confirming system functions as designed, including document linking and document routing |

---

## 4. Expected Test Execution

All completed Test Scripts will be compiled as an attachment in the [SYSTEM NAME] Test Report.

### 4.1 IQ Test Scripts

| Test Script Title | Test Script Identifier |
|---|---|
| Server IQ for [SYSTEM NAME] (Hardware) | [SYSTEM]-001-IQ |
| Client IQ | [SYSTEM]-002-IQ |
| System Installation into Client Site IQ | [SYSTEM]-003-IQ |

### 4.2 OQ Test Scripts — Security / 21 CFR Part 11

| Test Area | Test Script Identifier |
|---|---|
| Audit trail log | [SYSTEM]-SEC001 |
| Session timeout | [SYSTEM]-SEC002 |
| Password management | [SYSTEM]-SEC003 |
| Database and document security | [SYSTEM]-SEC004 |
| Force authentication | [SYSTEM]-SEC005 |
| End user access verification | [SYSTEM]-SEC006 |
| Deleting documents | [SYSTEM]-SEC007 |
| Comments history | [SYSTEM]-SEC008 |
| Electronic signature components | [SYSTEM]-SEC009 |

> **Regulatory Note:** OQ SEC001–SEC009 directly address FDA 21 CFR Part 11 and EU Annex 11 requirements for audit trails, access control, electronic signatures, and data integrity. Each test must produce signed, dated evidence meeting ALCOA+ attributable and contemporaneous requirements.

### 4.3 PQ Test Scripts — Document Control Workflows

Four different workflows have been created. One document type will be tested from each workflow because the configuration was achieved by preparing one workflow of each type and then replicating. The configuration settings for each document type will be printed and compared to verify accuracy of replication.

| System Area | Test Script | Test Identifier |
|---|---|---|
| Workflows | PQ — Document Control: Master Batch Records / Specifications | [SYSTEM]-DCW001 |
| Workflows | PQ — Document Control: Procedures | [SYSTEM]-DCW002 |
| Workflows | PQ — Document Control: External Documents | [SYSTEM]-DCW003 |
| Workflows | PQ — Document Control: SOPs | [SYSTEM]-DCW004 |

### 4.4 Test Execution Personnel

| Phase | Role | Company |
|---|---|---|
| IQ | [VENDOR] Engineer | [VENDOR NAME] |
| IQ | [COMPANY] IT Representative | [COMPANY ABBREVIATION] |
| IQ | [COMPANY] QA Representative | [COMPANY ABBREVIATION] |
| OQ | [VENDOR] Validation Team (×4) | [VENDOR NAME] |
| PQ | [VENDOR] Engineer | [VENDOR NAME] |
| PQ | [COMPANY] Project Manager | [COMPANY ABBREVIATION] |
| PQ | [COMPANY] Business Owner | [COMPANY ABBREVIATION] |
| PQ | [COMPANY] QA Representative | [COMPANY ABBREVIATION] |

---

## 5. Results

### 5.1 Discrepancy Handling

If a step or test does not execute as expected, a **Discrepancy Report Form** (see Attachment A) will be created detailing the unexpected result. A **Discrepancy Report Form Log** (see Attachment B) will be used to track all open and closed discrepancies during execution of this plan.

All discrepancies will be reviewed by the Project Manager or delegate for completion/closure or to determine their impact on the system.

### 5.2 Discrepancy Classifications

| Classification | Definition |
|---|---|
| **High Discrepancy** | (A) Data is lost or corrupted (data integrity); OR (B) Reported results show missing or incorrect functionality that will not allow the application to be used as intended, or execution of the test procedure cannot continue; OR (C) Security is compromised |
| **Medium Discrepancy** | A system command or function does not operate as expected. No data is lost or corrupted |
| **Low Discrepancy** | An appearance or format problem that does not affect data or continued execution of the test procedure |
| **Protocol Discrepancy** | The system is functioning as designed; the operator misunderstood the test procedure or the procedure itself is a discrepancy |
| **Installer / Environmental / Setup Discrepancy** | The system is functioning as designed; the setup/environment of the hardware or software is a discrepancy (e.g., server down) |

### 5.3 Discrepancy Resolution Rules

- All **HIGH** discrepancies must be corrected before the system is made live
- All other discrepancy corrections are under the discretion of the Project Manager and [COMPANY ABBREVIATION] quality representative

> **AI Agent Note:** When reviewing discrepancies during validation, classify each against the 5-tier system above and flag all HIGH discrepancies as blocking items in the validation summary report. Map data integrity failures (High-A) to ALCOA+ and 21 CFR Part 11 §11.10 citations.

---

## 6. Review and Approval Responsibilities

Review and approval of this plan by all parties listed on the Document Approvals page indicates that the protocol is ready for execution and testing may begin.

| Approver Role | Approval Confirms |
|---|---|
| Project Manager | Plan is technically complete and executable |
| Quality Management Representative | Plan meets regulatory and GxP requirements |
| Quality Management Representative | Plan aligns with company SOPs and quality standards |

---

## 7. Acceptance Criteria

The [COMPANY ABBREVIATION] IQ, OQ, and PQ testing will be considered **successful** when:

1. All test steps are successfully executed
2. All major unexpected results or deviations from test scripts are addressed, documented, and closed
3. The specifications documented in the System Requirements Document (URS 000XXX) are met
4. All HIGH discrepancies are resolved and closed prior to go-live
5. All test scripts bear appropriate signatures and dates (ALCOA+ — Attributable, Contemporaneous)
6. The Test Report is completed, reviewed, and approved by all designated approvers

---

## Attachment A — Discrepancy Report Form

```
═══════════════════════════════════════════════════════════════
[SYSTEM NAME] TEST DISCREPANCY REPORT
═══════════════════════════════════════════════════════════════

Report No.: ___________

Originator Name: _________________________  Date: __ / __ / ____

Login Role:
  □ Read Only
  □ Author
  □ Author with [elevated rights]
  □ System Administrator

Test Script Number: ___________  Test Step Number: ___________

DETAILED DESCRIPTION OF PROBLEM:
─────────────────────────────────────────────────────────────
[Free text — describe the unexpected result in full detail,
including actual result vs. expected result]




═══════════════════════════════════════════════════════════════
THIS SECTION TO BE COMPLETED BY PROGRAMMER OR ANALYST ONLY
═══════════════════════════════════════════════════════════════

Category:    Hardware □     Software □     Documentation □

Corrective Action Taken:
─────────────────────────────────────────────────────────────




Is a change request required?        No □   Yes □
If yes, record number assigned to CR: ___________

Is a documentation change required?  No □   Yes □
If yes, check documentation affected:

  □ Systems Requirements Document
  □ Detailed Design Document
  □ Qualification Test Plan
  □ Other: ___________________________

Corrected By: _____________________  Date: __ / __ / ____

Closed By: ________________________  Date: __ / __ / ____

═══════════════════════════════════════════════════════════════
```

---

## Attachment B — Discrepancy Log

| Report No. | Originator | Date Opened | Description (Brief) | Classification | Status | Closed By | Date Closed |
|---|---|---|---|---|---|---|---|
| DR-001 | | | | | Open / Closed | | |
| DR-002 | | | | | Open / Closed | | |
| DR-003 | | | | | Open / Closed | | |
| DR-004 | | | | | Open / Closed | | |
| DR-005 | | | | | Open / Closed | | |
| DR-006 | | | | | Open / Closed | | |
| DR-007 | | | | | Open / Closed | | |
| DR-008 | | | | | Open / Closed | | |
| DR-009 | | | | | Open / Closed | | |
| DR-010 | | | | | Open / Closed | | |

> Add rows as needed. All entries must be dated and attributed per ALCOA+ requirements.

---

## AI Agent Instructions

When this Test Plan is loaded into context, the agent should:

1. **Identify the test phases** — confirm IQ, OQ, and PQ are all represented with test script identifiers
2. **Map test scripts to URS requirements** — cross-reference the system URS document to verify every critical requirement has a corresponding test
3. **Audit the OQ security tests (SEC001–SEC009)** — verify coverage against FDA 21 CFR Part 11 §11.10 subsections:
   - SEC001 (Audit trail) → §11.10(e)
   - SEC002 (Session timeout) → §11.10(d)
   - SEC003 (Password management) → §11.10(d)
   - SEC004 (Database/document security) → §11.10(d), §11.10(g)
   - SEC005 (Force authentication) → §11.10(d)
   - SEC006 (End user access verification) → §11.10(d), §11.10(i)
   - SEC007 (Deleting documents) → §11.10(e), §11.10(k)
   - SEC008 (Comments history) → §11.10(e)
   - SEC009 (Electronic signatures) → §11.50, §11.70
4. **Check for EU Annex 11 gaps** — verify that OQ covers Annex 11 clauses 7 (Data), 8 (Accuracy checks), 9 (Data storage), 12 (Audit trail), 13 (Change and configuration management)
5. **Classify discrepancies** — when discrepancy data is provided, apply the 5-tier classification and flag all HIGH discrepancies as blocking
6. **Verify acceptance criteria completeness** — confirm all 6 acceptance criteria are addressable and that no criterion is left untestable based on the available test scripts
7. **Generate a Test Coverage Gap Report** if any URS requirement has no matching test script identifier

---

*This document is part of the pharma-csv-validator knowledge base.*
*Layer: Layer 1 — Regulatory and Methodology Reference*
*Related documents: `knowledge-base/samples/Sample_URS_Anonymized.md`, `knowledge-base/templates/IQ_Test_Script_Template.md`, `knowledge-base/templates/OQ_Test_Script_Template.md`, `knowledge-base/templates/UAT_Test_Script_Template.md`*
