---
Document: UAT Test Script Template
Purpose: Standard template for AI-generated User Acceptance Testing scripts
Used By: CSV Validation AI Agent
Layer: Industry Standard Templates Layer
Version: 1.0
Regulatory Basis: FDA 21 CFR Part 11, EU Annex 11 Section 4, GAMP5 UAT/PQ Guidelines, ALCOA+ Principles
Prerequisite: IQ and OQ must both be completed and approved before UAT begins
---

# User Acceptance Testing (UAT) Test Script Template
## AI-Generated Pharmaceutical GxP Computerised System Validation

---

## What is User Acceptance Testing?

UAT verifies that a computerised system meets the real-world business and regulatory needs of its end users in the intended operational environment.

**UAT answers the question:** *"Does the system work for our business?"*

**The three validation phases distinguished:**

| Phase | Question Answered | Performed By | Focus |
|-------|------------------|-------------|-------|
| IQ | Was it installed correctly? | IT / Validation Engineer | Installation matches specification |
| OQ | Does it work as specified? | Validation Engineer / QA | Functions operate per technical specification |
| UAT | Does it work for our business? | End Users / Process Owner | Business workflows in real operational context |

**UAT is the THIRD formal test phase in the validation lifecycle.**

UAT is the process owner's and end users' formal acceptance that the system is fit for GxP use. It uses realistic business scenarios with representative data, executed by the people who will use the system in production. It is not a re-run of OQ — UAT tests the complete end-to-end business workflow, not individual technical functions in isolation.

**UAT typically verifies:**
- End-to-end business processes work correctly from the user's perspective
- Data entry follows the approved SOP workflow and produces correct outputs
- Approval workflows route correctly and capture required authorisation details
- Reports meet the operational needs of QA, management, and regulatory reviewers
- Users can perform their job functions without system barriers
- The system supports regulatory inspection readiness (audit trail review, record retrieval)
- The system is operationally ready for go-live (training, SOPs, support all in place)

**Who performs UAT:**
UAT is performed by the actual end users of the system — analysts, operators, QA reviewers, approvers — under the oversight of the Process Owner. The Validation Engineer supports test execution but does not perform the tests on behalf of users. The business process owner formally accepts the system by signing the UAT report.

**Regulatory basis for UAT:**
- FDA 21 CFR Part 11 §11.10(a) — Validation must demonstrate the system performs as intended in its operational environment
- EU Annex 11 Section 4 — Validation evidence must include testing in the intended use environment
- GAMP5 Section 4 (PQ/UAT Phase) — Process owner formally accepts the system at UAT
- GAMP5 Section 8 — UAT verifies system performs in operational context with realistic scenarios

---

## UAT Protocol Header Template

| Field | Content |
|-------|---------|
| Protocol Title | User Acceptance Testing Protocol |
| System Name | [SYSTEM NAME] |
| System Version | [VERSION — must match IQ-verified and OQ-tested version] |
| Protocol Number | UAT-[SYSTEM ID]-001 |
| Version | 1.0 |
| Status | Draft |
| Author | [VALIDATION ENGINEER NAME] \| [ROLE] \| [DATE] |
| Business Reviewer | [PROCESS OWNER NAME] \| [ROLE] \| [DATE] |
| QA Approver | [QA NAME] \| [ROLE] \| [DATE] |
| Test Environment | [Must be the intended production environment or a validated equivalent] |
| IQ Protocol Reference | IQ-[SYSTEM ID]-001 \| Approved: [DATE] |
| OQ Protocol Reference | OQ-[SYSTEM ID]-001 \| Approved: [DATE] |
| Planned Test Date | [DATE] |
| Actual Test Date | [DATE — completed at execution] |
| Business Process Owner | [NAME and ROLE — this person formally accepts the system at UAT completion] |
| URS Reference | [URS document number and version] |
| Traceability Matrix Reference | [RTM document number and version] |
| SOP References | [List all SOPs that govern the business processes being tested in this UAT] |
| Regulatory Basis | [List all applicable regulations per validator profile] |

---

## UAT Prerequisite Checklist

The following items must be confirmed complete **before** UAT begins. UAT must not commence until all items are confirmed. The business process owner must personally confirm the business-readiness items.

**Validation Readiness:**
- [ ] IQ Protocol is completed and approved; IQ approval date confirmed in UAT header
- [ ] OQ Protocol is completed and approved; all OQ Critical deviations closed
- [ ] UAT Protocol is approved and signed before execution begins
- [ ] Traceability Matrix is up to date linking all URS requirements through IQ and OQ to current test results

**Test Environment Readiness:**
- [ ] Test environment is confirmed as the intended production environment or a validated equivalent
- [ ] System is confirmed running the same version that was IQ-verified and OQ-tested
- [ ] Representative test data has been prepared and approved for UAT use
- [ ] Test data reflects realistic business scenarios — not artificial or trivially simple scenarios

**User Readiness:**
- [ ] All UAT testers (end users) have completed system training on the validated version
- [ ] Training records are confirmed on file for every UAT tester before execution commences
- [ ] All UAT testers have been briefed on the UAT protocol and their role in the testing
- [ ] UAT tester accounts exist in the test environment with correct role assignments

**Business and Process Readiness:**
- [ ] Operational SOPs governing the tested processes have been reviewed and are approved
- [ ] The business process owner has reviewed the UAT protocol and confirmed the test scenarios reflect real business use
- [ ] Support process for post-go-live issues has been defined and communicated to users
- [ ] Rollback plan has been prepared in case UAT fails and go-live must be delayed

---

## UAT Test Script Format

UAT test scripts are written from the **end user's perspective** using realistic business language. Steps describe what a user does in the course of their normal job — not what system functions are being tested. The business acceptance criteria describe what a successful outcome looks like from the user's and QA's perspective, not from a technical specification perspective.

---

### Test ID: UAT-[NUMBER]
**Test Title:** [Descriptive title reflecting the business activity]
**Business Process:** [The operational GxP process this test validates — e.g. Sample Registration, Batch Record Completion, QP Release]
**URS Reference:** [URS requirement ID(s) this test verifies]
**Regulatory Basis:** [FDA section / EU Annex 11 section / GAMP5 section applicable to this business process]
**ALCOA+ Principle:** [The ALCOA+ principle(s) this test confirms are satisfied in the business context]
**Risk Level:** [Critical / High / Medium / Low — based on GxP impact of the business process]
**Performed By:** [Role of the end user who performs this test — e.g. Analyst, QA Reviewer, Process Owner]
**Test Data Required:** [Specific realistic business data or scenario description needed]

**Test Procedure:**

| Step | User Action (from user's perspective) | Expected Business Outcome | Actual Outcome | Accepted? (Y/N) |
|------|--------------------------------------|--------------------------|----------------|-----------------|
| 1 | | | | |
| 2 | | | | |

**Evidence to Capture:** [What the user must screenshot, print, or record to demonstrate the test was performed and the outcome observed]

**Business Acceptance Criteria:**
[Plain-language statement of what constitutes a successful UAT outcome for this test — written from the business user's perspective, not the technical specification]

**User Feedback:**
[Space for the tester to record any usability observations, concerns, or comments that are not pass/fail deviations but may affect operational use]

**Deviation Reference:** ___________________

**Tested By (End User):** _________________________ Date: ___________

**Business Approved By (Process Owner):** ___________ Date: ___________

**QA Reviewed By:** _________________________ Date: ___________

---

## UAT Test Scripts — Standard Tests

---

### Test ID: UAT-001
**Test Title:** End-to-End Business Process Test
**Business Process:** Core GxP business workflow — complete end-to-end execution of the primary business process the system was implemented to support
**URS Reference:** [Primary URS functional requirements covering the core business workflow]
**Regulatory Basis:** FDA 21 CFR Part 11 §11.10(a) — System performs as intended in operational context; EU Annex 11 Section 4 — Testing in intended environment; GAMP5 Section 4 (PQ/UAT)
**ALCOA+ Principle:** Attributable (user identity on all actions); Contemporaneous (timestamps on all steps); Complete (end-to-end process captures all required data)
**Risk Level:** Critical
**Performed By:** Primary end user (the role that most frequently uses the system for its core GxP purpose — e.g. Analyst, Operator, Laboratory Technician)
**Test Data Required:** A realistic, representative business scenario — use actual or representative business data (e.g. a real sample type, a real batch number format, a realistic result value). Do not use obviously artificial data such as "Test123" in production-like UAT.

**Test Procedure:**

| Step | User Action (from user's perspective) | Expected Business Outcome | Actual Outcome | Accepted? (Y/N) |
|------|--------------------------------------|--------------------------|----------------|-----------------|
| 1 | Open the system application and log in using your individual user credentials. | The system opens the home screen and displays your name and role in the header. Login is confirmed as your individual account — not a shared account. | | |
| 2 | Navigate to the area of the system where you begin the primary business process (e.g. create a new sample, initiate a new batch record, create a new document). | The relevant area of the system is accessible from the home screen. Navigation is logical and consistent with your approved SOP for this process. | | |
| 3 | Complete the first phase of the business process by entering the required information as you would in your day-to-day GxP work (e.g. enter sample details, enter batch information, enter the document header). Follow your approved SOP for this step. | All required fields are present on the screen. The system accepts the data you enter. The field labels, formats, and options match what your SOP requires. | | |
| 4 | Complete the main body of the business process — enter all GxP data required for this record (results, measurements, observations, or equivalent). Follow your SOP. | System accepts all required data entries. Validation messages (if any are triggered) are clear and direct you to correct the issue. The data you enter is displayed correctly on screen. | | |
| 5 | Save or submit the record at the natural completion point in your workflow. | Record saves successfully. System confirms the save with a success message or by displaying the record in a saved state. | | |
| 6 | Navigate to the completed record and verify all data you entered is displayed accurately and completely. | Every data field you entered is displayed correctly. No data has been lost, truncated, or incorrectly transformed. | | |
| 7 | Navigate to the audit trail for the record you just created. Review the audit trail entries. Confirm: (a) your username is recorded, (b) the timestamp is correct (matches when you performed the step), (c) all data entry actions are captured. | Audit trail shows your username on every entry. Timestamps are accurate. All data entry actions are recorded. You can see the history of this record. | | |
| 8 | Log out of the system. | Logout is successful. Session is closed. The system returns to the login screen. | | |

**Evidence to Capture:** Screenshot of successful login with user identity displayed (Appendix UAT-001-A); screenshot of completed record showing all entered data (Appendix UAT-001-B); screenshot of audit trail entries for the record showing username and timestamp (Appendix UAT-001-C).

**Business Acceptance Criteria:**
The primary business process can be completed from start to finish by the end user without system errors, without needing IT support to complete routine steps, and in a manner consistent with the approved SOP. The resulting record is complete, accurate, and has a visible audit trail confirming who created it and when.

**User Feedback:** _______________________________________________________________

**Deviation Reference:** ___________________

**Tested By (End User):** _________________________ Date: ___________

**Business Approved By (Process Owner):** ___________ Date: ___________

**QA Reviewed By:** _________________________ Date: ___________

---

### Test ID: UAT-002
**Test Title:** Data Entry Business Workflow Test
**Business Process:** GxP data entry following the approved standard operating procedure — verifying that the system enforces the same data quality rules that the SOP requires
**URS Reference:** [URS Data Entry and Validation Requirements]
**Regulatory Basis:** FDA 21 CFR Part 11 §11.10(h) — Validity checks for data input; EU Annex 11 Section 6 — Accuracy checks for critical manual data entry; ALCOA+ Accurate, Complete
**ALCOA+ Principle:** Accurate (system enforces data quality rules from the user's perspective); Contemporaneous (timestamps on data entry events); Attributable (user identity confirmed on data entry)
**Risk Level:** High
**Performed By:** The user role responsible for data entry in the GxP process (e.g. Analyst, Operator, Laboratory Technician)
**Test Data Required:** A realistic data entry scenario from the approved SOP — include at least one example of: valid complete data, a deliberately incomplete entry (missing a mandatory field), and a value outside the expected range

**Test Procedure:**

| Step | User Action (from user's perspective) | Expected Business Outcome | Actual Outcome | Accepted? (Y/N) |
|------|--------------------------------------|--------------------------|----------------|-----------------|
| 1 | Log in with your user account. Navigate to the data entry form for [the specific GxP data type — e.g. analytical result, in-process check, environmental monitoring result]. | Data entry form is accessible. Form layout matches what your SOP describes. All fields your SOP requires are present on the form. | | |
| 2 | Enter realistic, complete, and valid data in all required fields as you would during a normal working day. Follow the exact steps in your approved SOP for this type of data entry. | All fields accept your valid entries. No unexpected error messages appear when entering legitimate data values. | | |
| 3 | Attempt to save the record without completing one of the mandatory fields. Deliberately leave one required field empty to test that the system prevents incomplete saves. | The system prevents saving and displays a clear message telling you which field is incomplete. The message is understandable — it tells you exactly what to fix. | | |
| 4 | Complete the missing mandatory field and save the record. | Record saves successfully. All data is stored as you entered it. | | |
| 5 | Attempt to enter a data value that is outside the expected range for a numeric field (e.g. a result value that is clearly outside specification). | The system warns you or rejects the entry, clearly explaining the acceptable range. The system does not silently accept an out-of-range value without any indication. | | |
| 6 | Correct the entry and save the final valid record. | Record saves with the corrected valid value. No incorrect values remain in the saved record. | | |
| 7 | Navigate to the audit trail for the saved record. Verify: (a) your username is on the data creation entry, (b) the timestamp reflects when you made the entry, (c) the data values are recorded correctly in the audit trail. | Audit trail confirms your identity, the time of entry, and the data you entered. You are confident the record is attributable to you and contemporaneous with your actual data entry. | | |
| 8 | If you had to correct any entries during this test, verify that the audit trail captures both the original (incorrect) value and the corrected value. | Audit trail shows the original value and the new value for any corrections. The prior value is preserved — it has not been overwritten. | | |

**Evidence to Capture:** Screenshot of the completed and saved data entry record (Appendix UAT-002-A); screenshot of mandatory field enforcement message (Appendix UAT-002-B); screenshot of audit trail showing data entry with username and timestamp (Appendix UAT-002-C); screenshot of audit trail showing original and corrected values if a correction was made (Appendix UAT-002-D).

**Business Acceptance Criteria:**
End users can enter GxP data following the approved SOP without system barriers. The system enforces the same data quality rules the SOP requires. Users receive clear, actionable feedback when they make an error. The resulting records are complete, accurate, and the audit trail confirms who entered the data and when.

**User Feedback:** _______________________________________________________________

**Deviation Reference:** ___________________

**Tested By (End User):** _________________________ Date: ___________

**Business Approved By (Process Owner):** ___________ Date: ___________

**QA Reviewed By:** _________________________ Date: ___________

---

### Test ID: UAT-003
**Test Title:** Approval Workflow Test
**Business Process:** Record review and approval workflow — verifying that the system correctly routes records for approval, captures all required authorisation elements, and handles rejection scenarios
**URS Reference:** [URS Approval Workflow and Electronic Signature Requirements]
**Regulatory Basis:** FDA 21 CFR Part 11 §11.50 — Signature manifestations; §11.70 — Signature/record linking; EU Annex 11 Section 14 — Electronic signatures trustworthy and equivalent to handwritten; GAMP5 Section 4
**ALCOA+ Principle:** Attributable (approver identity captured); Contemporaneous (approval date and time captured); Original (record locked after approval)
**Risk Level:** Critical
**Performed By:** Two users — the Record Creator (e.g. Analyst) who creates and submits the record, and the Approver (e.g. QA Reviewer, Supervisor) who reviews and approves or rejects it
**Test Data Required:** A realistic record requiring approval (e.g. a batch record ready for QP sign-off, an analytical result requiring QA review, a document requiring management approval); approver's credentials

**Test Procedure:**

| Step | User Action (from user's perspective) | Expected Business Outcome | Actual Outcome | Accepted? (Y/N) |
|------|--------------------------------------|--------------------------|----------------|-----------------|
| 1 | **[Record Creator]** Log in as the Record Creator. Create a new GxP record using representative business data. Complete all required fields. Submit the record for approval (e.g. click "Submit for Review" or equivalent action in your workflow). | Record is submitted successfully. Status changes from Draft to Pending Approval or equivalent. | | |
| 2 | **[Approver — Notification]** Log in as the Approver. Verify that the system has notified you of the pending approval (e.g. via task queue, notification email, dashboard alert — per your SOP). | Approver receives notification of the pending record. The notification clearly identifies the record and the required action. | | |
| 3 | **[Approver — Review]** Navigate to the record pending your approval. Review the record content. Verify that all data is visible to you and that the record is complete as per your SOP review checklist. | The complete record is accessible for review. All fields and data entered by the Record Creator are visible. You can see what you need to see to make an approval decision. | | |
| 4 | **[Approver — Approve]** Approve the record by initiating the approval or signature action. When prompted, enter your own username and password to confirm your identity. Confirm the meaning of your approval (e.g. "Reviewed and Approved"). | System requires your credentials before the approval is applied. Approval is recorded. Record status changes to Approved. | | |
| 5 | Verify the approval manifest on the approved record shows: (a) your full name, (b) your role or title, (c) the date and time of your approval (system-generated), (d) the meaning of your approval. | All four elements of the approval manifest are present and correct. The approval date and time were generated by the system — you did not manually type them. | | |
| 6 | **[Record Creator — Post-approval modification attempt]** Log back in as the Record Creator. Attempt to modify a data field in the now-approved record. | System prevents modification of the approved record. You receive a clear message that the record is approved and cannot be edited. | | |
| 7 | Navigate to the audit trail for the record. Verify: (a) the submission event is captured with the Record Creator's identity, (b) the approval event is captured with the Approver's identity, date, time, and approval meaning. | Audit trail shows both events with correct identities, timestamps, and actions. The approval trail is complete and unambiguous. | | |
| 8 | **[Rejection scenario]** Create a second test record and submit it for approval. As the Approver, reject the record, providing a reason for rejection. | Record is rejected and returns to the Record Creator for correction. The rejection reason is recorded. The Record Creator is notified. Audit trail captures the rejection event with the Approver's identity and the rejection reason. | | |
| 9 | **[Record Creator — Post-rejection]** As the Record Creator, receive the rejected record, correct the issue noted in the rejection reason, and resubmit for approval. | Corrected record is resubmitted. Record returns to pending approval status. The full history of the submission, rejection, correction, and resubmission is visible in the audit trail. | | |

**Evidence to Capture:** Screenshot of record in Pending Approval status (Appendix UAT-003-A); screenshot of approval manifest showing all four required elements — name, title, date/time, meaning (Appendix UAT-003-B); screenshot of post-approval modification attempt being blocked (Appendix UAT-003-C); screenshot of audit trail showing submission and approval events (Appendix UAT-003-D); screenshot of rejection event in audit trail with reason (Appendix UAT-003-E).

**Business Acceptance Criteria:**
The approval workflow routes records to the correct approver, requires re-entry of the approver's own credentials, captures all required approval elements, locks the record after approval, and provides a clear audit trail of the full review-approve-reject cycle. Business users can perform the complete approval workflow following the approved SOP without IT assistance.

**User Feedback:** _______________________________________________________________

**Deviation Reference:** ___________________

**Tested By (End User):** _________________________ Date: ___________

**Business Approved By (Process Owner):** ___________ Date: ___________

**QA Reviewed By:** _________________________ Date: ___________

---

### Test ID: UAT-004
**Test Title:** Report Generation Test
**Business Process:** Generation, review, and distribution of GxP reports — verifying that reports meet the operational needs of QA, management, and regulatory inspection readiness
**URS Reference:** [URS Report Requirements]
**Regulatory Basis:** FDA 21 CFR Part 11 §11.10(b) — Accurate and complete copies of records; EU Annex 11 Section 8 — Printouts identifiable and complete; ALCOA+ Accurate, Complete, Legible
**ALCOA+ Principle:** Accurate (report data matches source); Complete (all required fields present); Legible (report is clear and usable for GxP purposes including inspection)
**Risk Level:** High
**Performed By:** The user role that generates and uses GxP reports in the approved process — typically QA Reviewer, QA Manager, or Supervisor
**Test Data Required:** A populated data set representing a realistic reporting period (e.g. one month of data, a full batch record, a complete audit period). Use the same data set created during UAT-001 and UAT-002 where possible.

**Test Procedure:**

| Step | User Action (from user's perspective) | Expected Business Outcome | Actual Outcome | Accepted? (Y/N) |
|------|--------------------------------------|--------------------------|----------------|-----------------|
| 1 | Log in with your user credentials. Navigate to the report generation area of the system. | Report generation area is accessible. The reports available match the reports described in your approved SOP and defined in the URS. | | |
| 2 | Select the primary GxP report used in your daily or routine quality review process (e.g. batch record summary, results summary, audit trail report). Configure the report for the test data period. Generate the report. | Report generates without error. Data for the test period is included. Report is displayed on screen. | | |
| 3 | Select a specific record you know was created during UAT-001 or UAT-002. Locate that record's data in the report. Compare each field in the report to the source record in the system. | Every data field in the report exactly matches the source record. No values are missing, truncated, or changed. You are confident the report faithfully represents the underlying GxP data. | | |
| 4 | Apply a date filter to restrict the report to a specific period. Verify the filtered results contain only records from within your selected date range. | Filter works correctly. Records outside the selected date range do not appear. Records within the range all appear. | | |
| 5 | If the system supports filtering by user, filter the report to show only records associated with your user account from the test period. | Only records associated with your account are displayed. | | |
| 6 | Export the report to the format required by your SOP (e.g. PDF for controlled records, CSV for further analysis). | Report exports successfully. The exported file opens correctly. Data in the exported file matches the on-screen report. | | |
| 7 | Print the report (or save to PDF and review as a printed page). Examine the printed output. Verify it includes: (a) the system or application name, (b) the report title, (c) the date and time the report was generated, (d) your name or user identity, (e) page numbers on each page. | All required identification elements are present on every page. The printed report is legible, unambiguous, and could be used to support a regulatory inspection finding. | | |
| 8 | Consider: if a regulatory inspector asked you to produce this report to support an inspection finding, would you be confident presenting it? Record your professional assessment in the User Feedback field. | [User professional judgement on inspection readiness of the report format and content] | | |

**Evidence to Capture:** Screenshot of on-screen report showing all required fields (Appendix UAT-004-A); screenshot showing report data matches a specific source record (Appendix UAT-004-B); printed PDF of the report with all identification elements visible (Appendix UAT-004-C); screenshot of filtered report output (Appendix UAT-004-D).

**Business Acceptance Criteria:**
Reports are generated easily by the responsible user role. Report data accurately reflects the underlying GxP records. Reports include all identification elements required by the URS and applicable regulations. Reports are in a format that would support a regulatory inspection. Users are confident presenting reports from this system to QA management and external auditors.

**User Feedback:** _______________________________________________________________

**Deviation Reference:** ___________________

**Tested By (End User):** _________________________ Date: ___________

**Business Approved By (Process Owner):** ___________ Date: ___________

**QA Reviewed By:** _________________________ Date: ___________

---

### Test ID: UAT-005
**Test Title:** User Management Workflow Test
**Business Process:** User account management — creating new users, assigning roles, verifying permissions, and deactivating leavers — verifying the operational user management process works correctly
**URS Reference:** [URS User Management and Access Control Requirements]
**Regulatory Basis:** FDA 21 CFR Part 11 §11.10(d)(g) — Access limited to authorised individuals; EU Annex 11 Section 12 — User access management and periodic review; ALCOA+ Attributable
**ALCOA+ Principle:** Attributable — user management controls ensure that all GxP actions are attributable to currently authorised, identified individuals
**Risk Level:** High
**Performed By:** System Administrator (the role authorised to manage user accounts per the approved SOP)
**Test Data Required:** A test user name (e.g. a name that is clearly a test account: firstname.lastname.uat); a user role to assign; the test user's temporary password

**Test Procedure:**

| Step | User Action (from user's perspective) | Expected Business Outcome | Actual Outcome | Accepted? (Y/N) |
|------|--------------------------------------|--------------------------|----------------|-----------------|
| 1 | **[System Administrator]** Log in with your Administrator credentials. Navigate to the user management area of the system. | User management area is accessible to the Administrator role. A list of current active user accounts is displayed. | | |
| 2 | Create a new user account for the test user. Enter the test user's name, email address, and assign an appropriate role (e.g. Standard User). Set a temporary initial password. | New user account is created successfully. Account appears in the active user list with the correct name and role assignment. | | |
| 3 | Verify in the audit trail that the account creation event is recorded with: (a) the Administrator's username, (b) the timestamp of creation, (c) the new account name. | Audit trail confirms the account was created by the Administrator at the recorded time. | | |
| 4 | **[Test User — First Login]** Log out of the Administrator account. Log in as the new test user with the temporary password. | System accepts the temporary password. System prompts the test user to set a new personal password on first login. | | |
| 5 | **[Test User — Set Password]** Set a new personal password that meets the password complexity requirements. | New password is accepted. Test user is now logged in with their own personal password and can access the system. | | |
| 6 | **[Test User — Permissions Verification]** As the test user, attempt to access the functions that are permitted for the assigned role. Verify each permitted function is accessible. | All role-permitted functions are accessible. The test user's experience matches the role permissions defined in the Configuration Specification. | | |
| 7 | **[Test User — Restricted Function]** As the test user, attempt to access a function that is restricted to a higher role (e.g. user management, system configuration). | Access is denied. System displays a clear access denied message. The restricted function is not accessible to the test user's role. | | |
| 8 | **[System Administrator — Deactivation]** Log back in as the Administrator. Deactivate (or disable) the test user account. | Test user account is deactivated. Account is no longer shown as active. | | |
| 9 | **[Test User — Post-Deactivation Login Attempt]** Attempt to log in as the deactivated test user using the correct password. | Login is rejected. System indicates the account is inactive or disabled. Correct credentials do not grant access when the account is deactivated. This confirms that former employees or leavers cannot access the system after their account is deactivated. | | |
| 10 | Navigate to the audit trail. Verify that the deactivation event is recorded with the Administrator's identity and timestamp. | Audit trail captures the deactivation event, confirming the Administrator performed the action at the recorded time. | | |

**Evidence to Capture:** Screenshot of new test account in the active user list (Appendix UAT-005-A); screenshot of first-login password change prompt (Appendix UAT-005-B); screenshot of access denied message for restricted function (Appendix UAT-005-C); screenshot of deactivated account login rejection (Appendix UAT-005-D); screenshot of audit trail showing account creation and deactivation events (Appendix UAT-005-E).

**Business Acceptance Criteria:**
The System Administrator can create, configure, and deactivate user accounts following the approved SOP. New users are prompted to set their own password on first login. Deactivated accounts cannot access the system — this is a critical control for managing personnel changes. The audit trail provides a complete and attributable record of all user management actions.

**User Feedback:** _______________________________________________________________

**Deviation Reference:** ___________________

**Tested By (End User):** _________________________ Date: ___________

**Business Approved By (Process Owner):** ___________ Date: ___________

**QA Reviewed By:** _________________________ Date: ___________

---

### Test ID: UAT-006
**Test Title:** GxP Compliance Verification Test
**Business Process:** Regulatory compliance readiness — verifying from the business user's perspective that the system's GxP controls are practically functional, that the audit trail can support a regulatory inspection, and that the electronic signature workflow meets regulatory requirements
**URS Reference:** [All GxP-critical URS requirements — audit trail, e-signatures, data integrity]
**Regulatory Basis:** FDA 21 CFR Part 11 §11.10(b)(e) — Audit trails; §11.50, §11.70 — Electronic signatures; EU Annex 11 Sections 9, 14 — Audit trail and e-signatures; ALCOA+ all principles
**ALCOA+ Principle:** All ALCOA+ principles — this test confirms each principle is satisfied in the real operational context
**Risk Level:** Critical
**Performed By:** QA Reviewer (the role responsible for audit trail review and compliance oversight in the approved process)
**Test Data Required:** Records created during UAT-001 through UAT-005; the approved audit trail review SOP; the approved electronic signature policy

**Test Procedure:**

| Step | User Action (from user's perspective) | Expected Business Outcome | Actual Outcome | Accepted? (Y/N) |
|------|--------------------------------------|--------------------------|----------------|-----------------|
| 1 | **[Audit Trail Review — Practical]** Log in as the QA Reviewer. Navigate to the audit trail review function. Using your audit trail review SOP as a guide, perform a practical review of the audit trail for the records created during UAT-001 through UAT-005. | Audit trail review can be performed following the approved SOP. The audit trail provides sufficient information to answer the key review questions: Who did what? When? What changed? | | |
| 2 | Filter the audit trail to show all events for the UAT test period. Verify you can identify: (a) all data creation events with user identities, (b) all modifications with original and new values, (c) all approvals with approver identities and timestamps, (d) all login and logout events. | All four event types are identifiable and clearly represented in the audit trail. You are confident you could present this audit trail to a regulatory inspector. | | |
| 3 | Generate an audit trail report for the UAT test period. Verify the report includes all required identification elements and would be suitable for regulatory inspection support. | Audit trail report is complete, legible, and includes system identification, date range, and all required event details. Report could be produced during an inspection within a reasonable timeframe. | | |
| 4 | **[Electronic Signature Compliance]** Locate one of the approval events from UAT-003. Review the electronic signature manifest. Confirm it satisfies the requirements of your electronic signature policy: unique credentials required, signatory name, date/time system-generated, meaning of signature recorded. | Electronic signature meets all policy requirements. You are satisfied that the e-signature would be accepted by a regulatory authority as equivalent to a handwritten signature. | | |
| 5 | **[ALCOA+ Self-Assessment]** As the QA Reviewer, assess each ALCOA+ principle against the records created during this UAT. Complete the assessment table: | | | |
| — | **Attributable:** Can you identify who performed every GxP action in the system? | Every action is attributable to a named individual. No shared account actions are present. | | |
| — | **Legible:** Are all records readable and unambiguous in the system and in printed output? | All records are legible in electronic and printed form. | | |
| — | **Contemporaneous:** Do the timestamps on all records reflect the actual time of the activity? | Timestamps appear correct and were system-generated (not manually entered). | | |
| — | **Original:** Are original values preserved when records were corrected? | Where corrections were made during UAT, the original values are visible in the audit trail alongside the corrections. | | |
| — | **Accurate:** Does the system enforce data quality such that inaccurate entries are prevented or flagged? | Mandatory field enforcement and range checks confirmed during UAT-002. | | |
| — | **Complete:** Are all GxP records complete with no required fields missing? | Records could not be saved with missing mandatory fields. Audit trail has no gaps. | | |
| — | **Consistent:** Are processes applied the same way every time regardless of who performs them? | Workflow enforces consistent process steps. Date formats are system-enforced. | | |
| — | **Enduring:** Is data protected such that it will be available throughout the retention period? | Backup confirmed operational (IQ-008, OQ-010). Retention period specified in URS. | | |
| — | **Available:** Can GxP records be retrieved promptly when needed? | Records retrievable by record ID, date, user, and status (confirmed UAT-007 step 1 equivalent). | | |
| 6 | Record your overall compliance assessment in the User Feedback field: Are you confident this system, as configured, would support a regulatory inspection? | [QA Reviewer's professional judgement on regulatory inspection readiness] | | |

**Evidence to Capture:** Screenshot of audit trail review filtered results (Appendix UAT-006-A); screenshot of electronic signature manifest meeting all policy requirements (Appendix UAT-006-B); completed ALCOA+ self-assessment table (Appendix UAT-006-C).

**Business Acceptance Criteria:**
The QA Reviewer can perform a practical, SOP-compliant audit trail review using the system's built-in tools. The audit trail supports answering all key regulatory inspection questions about who, what, and when. Electronic signatures meet the company's e-signature policy and applicable regulatory requirements. The QA Reviewer is professionally satisfied that this system is compliant and inspection-ready.

**User Feedback:** _______________________________________________________________

**Deviation Reference:** ___________________

**Tested By (End User — QA Reviewer):** ________________ Date: ___________

**Business Approved By (Process Owner):** _______________ Date: ___________

**QA Reviewed By:** _________________________ Date: ___________

---

### Test ID: UAT-007
**Test Title:** Go-Live Readiness Assessment
**Business Process:** Pre-go-live final readiness check — confirming all validation, operational, and business readiness conditions are satisfied before the system is approved for GxP use
**URS Reference:** [All URS requirements — this is a comprehensive final check]
**Regulatory Basis:** GAMP5 Section 4 (Reporting Phase — system released only when all conditions met); EU Annex 11 Section 4; FDA §11.10(a)
**ALCOA+ Principle:** Complete — go-live readiness confirms that all validation activities are complete with no gaps before GxP data is created in the production system
**Risk Level:** Critical
**Performed By:** Business Process Owner, Lead Validator, and QA Manager jointly
**Test Data Required:** All completed validation documents; training records for all production users; approved operational SOPs; completed UAT-001 through UAT-006

#### Go-Live Readiness Checklist

**Validation Completeness:**
- [ ] IQ Protocol completed, approved, all deviations closed — Reference: _______________
- [ ] OQ Protocol completed, approved, all Critical and Major deviations closed — Reference: _______________
- [ ] UAT-001 through UAT-006 completed and approved — Reference: _______________
- [ ] Traceability Matrix complete — every URS requirement linked to a test result — Reference: _______________
- [ ] Validation Summary Report drafted and ready for final approval — Reference: _______________
- [ ] All Critical and Major deviations across IQ, OQ, and UAT are closed — Confirmed: Y / N

**User and Training Readiness:**
- [ ] All production users are identified and their training is complete — Training records on file: Y / N
- [ ] Training records confirm training was completed on the validated system version — Confirmed: Y / N
- [ ] Users have received and understood the approved SOPs for this system — Confirmed: Y / N
- [ ] System Administrator training is complete — Confirmed: Y / N

**Operational Readiness:**
- [ ] All operational SOPs governing use of the system are approved and in force — Confirmed: Y / N
- [ ] SOP for audit trail review is approved — Reference: _______________
- [ ] SOP for user account management is approved — Reference: _______________
- [ ] SOP for change control of this system is approved — Reference: _______________
- [ ] SOP for incident reporting related to this system is approved — Reference: _______________
- [ ] First periodic review date has been defined and documented — Date: _______________

**Support and Continuity Readiness:**
- [ ] Support process for post-go-live technical issues is in place and communicated to users — Confirmed: Y / N
- [ ] Supplier support contract is active — Confirmed: Y / N
- [ ] Backup has been tested and restoration confirmed (see IQ-008 and OQ-010) — Confirmed: Y / N
- [ ] Business continuity and disaster recovery plan is in place — Reference: _______________
- [ ] Fallback procedure (paper-based backup) for system unavailability is defined — Confirmed: Y / N

**Rollback Plan:**
- [ ] Rollback plan is documented in case go-live must be reverted — Reference: _______________
- [ ] Rollback criteria are defined — what would trigger a rollback decision — Confirmed: Y / N
- [ ] Rollback responsibilities are assigned — named individuals identified — Confirmed: Y / N

**Go-Live Approval:**
- [ ] Business Process Owner confirms readiness and approves go-live — Name: _______________ Date: _______________
- [ ] Lead Validator confirms validation package completeness — Name: _______________ Date: _______________
- [ ] QA Manager confirms compliance and approves go-live — Name: _______________ Date: _______________

**Evidence to Capture:** Completed and signed Go-Live Readiness Checklist (this document, Appendix UAT-007-A); Validation Summary Report (Appendix UAT-007-B); Training records for all production users (Appendix UAT-007-C).

**Business Acceptance Criteria:**
Every item on the Go-Live Readiness Checklist is confirmed complete. All three required signatories (Business Process Owner, Lead Validator, QA Manager) have approved go-live. The system is approved for GxP use.

**User Feedback:** _______________________________________________________________

**Deviation Reference:** ___________________

**Business Process Owner Sign-Off:** ___________________ Date: ___________

**Lead Validator Sign-Off:** __________________________ Date: ___________

**QA Manager Sign-Off:** _____________________________ Date: ___________

---

## UAT Deviation Record Template

Record all test step failures, usability issues, and unmet business acceptance criteria. Note that UAT may surface both technical failures (system defects — must be resolved) and usability issues (system works but is difficult to use — evaluated for impact).

| Deviation ID | Test ID | Step | Type | Description | GxP Impact | Root Cause | Resolution | Status | Closed By | Date |
|-------------|---------|------|------|-------------|------------|------------|------------|--------|-----------|------|
| DEV-UAT-001 | | | Technical / Usability | | | | | Open / Closed | | |
| DEV-UAT-002 | | | Technical / Usability | | | | | Open / Closed | | |

**Deviation Types:**
- **Technical** — The system does not behave as specified in the URS or OQ. Requires root cause analysis and a system fix or configuration change. Must be resolved and retested before go-live approval.
- **Usability** — The system works as specified but is difficult to use, unclear, or inconsistent with the SOP. Evaluated for business impact. May be accepted with a documented risk assessment or addressed in a future system update.

**Deviation Classification:**
- **Critical** — Directly impacts patient safety, product quality, or data integrity. Go-live must not proceed until resolved.
- **Major** — Impacts regulatory compliance or core business process. Must be resolved or formally risk-accepted with QA approval before go-live.
- **Minor** — Does not impact GxP compliance. May be addressed post-go-live with documented justification and agreed remediation timeline.

---

## UAT Summary and Sign-Off Template

### UAT Execution Summary

| Test ID | Test Title | Performed By (Role) | Test Date | Result | Deviation Ref |
|---------|------------|--------------------|-----------|----|---------------|
| UAT-001 | End-to-End Business Process Test | | | Pass / Fail / N/A | |
| UAT-002 | Data Entry Business Workflow Test | | | Pass / Fail / N/A | |
| UAT-003 | Approval Workflow Test | | | Pass / Fail / N/A | |
| UAT-004 | Report Generation Test | | | Pass / Fail / N/A | |
| UAT-005 | User Management Workflow Test | | | Pass / Fail / N/A | |
| UAT-006 | GxP Compliance Verification Test | | | Pass / Fail / N/A | |
| UAT-007 | Go-Live Readiness Assessment | | | Pass / Fail / N/A | |
| [UAT-008+] | [Additional URS-driven UAT tests] | | | | |

### Deviation Summary

| Total Deviations | Critical | Major — Technical | Major — Usability | Minor | Open | Closed |
|-----------------|----------|-------------------|-------------------|-------|------|--------|
| | | | | | | |

---

## Go-Live Recommendation

Based on the completed UAT execution summary and the outcome of UAT-007 Go-Live Readiness Assessment, the following go-live recommendation applies:

- [ ] **APPROVED FOR GO-LIVE** — All UAT tests passed; all Critical and Major deviations closed; UAT-007 Go-Live Readiness Checklist complete; all three signatories confirmed. System is approved for GxP production use effective [date].

- [ ] **CONDITIONAL APPROVAL** — No Critical deviations; outstanding Major deviations are documented and risk-accepted with QA approval; UAT-007 checklist complete with documented exceptions. System may proceed to go-live subject to completion of the conditions listed below. Conditions must be resolved within [timeframe] of go-live.

  **Conditions to be resolved:** _____________________________________________________

- [ ] **NOT APPROVED FOR GO-LIVE** — One or more Critical deviations remain open, or UAT-007 Go-Live Readiness Checklist has uncompleted mandatory items. System must NOT go live. The following items must be resolved before go-live can be reconsidered:

  **Blocking items:** _____________________________________________________

---

## UAT Completion Sign-Off

All signatories confirm that UAT was performed in accordance with this approved protocol by qualified, trained end users; that all results have been accurately recorded; that the stated go-live recommendation is an accurate reflection of the UAT outcomes; and that they formally accept (or reject) the system for GxP production use.

| Role | Printed Name | Signature | Date |
|------|-------------|-----------|------|
| Business Process Owner | | | |
| Lead Validator / Validation Engineer | | | |
| QA Manager | | | |
| System Owner (if different from Process Owner) | | | |

---

## AI Agent UAT Generation Instructions

---

### Step 1: Confirm IQ and OQ Completion
Before generating or presenting any UAT test script, confirm:
- The IQ protocol is completed and approved
- The OQ protocol is completed and approved
- All IQ and OQ Critical deviations are closed

If either is not approved, output: *"UAT cannot be initiated. IQ [IQ-XXXX-001] and OQ [OQ-XXXX-001] must both be completed and approved before UAT begins."*

### Step 2: Read Validator Profile
Apply regulatory citations from the confirmed validator profile:

| Market Selected | Apply to UAT Citations |
|-----------------|----------------------|
| USA / FDA | FDA §11.10(a)(b)(e); §11.50, §11.70; FDA Data Integrity Guidance 2018 |
| EU / EMA | EU Annex 11 Sections 4, 8, 9, 14; EMA Data Integrity Guidance |
| UK / MHRA | MHRA Annex 11; MHRA Data Integrity Guidance 2021 |
| Both | Include all citations from both sets |
| ALCOA+ | Always included for all UAT tests |
| GAMP5 | Always reference GAMP5 Section 4 (PQ/UAT Phase) and Section 8 |

### Step 3: Always Include Core UAT Tests
The following tests must be included in every UAT regardless of system type or GAMP5 category:

| Test ID | Justification for Mandatory Inclusion |
|---------|--------------------------------------|
| UAT-001 | Core business process test — every system has a primary business workflow that must be validated by end users |
| UAT-002 | Data entry is fundamental to all GxP systems — must be verified from the user's perspective |
| UAT-003 | Approval workflows are required for all GxP systems with review/approval steps — include if URS specifies approvals |
| UAT-004 | Report generation is a core GxP operational requirement — all GxP systems must produce usable reports |
| UAT-006 | GxP compliance verification — QA reviewer's confirmation that the system supports regulatory inspection readiness |
| UAT-007 | Go-live readiness assessment — always the final UAT test; cannot be skipped |

### Step 4: Add Conditional Tests

| Test ID | Condition for Inclusion |
|---------|------------------------|
| UAT-005 — User Management | Include if the URS specifies that user administration is performed by an internal System Administrator role (rather than being fully managed by the supplier) |
| UAT-003 — Approval Workflow | Include only if the URS specifies workflow-based approval steps or electronic signatures for GxP record approval |

### Step 5: Map URS Requirements to UAT Tests
- For every URS requirement that describes a business-facing function or workflow, create an additional UAT test using the standard UAT test script format starting from UAT-008
- Write all UAT test steps from the **end user's perspective** — describe what the user does, not what the system function does
- Use realistic business scenario language — write the test as if you are the user performing their actual job
- Record the URS requirement ID in the URS Reference field of every test
- Update the Traceability Matrix to link every new UAT test ID to its URS requirement

### Step 6: Write Steps from the User's Perspective
UAT test steps must be written differently from IQ and OQ steps:

| OQ Style (technical — NOT for UAT) | UAT Style (business — CORRECT for UAT) |
|------------------------------------|----------------------------------------|
| "Navigate to /admin/users and click POST /api/users" | "Log in as the System Administrator and open the user management area" |
| "Verify HTTP 200 response and confirm user_id is assigned" | "Confirm the new user account appears in the active user list" |
| "Assert audit_trail.event_type = 'USER_CREATED'" | "Navigate to the audit trail and confirm the account creation is recorded with your name and the time" |

### Step 7: Include Business Owner Sign-Off on Every Test
Every UAT test script must include:
- **Tested By (End User)** — the actual end user who performed the test
- **Business Approved By (Process Owner)** — the process owner's confirmation that the test outcome is acceptable
- **QA Reviewed By** — QA's independent review of the test result

### Step 8: Apply Regulations from Validator Profile
Regulatory citations in UAT tests must match the validator's confirmed profile. Do not cite EU Annex 11 for a FDA-only validator. Do not omit ALCOA+ (always applicable). Reference the Regulatory_Geography_Guide.md Section 6 lookup table for the correct citation set.

### Step 9: Output Complete UAT Protocol
Assemble the complete UAT protocol in this order:

1. UAT Protocol Header (populated from validator profile; IQ and OQ reference and approval dates confirmed)
2. UAT Prerequisite Checklist (IQ and OQ completion confirmed before populating)
3. Core UAT tests UAT-001 through UAT-006 (all applicable)
4. UAT-007 Go-Live Readiness Assessment (always last)
5. Additional URS-driven tests UAT-008 onwards (inserted before UAT-007)
6. UAT Deviation Record Template
7. UAT Execution Summary Table
8. Go-Live Recommendation (one of three outcomes)
9. UAT Completion Sign-Off (four roles)

---

*Document Version 1.0 | UAT Test Script Template | For use by CSV Validation AI Agent*
*Regulatory Basis: FDA 21 CFR Part 11 §11.10(a)(b)(e), §11.50, §11.70 | EU Annex 11 Sections 4, 8, 9, 14 | GAMP5 Sections 4, 8 | ALCOA+ All Principles*
*Cross-reference: IQ_Test_Script_Template.md | OQ_Test_Script_Template.md | URS_Review_Checklist.md | GAMP5_Reference.md | CrossReference_Matrix.md*
*Prerequisites: IQ_Test_Script_Template.md and OQ_Test_Script_Template.md must both be completed and approved before this UAT template is executed*
