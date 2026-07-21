---
Document: OQ Test Script Template
Purpose: Standard template for AI-generated Operational Qualification test scripts
Used By: CSV Validation AI Agent
Layer: Industry Standard Templates Layer
Version: 1.0
Regulatory Basis: FDA 21 CFR Part 11, EU Annex 11 Section 4, GAMP5 OQ Guidelines, ALCOA+ Principles
Prerequisite: IQ must be completed and approved before OQ begins
---

# Operational Qualification (OQ) Test Script Template
## AI-Generated Pharmaceutical GxP Computerised System Validation

---

## What is Operational Qualification?

OQ verifies that a computerised system operates correctly according to its approved specifications within defined operating ranges.

**OQ answers the question:** *"Does the system work as intended?"*

OQ typically verifies:
- System functions operate as specified in the URS
- User access controls work correctly and cannot be bypassed
- Audit trail captures all required GxP events with all required data elements
- Data entry validation enforces accuracy, completeness, and format requirements
- Electronic signatures function correctly (where applicable)
- Reports generate correctly and contain all required fields
- Error handling responds gracefully and logs exceptions
- System enforces all defined business rules and workflow sequences
- Interfaces transfer data correctly and handle errors (where applicable)
- Security functions operate correctly under both normal and adversarial conditions

**OQ is the SECOND formal test phase in the validation lifecycle.**
**OQ begins only after IQ is completed, approved, and all IQ Critical deviations are resolved.**
**OQ must PASS before UAT/PQ begins.**

**Key distinction from IQ:**
- IQ = *"Was the system installed correctly?"* — verifies installation against specification
- OQ = *"Does the system work correctly?"* — verifies function against operating requirements

**Regulatory basis for OQ:**
- FDA 21 CFR Part 11 §11.10(a) — Validation to ensure accuracy, reliability, and consistent intended performance
- EU Annex 11 Section 4 — Testing as validation evidence across the full lifecycle
- GAMP5 Section 4 (Project Phase — Testing) — OQ as the second formal test phase
- GAMP5 Section 8 (Testing Strategy) — OQ verifies system operates as specified across normal operating range and boundary conditions

---

## OQ Protocol Header Template

| Field | Content |
|-------|---------|
| Protocol Title | Operational Qualification Protocol |
| System Name | [SYSTEM NAME] |
| System Version | [VERSION — must match the IQ-verified installed version] |
| Protocol Number | OQ-[SYSTEM ID]-001 |
| Version | 1.0 |
| Status | Draft |
| Author | [NAME] \| [ROLE] \| [DATE] |
| Reviewer | [NAME] \| [ROLE] \| [DATE] |
| Approver | [NAME] \| [ROLE] \| [DATE] |
| Test Environment | [Production / Validation — specify which environment; must be the same environment as the IQ] |
| IQ Protocol Reference | IQ-[SYSTEM ID]-001 |
| IQ Approval Date | [DATE — IQ must be approved before this OQ begins] |
| Planned Test Date | [DATE] |
| Actual Test Date | [DATE — completed at execution] |
| Test Data Set Reference | [Reference to the approved test data set used for OQ execution] |
| URS Reference | [URS document number and version] |
| Traceability Matrix Reference | [RTM document number and version] |
| Regulatory Basis | [List all applicable regulations per validator profile] |

---

## OQ Prerequisite Checklist

The following items must be confirmed complete **before** OQ testing begins. If any item cannot be confirmed, OQ must not commence until the item is resolved.

- [ ] IQ Protocol is completed, approved, and signed by all required authorities
- [ ] All IQ Critical deviations are closed; any IQ Major deviations are risk-accepted with documented QA approval
- [ ] OQ Protocol is approved and signed before execution begins
- [ ] Test environment is confirmed stable and unmodified since IQ completion
- [ ] Test data set has been prepared, reviewed, and approved
- [ ] Test user accounts for each role have been created in the test environment
- [ ] All testers have completed required training and training records are confirmed on file
- [ ] Test scripts have been reviewed and approved by QA before execution
- [ ] Traceability Matrix has been updated to link all OQ test IDs to URS requirement references
- [ ] Risk Assessment has been reviewed and is current; risk levels assigned to each OQ test
- [ ] Any interfaces required for testing are confirmed operational or stubbed for testing purposes

---

## OQ Test Script Format

For each test section use this exact format. The format is identical for positive, negative, and boundary tests — the **Test Type** field distinguishes them.

### Test ID: OQ-[NUMBER]
**Test Title:** [Descriptive title]
**Test Objective:** [What this test verifies — one sentence, clearly testable]
**URS Reference:** [Unique URS requirement ID(s) this test verifies — e.g. URS-031, URS-032]
**Regulatory Basis:** [Specific FDA section / EU Annex 11 section / GAMP5 section]
**ALCOA+ Principle:** [The ALCOA+ principle(s) this test enforces]
**Risk Level:** [Critical / High / Medium / Low]
**Test Type:** [Positive — verifies correct behaviour / Negative — verifies incorrect input is rejected / Boundary — verifies behaviour at limits]
**Prerequisites:** [Specific conditions that must be in place before this test step begins]
**Test Data Required:** [Specific data values, credentials, or scenarios needed]

**Test Procedure:**

| Step | Action | Expected Result | Actual Result | Pass/Fail |
|------|--------|-----------------|---------------|-----------|
| 1 | | | | |
| 2 | | | | |

**Evidence to Capture:** [Specific screenshots, printouts, or records the tester must capture and attach as appendix evidence]

**ALCOA+ Verification:** [Explicit statement of how this test verifies the stated ALCOA+ principle]

**Deviation Reference:** ___________________

**Tested By:** _________________________ Date: ___________

**Reviewed By:** _______________________ Date: ___________

---

## OQ Test Scripts — Standard Tests

---

### Test ID: OQ-001
**Test Title:** User Authentication Testing — Positive, Negative, and Boundary
**Test Objective:** Verify that the user authentication mechanism correctly grants access to valid credentials, rejects invalid credentials, and enforces account lockout after the maximum number of failed attempts.
**URS Reference:** [URS Authentication Requirements — e.g. URS-031, URS-032, URS-033]
**Regulatory Basis:** FDA 21 CFR Part 11 §11.10(d) — Limit system access to authorised individuals; §11.10(g) — Authority checks; §11.300 — Controls for identification codes/passwords; EU Annex 11 Section 12
**ALCOA+ Principle:** Attributable — authentication is the mechanism that ensures every GxP action is traceable to an identified individual
**Risk Level:** Critical
**Test Type:** Positive / Negative / Boundary
**Prerequisites:** At least one active test user account exists; account lockout threshold is confirmed from IQ-004; test user account is currently unlocked
**Test Data Required:** Valid test username and correct password; valid test username and incorrect password; non-existent username; blank password; number of failed attempts equal to the lockout threshold

**Test Procedure:**

| Step | Action | Expected Result | Actual Result | Pass/Fail |
|------|--------|-----------------|---------------|-----------|
| 1 | **[POSITIVE]** Navigate to the system login screen. Enter a valid test username and the correct password. Click Login. | Login is successful. System grants access and displays the home screen or dashboard for the authenticated user. | | |
| 2 | Verify that the user's full name and assigned role are displayed on the screen after successful login. | The authenticated user's name and role are displayed as specified. No other user's identity is shown. | | |
| 3 | Log out. Navigate to the audit trail. Locate the login event for the test user. Verify the audit trail entry captures: username, timestamp, and action = "Login". | Audit trail entry present for the login event. Username and timestamp correctly recorded. | | |
| 4 | **[NEGATIVE]** Navigate to the login screen. Enter the valid test username and an incorrect password. Click Login. | Login is rejected. An error message is displayed indicating invalid credentials. The user is not granted access. The error message does not specify whether the username or password was incorrect. | | |
| 5 | **[NEGATIVE]** Navigate to the login screen. Enter a username that does not exist in the system. Enter any password. Click Login. | Login is rejected with an appropriate error message. The system does not confirm whether the username exists. | | |
| 6 | **[NEGATIVE]** Navigate to the login screen. Enter the valid test username. Leave the password field blank. Click Login. | Login is rejected. The system displays an error message requiring a password to be entered. | | |
| 7 | **[BOUNDARY]** Navigate to the login screen. Enter the valid test username with an incorrect password. Repeat this action until the number of failed attempts reaches [lockout threshold − 1]. Note: the account should NOT be locked yet. | Each failed attempt produces an invalid credentials message. Account remains accessible (not yet locked). | | |
| 8 | **[BOUNDARY]** Enter the valid test username with an incorrect password one additional time (this is the attempt equal to the lockout threshold). | Account is locked after this attempt. System displays a message indicating the account has been locked. | | |
| 9 | **[BOUNDARY]** Attempt to log in with the locked account using the correct password. | Login is rejected. System indicates the account is locked. Correct credentials do not grant access while the account is locked. | | |
| 10 | Using the administrator account, unlock the test user account. Verify the unlock action is captured in the audit trail. | Test user account is successfully unlocked. Audit trail records the unlock action with the administrator's username and timestamp. | | |
| 11 | Log in with the test user using the correct password. | Login is successful. Account is accessible after being unlocked by the administrator. | | |

**Evidence to Capture:** Screenshot of successful login with user identity displayed (Appendix OQ-001-A); screenshot of failed login rejection message (Appendix OQ-001-B); screenshot of account locked message (Appendix OQ-001-C); screenshot of audit trail login event (Appendix OQ-001-D).

**ALCOA+ Verification:** This test verifies Attributable — each login event is captured in the audit trail linked to the specific user who performed the action, confirming that GxP records created in this session can be attributed to an identified individual.

**Deviation Reference:** ___________________

**Tested By:** _________________________ Date: ___________

**Reviewed By:** _______________________ Date: ___________

---

### Test ID: OQ-002
**Test Title:** Role Based Access Control Testing
**Test Objective:** Verify that each defined user role has exactly the access permissions specified in the URS, that users cannot access functions above their assigned role, and that access denial events are captured in the audit trail.
**URS Reference:** [URS Access Control Requirements — e.g. URS-034, URS-035, URS-036]
**Regulatory Basis:** FDA 21 CFR Part 11 §11.10(d) — Limit access to authorised individuals; §11.10(g) — Authority checks to enforce permitted access; EU Annex 11 Section 12
**ALCOA+ Principle:** Attributable — role-based access ensures that GxP actions can only be performed by individuals authorised for those functions
**Risk Level:** Critical
**Test Type:** Positive / Negative
**Prerequisites:** Test accounts exist for each defined role (Administrator, Standard User, Read-Only User — adjust to match system roles defined in URS); role permissions matrix from the Configuration Specification is available
**Test Data Required:** Test account credentials for each defined role; list of functions permitted and prohibited for each role from the URS/Configuration Specification

**Test Procedure:**

| Step | Action | Expected Result | Actual Result | Pass/Fail |
|------|--------|-----------------|---------------|-----------|
| 1 | **[POSITIVE — Administrator role]** Log in as the test Administrator account. Navigate through all system functions. Verify that all functions listed as Administrator-accessible in the Configuration Specification are available and functional. | Administrator can access all functions specified as permitted for the Administrator role. | | |
| 2 | **[POSITIVE — Standard User role]** Log out. Log in as the test Standard User account. Navigate through all system functions specified as Standard User-accessible. Verify each function is available and functional. | Standard User can access all and only the functions specified as permitted for the Standard User role. | | |
| 3 | **[POSITIVE — Read-Only role]** Log out. Log in as the test Read-Only account. Verify the user can view records and data as specified. | Read-Only user can view specified data. All write functions (create, modify, delete) are inaccessible. | | |
| 4 | **[NEGATIVE]** While logged in as the Standard User, attempt to access a function that is restricted to Administrator role only (e.g. user account management, system configuration, audit trail deletion). | Access is denied. System displays an appropriate access denied message. The function is not accessible to the Standard User. | | |
| 5 | **[NEGATIVE]** While logged in as the Read-Only user, attempt to create a new record or modify an existing record. | Action is blocked. System displays an access denied or read-only restriction message. No record is created or modified. | | |
| 6 | Navigate to the audit trail while logged in as an Administrator. Locate the access denial events from Steps 4 and 5. | Audit trail entries present for access denial events. Each entry records: the user who attempted the access, the timestamp, the function attempted, and the denial outcome. | | |
| 7 | **[NEGATIVE — Cross-user data access]** While logged in as Standard User Account A, attempt to access records that belong exclusively to Standard User Account B (if the system enforces record-level access). | Access to records belonging to another user is denied (if the URS specifies record-level access controls). | | |

**Evidence to Capture:** Screenshots of Administrator role accessing permitted functions (Appendix OQ-002-A); screenshot of Standard User being denied access to a restricted function (Appendix OQ-002-B); screenshot of audit trail showing access denial events (Appendix OQ-002-C); screenshot of role permission configuration used as the reference (Appendix OQ-002-D).

**ALCOA+ Verification:** This test verifies Attributable — access controls ensure that every GxP action in the system is performed only by an individual with documented authorisation for that action, maintaining full traceability.

**Deviation Reference:** ___________________

**Tested By:** _________________________ Date: ___________

**Reviewed By:** _______________________ Date: ___________

---

### Test ID: OQ-003
**Test Title:** Audit Trail Functionality Testing
**Test Objective:** Verify that the audit trail correctly captures all required GxP data events with all required elements, that both original and new values are preserved on modification, that timestamps are accurate, and that audit trail entries cannot be modified or deleted by any user.
**URS Reference:** [URS Audit Trail Requirements — e.g. URS-041, URS-042, URS-043]
**Regulatory Basis:** FDA 21 CFR Part 11 §11.10(b) — Accurate and complete copies; §11.10(e) — Computer-generated, time-stamped audit trails; EU Annex 11 Section 9 — Audit trails for GxP-relevant data
**ALCOA+ Principle:** Attributable (user identity); Contemporaneous (timestamp at time of action); Original (prior value retained on change)
**Risk Level:** Critical
**Test Type:** Positive / Negative
**Prerequisites:** Audit trail confirmed enabled (IQ-005); test user accounts available; a GxP test record pre-created for modification and deletion testing; system clock NTP synchronisation confirmed (IQ-007)
**Test Data Required:** Test record with known values for modification; known original value and planned new value for the modification test; current system clock time noted before each test step

**Test Procedure:**

| Step | Action | Expected Result | Actual Result | Pass/Fail |
|------|--------|-----------------|---------------|-----------|
| 1 | **[CREATE EVENT]** Log in as a Standard User. Create a new GxP test record by entering known test values in all required fields. Note the exact time of creation. Save the record. | Record is saved successfully. | | |
| 2 | Navigate to the audit trail. Locate the creation event for the test record. Verify the audit trail entry contains: (a) username of the creating user, (b) system-generated timestamp, (c) action type = "Create" or equivalent, (d) record identifier. | Audit trail entry present with all four required elements. Timestamp matches the time noted in Step 1 within acceptable tolerance. | | |
| 3 | **[MODIFICATION EVENT]** Open the test record. Modify a GxP field — change a known value to a new known value. Note the original value and the new value. Note the exact time of modification. Save the record. | Record modification is saved. | | |
| 4 | Navigate to the audit trail. Locate the modification event for the test record. Verify the audit trail entry contains: (a) username, (b) timestamp matching modification time, (c) action type = "Modify", (d) field name, (e) original/prior value, (f) new value. | Audit trail entry present with all six required elements. Both original value and new value are visible and correct. | | |
| 5 | **[DELETION EVENT]** Delete the test record. Note the exact time of deletion. | Record is deleted from the active record view. | | |
| 6 | Navigate to the audit trail. Locate the deletion event. Verify: (a) username, (b) timestamp, (c) action type = "Delete", (d) record identifier. | Audit trail entry present for the deletion event. Deleted record's identifier is recorded in the audit trail. | | |
| 7 | **[NEGATIVE — Audit trail modification]** Attempt to edit an audit trail entry directly using the Standard User account. Attempt the same using the Administrator account. | Neither Standard User nor Administrator can edit an audit trail entry. System blocks the action or no edit function is available. | | |
| 8 | **[NEGATIVE — Audit trail deletion]** Attempt to delete an individual audit trail entry using any available account including Administrator. | Audit trail entries cannot be deleted by any user. System blocks the deletion attempt. | | |
| 9 | **[AUDIT TRAIL REVIEW FUNCTION]** Navigate to the audit trail review or reporting function. Apply a filter for the test user's actions over the period of this test. Generate a filtered audit trail report. | Audit trail reporting function works. Filtered results return only the test user's events. Report can be exported or printed. | | |
| 10 | **[TIMESTAMP ACCURACY]** Compare the timestamps recorded on audit trail entries in Steps 2, 4, and 6 to the times noted during test execution and to the current system clock. | All audit trail timestamps match the actual time of the corresponding action within the acceptable NTP tolerance (typically ≤ 1 second). | | |

**Evidence to Capture:** Screenshot of audit trail entry for creation event showing all required elements (Appendix OQ-003-A); screenshot of audit trail entry for modification event showing both original and new values (Appendix OQ-003-B); screenshot of audit trail entry for deletion event (Appendix OQ-003-C); screenshot confirming audit trail entry cannot be edited or deleted (Appendix OQ-003-D); screenshot of filtered audit trail report (Appendix OQ-003-E).

**ALCOA+ Verification:** This test directly verifies three ALCOA+ principles: Attributable (username on every entry), Contemporaneous (system timestamp at exact time of action), Original (prior value preserved alongside new value for every modification).

**Deviation Reference:** ___________________

**Tested By:** _________________________ Date: ___________

**Reviewed By:** _______________________ Date: ___________

---

### Test ID: OQ-004
**Test Title:** Data Entry and Validation Testing
**Test Objective:** Verify that the system correctly enforces all data entry validation rules specified in the URS — including mandatory fields, format validation, numeric range checks, date validation, and text length restrictions — and that invalid inputs are rejected with informative messages.
**URS Reference:** [URS Data Entry Requirements — e.g. URS-051, URS-052, URS-053]
**Regulatory Basis:** FDA 21 CFR Part 11 §11.10(a) — Validation for accuracy; §11.10(h) — Device checks for validity of data input; EU Annex 11 Section 6 — Accuracy checks for critical manual data entry
**ALCOA+ Principle:** Accurate — technical controls prevent inaccurate data from being saved; Complete — mandatory fields ensure no required data is omitted
**Risk Level:** High
**Test Type:** Positive / Negative / Boundary
**Prerequisites:** Test user account with data entry permissions available; test record form accessible; list of all URS-specified validation rules (mandatory fields, ranges, formats)
**Test Data Required:** Valid data set covering all required fields; invalid data set for each validation rule being tested; boundary values for numeric and date fields

**Test Procedure:**

| Step | Action | Expected Result | Actual Result | Pass/Fail |
|------|--------|-----------------|---------------|-----------|
| 1 | **[POSITIVE]** Navigate to a GxP data entry form. Enter valid data in all fields including all mandatory fields. Submit the form. | Form is accepted and saved without error. All data entered is stored correctly. | | |
| 2 | **[NEGATIVE — Mandatory field]** Navigate to the data entry form. Leave a mandatory field empty. Attempt to submit the form. | System rejects the submission. An error message identifies the specific mandatory field that is empty. The record is not saved. | | |
| 3 | Repeat Step 2 for each mandatory field defined in the URS. Each mandatory field must independently block submission when empty. | Each mandatory field independently enforces the mandatory requirement. All mandatory fields identified in the URS are confirmed enforced. | | |
| 4 | **[NEGATIVE — Numeric format]** In a numeric field, enter alphabetic text (e.g. "abc"). Attempt to submit. | System rejects the entry. An error message indicates a numeric value is required. The record is not saved with non-numeric content in a numeric field. | | |
| 5 | **[BOUNDARY — Numeric range — lower]** In a numeric field with a specified minimum value, enter a value equal to exactly the minimum. Submit. | Value at the minimum boundary is accepted and saved correctly. | | |
| 6 | **[BOUNDARY — Numeric range — below lower]** Enter a value one unit below the minimum. Attempt to submit. | System rejects the value. Error message indicates the value is below the acceptable minimum. | | |
| 7 | **[BOUNDARY — Numeric range — upper]** In a numeric field with a specified maximum value, enter a value equal to exactly the maximum. Submit. | Value at the maximum boundary is accepted and saved correctly. | | |
| 8 | **[BOUNDARY — Numeric range — above upper]** Enter a value one unit above the maximum. Attempt to submit. | System rejects the value. Error message indicates the value exceeds the acceptable maximum. | | |
| 9 | **[NEGATIVE — Date format]** In a date field, enter a date in an incorrect format (e.g. enter text or a format different from the system's required date format). Attempt to submit. | System rejects the invalid date format. Error message indicates the correct format required. | | |
| 10 | **[NEGATIVE — Future date (where prohibited)]** If the URS specifies that a date field cannot accept future dates, enter tomorrow's date. Attempt to submit. | System rejects the future date. Error message indicates future dates are not permitted for this field. | | |
| 11 | **[NEGATIVE — Text length]** In a text field with a maximum character limit, enter text that exceeds the specified maximum length. Attempt to submit. | System rejects the entry or truncates to the maximum. If the system truncates without warning, this is a potential deviation — user should be informed of the limit. | | |
| 12 | **[NEGATIVE — Special characters]** In a text field, enter special characters or SQL injection patterns (e.g. < > " ' ; --) where these are not permitted. Attempt to submit. | Special characters that are not permitted are rejected or sanitised. The application does not exhibit unexpected behaviour (e.g. SQL injection does not affect the database). | | |

**Evidence to Capture:** Screenshot of valid data accepted (Appendix OQ-004-A); screenshot of mandatory field enforcement error message (Appendix OQ-004-B); screenshot of numeric range validation rejection (Appendix OQ-004-C); screenshot of date format rejection (Appendix OQ-004-D); screenshot of text length restriction (Appendix OQ-004-E).

**ALCOA+ Verification:** This test verifies Accurate (data entry controls prevent incorrect values from being stored) and Complete (mandatory fields ensure all required GxP data is captured before a record can be saved).

**Deviation Reference:** ___________________

**Tested By:** _________________________ Date: ___________

**Reviewed By:** _______________________ Date: ___________

---

### Test ID: OQ-005
**Test Title:** Electronic Signature Testing
**Test Objective:** Verify that the electronic signature mechanism correctly captures all required signature elements, requires credential re-entry, permanently links the signature to the record, prevents post-signature modification, and rejects invalid signing attempts.
**URS Reference:** [URS Electronic Signature Requirements — e.g. URS-061, URS-062]
**Regulatory Basis:** FDA 21 CFR Part 11 §11.50 — Signature manifestations; §11.70 — Signature/record linking; §11.100 — General requirements; §11.200 — Signature components; EU Annex 11 Section 14
**ALCOA+ Principle:** Attributable (signature identifies the signatory); Contemporaneous (date and time of signing captured)
**Risk Level:** Critical
**Test Type:** Positive / Negative
**Applicability:** **Include this test only if the URS specifies that electronic signatures are used for GxP approvals.** If no e-signatures are required by the URS, mark this test as N/A and document the justification.
**Prerequisites:** Test record requiring signature approval available; test signer account with signature authority; incorrect password prepared for negative test
**Test Data Required:** Signer's username and correct password; signer's username and incorrect password for negative test

**Test Procedure:**

| Step | Action | Expected Result | Actual Result | Pass/Fail |
|------|--------|-----------------|---------------|-----------|
| 1 | **[POSITIVE]** Navigate to a GxP record requiring electronic signature approval. Initiate the signature action (e.g. click "Approve" or "Sign"). | Signature dialog or screen is displayed, prompting for credentials. | | |
| 2 | Enter the signer's correct username and password in the signature credential fields. Confirm the signature intent (e.g. click "Sign" or "Confirm"). | Signature is applied successfully. Record moves to the signed/approved state. | | |
| 3 | View the signature manifest on the signed record. Verify it displays: (a) signatory's printed full name, (b) date and time of signing (system-generated), (c) meaning of the signature (e.g. "Approved", "Reviewed", "Released"). | Signature manifest displays all three required elements. Date and time are system-generated, not manually entered. Signature meaning is the correct meaning for this signature event. | | |
| 4 | Navigate to the audit trail. Locate the signing event. Verify the audit trail captures: username, timestamp, and signature meaning. | Audit trail entry present for the signature event with all required elements. | | |
| 5 | **[NEGATIVE — Post-signature modification]** With the record in its signed state, attempt to edit a GxP data field on the signed record using the Standard User account. | System prevents modification of the signed record. Edit function is unavailable or blocked with an appropriate message. | | |
| 6 | **[NEGATIVE — Post-signature modification as Admin]** Attempt the same modification using the Administrator account. | System prevents modification by the Administrator as well. Signed records are locked regardless of user role. | | |
| 7 | **[NEGATIVE — Invalid credentials]** Navigate to another unsigned test record. Initiate the signature action. Enter the signer's correct username but an incorrect password. Attempt to sign. | Signature is rejected. System indicates invalid credentials. The record remains unsigned. | | |
| 8 | **[NEGATIVE — Cancelled signature]** Navigate to another unsigned test record. Initiate the signature action. Enter correct credentials but cancel the signature dialog before confirming. | Signature is not applied to the record. Record remains in its pre-signature state. No partial signature event appears in the audit trail. | | |
| 9 | **[NEGATIVE — Signature transfer]** Attempt to copy the signature from the signed record and apply it to a different, unsigned record (if technically possible via the UI). | System prevents the copying or transfer of an electronic signature between records. Each record requires an independent signature event with credential re-entry. | | |

**Evidence to Capture:** Screenshot of signature credential dialog (Appendix OQ-005-A); screenshot of signed record with complete signature manifest showing name, date/time, and meaning (Appendix OQ-005-B); screenshot of post-signature modification attempt being blocked (Appendix OQ-005-C); screenshot of invalid credential rejection during signing (Appendix OQ-005-D); screenshot of audit trail signature event (Appendix OQ-005-E).

**ALCOA+ Verification:** This test verifies Attributable (signature is uniquely linked to the identified signatory via credential re-entry) and Contemporaneous (signature timestamp is system-generated at the exact time of the signing action).

**Deviation Reference:** ___________________

**Tested By:** _________________________ Date: ___________

**Reviewed By:** _______________________ Date: ___________

---

### Test ID: OQ-006
**Test Title:** Report Generation Testing
**Test Objective:** Verify that the system generates reports that contain accurate and complete data, that all required identification elements are present on printed output, and that the displayed data matches the source data in the database.
**URS Reference:** [URS Report Requirements — e.g. URS-071, URS-072]
**Regulatory Basis:** FDA 21 CFR Part 11 §11.10(b) — Accurate and complete copies of records in human-readable form; EU Annex 11 Section 8 — Printouts must be identifiable and include date and time of printing
**ALCOA+ Principle:** Accurate (report data matches source); Complete (all required fields present); Legible (report is clear and unambiguous in printed form)
**Risk Level:** High
**Test Type:** Positive / Negative
**Prerequisites:** Known test data records pre-created in the system; report generation function accessible; printer or print-to-file capability available
**Test Data Required:** Known test records with known values for comparison against report output; date ranges covering the test records

**Test Procedure:**

| Step | Action | Expected Result | Actual Result | Pass/Fail |
|------|--------|-----------------|---------------|-----------|
| 1 | **[POSITIVE]** Navigate to the report generation function. Select a GxP report type (e.g. batch record report, audit trail report, results summary). Select a date range that includes the test records created for this OQ. Generate the report. | Report is generated without error. Report is displayed on screen. | | |
| 2 | For each data field visible in the report, compare the value to the corresponding value in the source record in the system. | Every data field in the report matches the source record value exactly. No truncation, rounding, or transformation that changes the meaning of the data. | | |
| 3 | Verify that the report includes all data fields required by the URS for this report type. | All required fields are present in the report. No required field is missing from the report output. | | |
| 4 | **[DATE RANGE FILTER]** Generate the same report type with a date range that excludes the test records. | Only records within the specified date range appear in the report. Test records outside the date range are not included. | | |
| 5 | **[USER FILTER]** If the report supports filtering by user, generate the report filtered by the test user account. | Only records associated with the specified user appear. Records from other users are not included. | | |
| 6 | **[EXPORT]** Export the report to the format specified in the URS (e.g. PDF, CSV, Excel). | Report exports successfully to the specified format. Exported file is not corrupted. Data in the exported file matches the on-screen report. | | |
| 7 | **[PRINTED OUTPUT]** Print the report (or print to PDF). Examine the printed output. Verify it includes: (a) system or application name, (b) report title, (c) date and time of report generation (system-generated), (d) page numbers on each page. | All four identification elements are present on every page of the printed output. Report is legible and unambiguous. | | |
| 8 | Compare the data on the printed report to the data displayed on the screen. | Printed report data matches the on-screen display exactly. No data is present on screen that is absent from the printout, and vice versa. | | |
| 9 | **[NEGATIVE — No results]** Generate the report with a date range for which no records exist. | System displays an appropriate "No results found" message or generates an empty report. System does not error or crash. | | |

**Evidence to Capture:** Screenshot of on-screen report showing all required fields (Appendix OQ-006-A); screenshot confirming report data matches source record (Appendix OQ-006-B); printed PDF of report showing all identification elements including system name, title, date/time, and page numbers (Appendix OQ-006-C); screenshot of filtered report output (Appendix OQ-006-D).

**ALCOA+ Verification:** This test verifies Accurate (report output faithfully represents the stored data), Complete (all required fields present, no data omitted), and Legible (printed output is clear, unambiguous, and fully identified).

**Deviation Reference:** ___________________

**Tested By:** _________________________ Date: ___________

**Reviewed By:** _______________________ Date: ___________

---

### Test ID: OQ-007
**Test Title:** Search and Record Retrieval Testing
**Test Objective:** Verify that the system's search and retrieval functions return correct, complete results for all supported search criteria, and handle edge cases (no results, large result sets) correctly.
**URS Reference:** [URS Search and Retrieval Requirements — e.g. URS-081]
**Regulatory Basis:** EU Annex 11 Section 7 — Data must remain accessible and retrievable; ALCOA+ Available
**ALCOA+ Principle:** Available — GxP data must be retrievable when needed, including for regulatory inspection
**Risk Level:** High
**Test Type:** Positive / Negative / Boundary
**Prerequisites:** Multiple known test records pre-created with distinct identifiers, dates, users, and statuses; known search values prepared for each search type
**Test Data Required:** Known record IDs, date ranges, usernames, and status values corresponding to the pre-created test records

**Test Procedure:**

| Step | Action | Expected Result | Actual Result | Pass/Fail |
|------|--------|-----------------|---------------|-----------|
| 1 | **[POSITIVE — Search by Record ID]** Navigate to the search function. Search by the record ID of a known test record. | The specific record is returned. No additional records are returned. Record details match the pre-created test data. | | |
| 2 | **[POSITIVE — Search by date range]** Search using a date range that encompasses exactly the test records created during this OQ. | All and only the records created within the specified date range are returned. | | |
| 3 | **[POSITIVE — Search by user]** Search for records associated with the test user account used during OQ. | All records created or modified by the specified test user are returned. Records from other users are not included. | | |
| 4 | **[POSITIVE — Search by status]** Search by record status (e.g. Draft, Approved, Archived) using a status that applies to the test records. | All records with the specified status are returned. Records with different statuses are excluded. | | |
| 5 | Verify that the search results display all required fields as specified in the URS (e.g. record ID, date, user, status, record description). | Search results include all URS-specified fields. No required field is absent from the results list. | | |
| 6 | **[NEGATIVE — No results]** Perform a search using criteria that do not match any existing records (e.g. a record ID that does not exist). | System returns a "No results found" message or an empty results list. System does not error or crash. | | |
| 7 | **[BOUNDARY — Large result set]** Perform a search that returns a large number of results (the largest available in the test data set). | System handles the large result set without error. Results are displayed correctly. Response time is within the performance specification. | | |

**Evidence to Capture:** Screenshot of search by Record ID returning the correct record (Appendix OQ-007-A); screenshot of date range search results (Appendix OQ-007-B); screenshot of "No results found" message (Appendix OQ-007-C).

**ALCOA+ Verification:** This test verifies Available — the system is capable of retrieving any GxP record promptly when needed, including during a regulatory inspection, confirming that stored data is genuinely accessible and not just stored.

**Deviation Reference:** ___________________

**Tested By:** _________________________ Date: ___________

**Reviewed By:** _______________________ Date: ___________

---

### Test ID: OQ-008
**Test Title:** Error Handling Testing
**Test Objective:** Verify that the system handles error conditions gracefully without data corruption, that error messages are informative and direct the user to corrective action, and that error events are captured in the system log.
**URS Reference:** [URS Error Handling Requirements — e.g. URS-091]
**Regulatory Basis:** FDA 21 CFR Part 11 §11.10(f) — Operational checks to enforce permitted sequencing; GAMP5 Section 8 (OQ: error handling tests)
**ALCOA+ Principle:** Accurate (errors do not introduce inaccurate data); Complete (error events are logged and not silently discarded)
**Risk Level:** High
**Test Type:** Negative / Boundary
**Prerequisites:** Test environment accessible; session timeout configured and interval known from IQ-004; test record in progress (partially completed) for session timeout test
**Test Data Required:** Partially completed form for session timeout test; credentials to reconnect after session timeout

**Test Procedure:**

| Step | Action | Expected Result | Actual Result | Pass/Fail |
|------|--------|-----------------|---------------|-----------|
| 1 | **[SESSION TIMEOUT]** Log in as a Standard User. Open a data entry form and partially complete it (enter data in some fields but do not save). Leave the session idle for the configured timeout duration plus 1 minute. | Session times out after the specified inactivity duration. System displays a session timeout message or returns to the login screen. The partially entered data that was not saved is not committed to the database. | | |
| 2 | Log back in. Navigate to the location of the partially completed form. | User can log back in successfully. Unsaved data from the timed-out session is not present in the system (unsaved data is correctly discarded). | | |
| 3 | **[INCOMPLETE FORM SUBMISSION]** Navigate to a mandatory multi-step form. Complete the first step but deliberately skip a required step. Attempt to submit. | System rejects the incomplete submission. A clear error message identifies which step or field is incomplete. The record is not saved in an incomplete state. | | |
| 4 | **[INFORMATIVE ERROR MESSAGE]** Trigger a system error condition (e.g. attempt to save a duplicate record if uniqueness is enforced). | System displays an error message that: (a) describes the problem clearly, (b) does not expose internal system details or database information to the user, (c) suggests corrective action where applicable. | | |
| 5 | Navigate to the system error log or audit trail. Verify that the error condition from Step 4 is recorded. | Error event is captured in the system error log or audit trail with timestamp and description. Error is not silently discarded. | | |
| 6 | **[DATA INTEGRITY AFTER ERROR]** After the error in Step 4, verify that the records in the system that were not being modified remain intact and uncorrupted. | Records that were not involved in the error-generating action are unchanged and fully intact. | | |

**Evidence to Capture:** Screenshot of session timeout message (Appendix OQ-008-A); screenshot of incomplete submission rejection with informative error message (Appendix OQ-008-B); screenshot of error event in system log (Appendix OQ-008-C).

**ALCOA+ Verification:** This test verifies Accurate (errors do not silently corrupt data) and Complete (error events are captured in the log, ensuring a complete record of system exceptions).

**Deviation Reference:** ___________________

**Tested By:** _________________________ Date: ___________

**Reviewed By:** _______________________ Date: ___________

---

### Test ID: OQ-009
**Test Title:** Password Management Testing
**Test Objective:** Verify that all password management controls operate correctly — including complexity enforcement, expiry, history, reset process, and that password changes are recorded in the audit trail.
**URS Reference:** [URS Password Requirements — e.g. URS-032, URS-033]
**Regulatory Basis:** FDA 21 CFR Part 11 §11.10(d); §11.300(a)(b)(d) — Controls for identification codes and passwords; EU Annex 11 Section 12
**ALCOA+ Principle:** Attributable — strong password controls ensure that the person who authenticated is the person who performed the GxP action
**Risk Level:** High
**Test Type:** Positive / Negative / Boundary
**Prerequisites:** Test user account available; password policy settings confirmed from IQ-004 (minimum length, complexity, expiry, history); administrator account available for reset testing
**Test Data Required:** A password that meets all complexity requirements; a password that fails each complexity rule individually; a recently used password (same as the current one) for history test

**Test Procedure:**

| Step | Action | Expected Result | Actual Result | Pass/Fail |
|------|--------|-----------------|---------------|-----------|
| 1 | **[POSITIVE — Complexity]** Attempt to change the test user's password to a new password that satisfies all complexity requirements (minimum length, uppercase, lowercase, numeric, special character). | Password change is accepted. New password is applied successfully. | | |
| 2 | **[NEGATIVE — Complexity — too short]** Attempt to set a password shorter than the minimum length. | System rejects the password. Error message states the minimum length requirement. | | |
| 3 | **[NEGATIVE — Complexity — missing character type]** Attempt to set a password that lacks one of the required character types (e.g. no uppercase, or no special character). Test each missing type separately. | Each non-compliant password is rejected with an error message describing the unmet complexity requirement. | | |
| 4 | **[NEGATIVE — Password history]** Attempt to set the test user's password to a value that was recently used (within the specified history restriction period). | System rejects the previously used password. Error message states that the password has been recently used and cannot be reused. | | |
| 5 | **[BOUNDARY — Password expiry]** If the test environment supports advancing the system date or expiry testing: confirm that a user account flagged as having an expired password is prompted to change password on next login. | Expired password forces a change at next login. User cannot access the system using an expired password without resetting it. | | |
| 6 | **[POSITIVE — Password reset]** As an Administrator, use the password reset function to reset the test user's password. Assign a temporary password. | Temporary password is set by the Administrator. | | |
| 7 | Log in as the test user using the temporary password. | System prompts the user to change the temporary password before accessing the system. User cannot access the system using the temporary password without changing it. | | |
| 8 | Navigate to the audit trail. Verify that the password change event (from Step 1) and the administrator-initiated reset (from Step 6) are captured. | Audit trail entries present for both password change events. Each entry shows the username of the person who performed the change, the timestamp, and the action type (Password Changed / Password Reset). Actual passwords are NOT visible in the audit trail. | | |

**Evidence to Capture:** Screenshot of successful compliant password change (Appendix OQ-009-A); screenshot of password complexity rejection message (Appendix OQ-009-B); screenshot of password history rejection message (Appendix OQ-009-C); screenshot of temporary password force-change prompt (Appendix OQ-009-D); screenshot of audit trail showing password change events (Appendix OQ-009-E).

**ALCOA+ Verification:** This test verifies Attributable — robust password controls ensure that only the authorised individual can authenticate using their credentials, maintaining the integrity of user attribution for all GxP actions.

**Deviation Reference:** ___________________

**Tested By:** _________________________ Date: ___________

**Reviewed By:** _______________________ Date: ___________

---

### Test ID: OQ-010
**Test Title:** Data Integrity Testing
**Test Objective:** Verify that the system enforces data integrity controls — including protection against unauthorised deletion, controlled modification with audit trail, backup completeness, data transfer integrity, and concurrent editing conflict resolution.
**URS Reference:** [URS Data Integrity Requirements — e.g. URS-041, URS-042, URS-071]
**Regulatory Basis:** FDA 21 CFR Part 11 §11.10(c) — Protection of records; EU Annex 11 Sections 5 and 7 — Data integrity and storage
**ALCOA+ Principle:** All nine ALCOA+ principles are implicated in data integrity testing; primary focus is Original, Complete, Accurate, and Enduring
**Risk Level:** Critical
**Test Type:** Positive / Negative
**Prerequisites:** Test records pre-created; backup system operational (confirmed in IQ-008); two concurrent test user sessions available for concurrent editing test
**Test Data Required:** Known test record for modification, deletion, and backup tests; two simultaneous sessions with the same test record for concurrent editing test

**Test Procedure:**

| Step | Action | Expected Result | Actual Result | Pass/Fail |
|------|--------|-----------------|---------------|-----------|
| 1 | **[DELETION PROTECTION]** As a Standard User, attempt to permanently delete a GxP record without going through the defined deletion or retirement workflow. | Deletion is prevented. The system either blocks direct deletion or requires the defined workflow (approval, reason for deletion). Record is not deleted without an audit trail entry. | | |
| 2 | **[DELETION AUDIT TRAIL]** If the system permits deletion through a workflow, execute the deletion workflow for a test record. Navigate to the audit trail and confirm the deletion is recorded with: username, timestamp, reason for deletion, and record identifier. | Audit trail captures the complete deletion event with all required elements. The deleted record's identity remains in the audit trail even though the record is no longer in the active record view. | | |
| 3 | **[ORIGINAL VALUE PRESERVATION]** Modify a GxP field in a test record. Navigate to the record history or audit trail. Verify the original value is visible alongside the new value. | Original value is preserved. Both original and new values are visible. The record cannot be saved in a way that overwrites the original without retaining it. | | |
| 4 | **[BACKUP COMPLETENESS]** Trigger a manual backup. After completion, navigate to the backup log. Confirm the backup log shows all GxP data directories were included and the backup completed successfully. | Backup log confirms all required data was included. Backup status = Success. No data directories are excluded from the backup scope. | | |
| 5 | **[DATA TRANSFER INTEGRITY]** If the system has an interface that transfers data to another system, initiate a data transfer with known test data. Retrieve the data from the receiving system and compare each transferred field to the source values. | All fields transferred correctly. No values are truncated, transposed, or altered during transfer. Transfer record count matches source record count. | | |
| 6 | **[CONCURRENT EDITING CONFLICT]** Open the same test record in two simultaneous user sessions (Session A and Session B). In Session A, modify a field and save. In Session B, attempt to modify the same field (using the state from before Session A's save) and save. | System detects the concurrent editing conflict. Session B either: (a) receives an error message indicating the record was modified by another user and prevents the save, or (b) the system implements a defined conflict resolution mechanism. The resolution is documented. No silent data overwrite occurs. | | |

**Evidence to Capture:** Screenshot of deletion prevention or deletion workflow requirement (Appendix OQ-010-A); screenshot of deletion audit trail entry (Appendix OQ-010-B); screenshot of original value preserved alongside new value (Appendix OQ-010-C); screenshot of backup log showing complete backup (Appendix OQ-010-D); screenshot of concurrent editing conflict resolution (Appendix OQ-010-E).

**ALCOA+ Verification:** This test addresses all ALCOA+ principles — Original (prior values preserved), Complete (deletions captured in audit trail), Accurate (data transfer without alteration), Enduring (backup confirms data can survive failures), Available (records can be retrieved after backup).

**Deviation Reference:** ___________________

**Tested By:** _________________________ Date: ___________

**Reviewed By:** _______________________ Date: ___________

---

### Test ID: OQ-011
**Test Title:** System Performance Testing
**Test Objective:** Verify that the system meets the performance requirements stated in the URS under normal operating load conditions, including login response, data save response, report generation, and search response times.
**URS Reference:** [URS Performance Requirements — e.g. URS-101, URS-102]
**Regulatory Basis:** GAMP5 Section 9 (URS must include quantified non-functional requirements); EU Annex 11 Section 4 (system must perform as intended)
**ALCOA+ Principle:** Available — system performance must be sufficient to support uninterrupted GxP operations; Consistent — performance must be repeatable and predictable
**Risk Level:** Medium
**Test Type:** Positive / Boundary
**Prerequisites:** Performance criteria quantified in the URS (e.g. login ≤ 3 seconds, save ≤ 2 seconds); stopwatch or equivalent timing tool; sufficient test data in the system to represent normal operating volume
**Test Data Required:** Representative data volume matching the URS-specified operational data volume; concurrent user count matching the URS maximum concurrent users specification

**Test Procedure:**

| Step | Action | Expected Result | Actual Result | Pass/Fail |
|------|--------|-----------------|---------------|-----------|
| 1 | **[LOGIN RESPONSE TIME]** From the login screen, enter valid credentials and click Login. Record the time from clicking Login to the home screen being fully displayed. Repeat three times and record each result. | All three login times are within the URS-specified maximum login response time. Record average and maximum. | | |
| 2 | **[RECORD SAVE RESPONSE TIME]** Open a data entry form. Complete all required fields with valid data. Click Save. Record the time from clicking Save to the confirmation of successful save. Repeat three times. | All three save times are within the URS-specified maximum save response time. | | |
| 3 | **[REPORT GENERATION TIME]** Generate a GxP report covering the full data set available in the test environment. Record the time from initiating report generation to the report being fully displayed. | Report generation time is within the URS-specified maximum. If no maximum is stated in the URS, flag as a Minor deviation — performance criteria should be defined. | | |
| 4 | **[SEARCH RESPONSE TIME]** Execute a search that returns a representative number of results. Record the time from submitting the search to results being fully displayed. | Search response time is within the URS-specified maximum. | | |
| 5 | **[CONCURRENT USER LOAD]** If test resources permit, simulate the maximum number of concurrent users specified in the URS by having multiple testers log in simultaneously. Each tester performs a data entry and save operation. Record any errors or performance degradation. | System remains stable under the specified maximum concurrent user load. No errors occur. Response times remain within the URS specification under concurrent load. | | |

**Evidence to Capture:** Table of recorded response times for each test step with pass/fail against URS criteria (Appendix OQ-011-A); screenshots of system performance under concurrent load test (Appendix OQ-011-B).

**ALCOA+ Verification:** This test verifies Available — system performance must be sufficient to make GxP data accessible without unacceptable delay during normal operations and regulatory inspections.

**Deviation Reference:** ___________________

**Tested By:** _________________________ Date: ___________

**Reviewed By:** _______________________ Date: ___________

---

### Test ID: OQ-012
**Test Title:** Interface Testing
**Test Objective:** Verify that all system interfaces correctly transfer data to and from connected systems, that data format and content are preserved during transfer, that interface errors are detected and generate alerts, and that interface activity is captured in the audit trail.
**URS Reference:** [URS Interface Requirements — e.g. URS-111, URS-112]
**Regulatory Basis:** FDA 21 CFR Part 11 §11.10(a) — Validation; §11.10(h) — Validity checks; GAMP5 Section 3 (Category 4 interface testing); GAMP5 Section 8 (IQ: interface installation; OQ: data transfer accuracy)
**ALCOA+ Principle:** Accurate (data transferred without alteration); Complete (all data transferred, no records lost); Consistent (interface operates the same way on every transfer)
**Risk Level:** High
**Applicability:** **Include this test only if the URS specifies interfaces with other systems.** If no interfaces exist, mark as N/A and document justification.
**Prerequisites:** Interface confirmed installed and connected (verified in IQ-007); receiving system available and accessible; known test data records with known values prepared for transfer
**Test Data Required:** Known test records with defined values to be transferred; expected values in the receiving system after transfer; interface error simulation method (if available)

**Test Procedure:**

| Step | Action | Expected Result | Actual Result | Pass/Fail |
|------|--------|-----------------|---------------|-----------|
| 1 | **[OUTBOUND DATA TRANSFER — POSITIVE]** Initiate an outbound data transfer of the known test records to the receiving system. Note the number of records transferred. | Transfer initiates without error. Interface log shows transfer started. | | |
| 2 | Upon transfer completion, confirm the transfer completed successfully in the interface log. Record the number of records reported as transferred. | Transfer completion status = Success. Number of records transferred matches the number of source records. | | |
| 3 | In the receiving system, locate the transferred records. For each transferred record, compare the field values in the receiving system to the original values in the source system. | Every field value in the receiving system exactly matches the corresponding source value. No truncation, transformation, or data loss has occurred. | | |
| 4 | **[INBOUND DATA — POSITIVE]** If the interface also receives data, send known test data from the connected system to this system. Verify the data is received and correctly stored. | Inbound data received and stored correctly. All field values match the sent data. Record count matches. | | |
| 5 | **[AUDIT TRAIL — INTERFACE]** Navigate to the audit trail or interface log. Verify that the outbound and inbound transfer events are captured with: timestamp, number of records, transfer status, and initiating user or system. | Interface events are captured in the audit trail or interface log with all required elements. | | |
| 6 | **[NEGATIVE — INTERFACE ERROR HANDLING]** Simulate an interface error (e.g. disconnect the receiving system, send a malformed record, or use the system's built-in error simulation if available). Initiate a transfer. | Transfer fails gracefully. System generates an error alert (e.g. email notification or error message to the administrator). Error is recorded in the interface log. Data that was not successfully transferred is not lost or corrupted. | | |
| 7 | **[RECOVERY — AFTER INTERFACE ERROR]** Restore the interface connection. Initiate a retry of the failed transfer. | Retry succeeds. Records that failed during Step 6 are transferred correctly. No duplicate records are created in the receiving system. | | |

**Evidence to Capture:** Screenshot of successful interface transfer completion log (Appendix OQ-012-A); screenshot of data comparison showing source values match transferred values in receiving system (Appendix OQ-012-B); screenshot of interface error alert generated during error simulation (Appendix OQ-012-C); screenshot of audit trail interface events (Appendix OQ-012-D).

**ALCOA+ Verification:** This test verifies Accurate (data is not altered during transfer), Complete (all records transferred without loss), and Consistent (interface behaves the same way on every transfer, with predictable error handling).

**Deviation Reference:** ___________________

**Tested By:** _________________________ Date: ___________

**Reviewed By:** _______________________ Date: ___________

---

## OQ Negative Testing Guide

Negative testing is a mandatory component of OQ. Regulatory authorities expect documented evidence that the system correctly rejects invalid inputs, enforces security controls, and protects data integrity under adversarial or erroneous conditions.

### Why Negative Testing Matters

FDA inspectors and EU national authority inspectors will specifically review OQ test scripts to confirm that:
- Security controls were tested for bypass resistance, not just tested for normal operation
- Data validation rules were tested for rejection of invalid inputs, not just acceptance of valid inputs
- Audit trail protection was tested by attempting to modify or delete entries
- Electronic signature controls were tested with incorrect credentials and cancellation scenarios

An OQ package that contains only positive tests (confirming the system works when used correctly) is considered incomplete by regulatory standards.

### Standard Negative Test Categories for Every OQ

| Category | What to Test | Regulatory Basis | Minimum Number of Negative Tests |
|----------|-------------|-----------------|----------------------------------|
| Authentication | Wrong credentials rejected; blank password rejected; non-existent username rejected | FDA §11.10(d), §11.300; EU Annex 11 Sec 12 | At least 3 per authentication mechanism |
| Authorisation | Restricted function access denied for lower-privilege role; access denial captured in audit trail | FDA §11.10(d)(g); EU Annex 11 Sec 12 | At least 1 per role boundary in the system |
| Data Validation | Invalid format rejected; out-of-range value rejected; mandatory field empty submission rejected | FDA §11.10(h); EU Annex 11 Sec 6 | At least 1 per validation rule in the URS |
| Audit Trail Protection | Audit trail entry cannot be edited; audit trail entry cannot be deleted | FDA §11.10(e); EU Annex 11 Sec 9 | At least 2: one edit attempt, one delete attempt |
| Electronic Signatures | Wrong password rejects signature; cancelled signature not applied; signature not transferable | FDA §11.70, §11.200; EU Annex 11 Sec 14 | At least 3: wrong password, cancel, and transfer attempt |
| Data Entry Boundaries | Below-minimum value rejected; above-maximum value rejected; future date rejected (if applicable) | FDA §11.10(h); EU Annex 11 Sec 6 | At least 2 per boundary (lower and upper) |

---

## OQ Traceability Section

Every OQ test must trace to at least one URS requirement. Complete this table as the OQ protocol is assembled. The Traceability Matrix must be updated with test results upon OQ completion.

| OQ Test ID | Test Title | URS Requirement Reference | Regulatory Basis | Test Result |
|-----------|------------|--------------------------|-----------------|-------------|
| OQ-001 | User Authentication Testing | [URS-0XX] | FDA §11.10(d)(g), §11.300; EU Annex 11 Sec 12 | |
| OQ-002 | Role Based Access Control Testing | [URS-0XX] | FDA §11.10(d)(g); EU Annex 11 Sec 12 | |
| OQ-003 | Audit Trail Functionality Testing | [URS-0XX] | FDA §11.10(b)(e); EU Annex 11 Sec 9 | |
| OQ-004 | Data Entry and Validation Testing | [URS-0XX] | FDA §11.10(a)(h); EU Annex 11 Sec 6 | |
| OQ-005 | Electronic Signature Testing | [URS-0XX] | FDA §11.50, §11.70, §11.100; EU Annex 11 Sec 14 | |
| OQ-006 | Report Generation Testing | [URS-0XX] | FDA §11.10(b); EU Annex 11 Sec 8 | |
| OQ-007 | Search and Record Retrieval Testing | [URS-0XX] | EU Annex 11 Sec 7; ALCOA+ Available | |
| OQ-008 | Error Handling Testing | [URS-0XX] | FDA §11.10(f); GAMP5 | |
| OQ-009 | Password Management Testing | [URS-0XX] | FDA §11.10(d), §11.300; EU Annex 11 Sec 12 | |
| OQ-010 | Data Integrity Testing | [URS-0XX] | FDA §11.10(c); EU Annex 11 Sec 5, 7 | |
| OQ-011 | System Performance Testing | [URS-0XX] | GAMP5 Sec 9; EU Annex 11 Sec 4 | |
| OQ-012 | Interface Testing | [URS-0XX] | FDA §11.10(a)(h); GAMP5 Sec 8 | |
| [OQ-013+] | [URS-driven additional tests] | [URS-0XX] | [Applicable regulation] | |

---

## OQ Deviation Record Template

Record all test step failures and discrepancies below. Each deviation must be assessed for impact, resolved, and approved before the OQ is closed.

| Deviation ID | Test ID | Step | Description of Discrepancy | GxP Impact Assessment | Root Cause | Proposed Resolution | Resolution Date | Status | Closed By | Close Date |
|-------------|---------|------|---------------------------|----------------------|------------|--------------------|--------------------|--------|-----------|------------|
| DEV-OQ-001 | | | | | | | | Open / Closed | | |
| DEV-OQ-002 | | | | | | | | Open / Closed | | |

**Deviation Classification:**
- **Critical** — Directly impacts patient safety, product quality, data integrity, or regulatory compliance. UAT cannot proceed until resolved. QA approval of resolution required.
- **Major** — Impacts validated function or regulatory requirement. Must be resolved before system release. QA review required.
- **Minor** — Does not directly impact GxP compliance. May be noted and addressed in next system update with documented risk acceptance.

---

## OQ Summary and Sign-Off Template

### OQ Execution Summary

| Test ID | Test Title | Test Type | Planned Date | Actual Date | Result | Deviation Ref |
|---------|------------|-----------|-------------|-------------|--------|---------------|
| OQ-001 | User Authentication Testing | Positive/Negative/Boundary | | | Pass / Fail / N/A | |
| OQ-002 | Role Based Access Control Testing | Positive/Negative | | | Pass / Fail / N/A | |
| OQ-003 | Audit Trail Functionality Testing | Positive/Negative | | | Pass / Fail / N/A | |
| OQ-004 | Data Entry and Validation Testing | Positive/Negative/Boundary | | | Pass / Fail / N/A | |
| OQ-005 | Electronic Signature Testing | Positive/Negative | | | Pass / Fail / N/A | |
| OQ-006 | Report Generation Testing | Positive/Negative | | | Pass / Fail / N/A | |
| OQ-007 | Search and Record Retrieval Testing | Positive/Negative/Boundary | | | Pass / Fail / N/A | |
| OQ-008 | Error Handling Testing | Negative/Boundary | | | Pass / Fail / N/A | |
| OQ-009 | Password Management Testing | Positive/Negative/Boundary | | | Pass / Fail / N/A | |
| OQ-010 | Data Integrity Testing | Positive/Negative | | | Pass / Fail / N/A | |
| OQ-011 | System Performance Testing | Positive/Boundary | | | Pass / Fail / N/A | |
| OQ-012 | Interface Testing | Positive/Negative | | | Pass / Fail / N/A | |
| [OQ-013+] | [Additional URS-driven tests] | | | | | |

### Deviation Summary

| Total Deviations Raised | Critical | Major | Minor | Open | Closed |
|------------------------|----------|-------|-------|------|--------|
| | | | | | |

### Overall OQ Result

- [ ] **PASS** — All applicable tests passed with no open deviations. System may proceed to UAT/PQ.
- [ ] **CONDITIONAL PASS** — No Critical deviations; all Major deviations documented and risk-accepted with QA approval. System may proceed to UAT/PQ subject to QA sign-off on this OQ report.
- [ ] **FAIL** — One or more Critical deviations remain open. System must NOT proceed to UAT/PQ. All Critical deviations must be resolved, retested, and the retest documented before OQ can be closed.

### OQ Completion Sign-Off

All signatories confirm that OQ testing was performed in accordance with this approved protocol, that all results have been accurately recorded at the time of testing, and that the stated OQ result is an accurate reflection of the testing outcomes.

| Role | Printed Name | Signature | Date |
|------|-------------|-----------|------|
| Lead Validator / Validation Engineer | | | |
| QA Reviewer | | | |
| System Owner (Process Owner) | | | |
| IT Representative | | | |

---

## AI Agent OQ Generation Instructions

---

### Step 1: Confirm IQ Completion
Before generating or executing any OQ test script, confirm:
- The IQ protocol for this system has been completed and approved
- All IQ Critical deviations are confirmed closed
- The IQ approval date is recorded in the OQ Protocol Header
- If IQ is not approved, output the message: *"OQ cannot be initiated. IQ protocol [IQ-XXXX-001] must be completed and approved before OQ begins. Please confirm IQ status."*

### Step 2: Read Validator Profile
Apply regulatory citations based on the confirmed validator profile (Section 0 of URS_Review_Checklist.md):

| Market Selected | Regulatory Citations to Include |
|-----------------|--------------------------------|
| USA / FDA | FDA §11.10(a)(b)(c)(d)(e)(f)(g)(h)(i)(j)(k); §11.50, §11.70, §11.100, §11.200, §11.300; FDA Data Integrity Guidance 2018 |
| EU / EMA | EU Annex 11 Sections 4, 6, 7, 8, 9, 12, 14, 15; EMA Data Integrity Guidance |
| UK / MHRA | MHRA Annex 11; MHRA Data Integrity Guidance 2021 |
| Both FDA + EU | Include all citations from both sets above; apply the stricter requirement where they differ |
| ALCOA+ | Always include for every test regardless of market selection |
| GAMP5 | Always reference GAMP5 Section 8 testing strategy for all OQ tests |

### Step 3: Always Include Core OQ Tests
The following tests must be included in every OQ regardless of system type, GAMP5 category, or URS content:

| Test ID | Test Title | Justification |
|---------|------------|---------------|
| OQ-001 | User Authentication | Every GxP system requires individual authentication; Critical for Attributable principle |
| OQ-002 | Role Based Access Control | Every GxP system requires access controls; Critical for Attributable principle |
| OQ-003 | Audit Trail Functionality | Every GxP system requires audit trail; Critical for Attributable, Contemporaneous, Original |
| OQ-004 | Data Entry Validation | Every GxP system with data entry requires validation; Critical for Accurate, Complete |
| OQ-008 | Error Handling | All systems must handle errors gracefully; High risk for data integrity |
| OQ-009 | Password Management | Required by FDA §11.300 and EU Annex 11 Sec 12 for all authenticated systems |
| OQ-010 | Data Integrity | Core data integrity controls are required by all applicable regulatory frameworks |

### Step 4: Add Conditional OQ Tests

| Test ID | Condition for Inclusion |
|---------|------------------------|
| OQ-005 — Electronic Signatures | Include ONLY if the URS explicitly specifies that electronic signatures are used for GxP record approvals |
| OQ-011 — Performance Testing | Include if the URS contains quantified performance requirements; flag as a URS gap (Minor) if no performance criteria are stated |
| OQ-012 — Interface Testing | Include ONLY if the URS identifies interfaces with one or more other systems |

### Step 5: Map URS Requirements to OQ Tests
- Review every URS functional requirement that is tagged for OQ verification in the URS Review Checklist (Sections 5–9)
- For each URS requirement, create a numbered OQ test using the standard test script format starting from OQ-013
- Assign a unique Test ID: OQ-013, OQ-014, etc. for URS-specific tests beyond the standard set
- Record the URS requirement ID in the URS Reference field of every test
- Update the Traceability Section to link every new test ID to its URS requirement

### Step 6: Always Include Negative Tests
For every positive test scenario in the OQ, include at least one corresponding negative test. Regulatory authorities consider an OQ without negative tests to be incomplete. Apply the Negative Testing Guide categories in the OQ Negative Testing Guide section.

### Step 7: Assign Risk Levels

| Risk Level | Criteria | Applicable OQ Tests |
|-----------|----------|---------------------|
| **Critical** | Direct impact on data integrity, patient safety, or regulatory record reliability | OQ-001 (Authentication), OQ-002 (RBAC), OQ-003 (Audit Trail), OQ-005 (E-Signatures), OQ-010 (Data Integrity) |
| **High** | Significant impact on regulatory compliance or validated function | OQ-004 (Data Entry), OQ-006 (Reports), OQ-007 (Retrieval), OQ-008 (Error Handling), OQ-009 (Passwords), OQ-012 (Interfaces) |
| **Medium** | Process or operational impact; not a direct regulatory requirement | OQ-011 (Performance) |
| **Low** | Administrative or informational; no direct GxP compliance impact | Any URS-specific tests for non-GxP-critical functions |

### Step 8: Output Complete OQ Protocol
Assemble the complete OQ protocol in this order:

1. OQ Protocol Header (populated from validator profile, system information, and IQ reference)
2. OQ Prerequisite Checklist (with IQ approval date confirmed)
3. Core OQ tests OQ-001 through OQ-010 (all applicable tests)
4. Conditional tests OQ-011 and OQ-012 (if applicable)
5. URS-driven additional tests OQ-013 onwards
6. OQ Negative Testing Guide (reference section — no modifications needed)
7. OQ Traceability Section (pre-populated with all test IDs; URS references filled from URS)
8. OQ Deviation Record Template
9. OQ Execution Summary Table (all test IDs pre-populated; results blank for tester)
10. OQ Completion Sign-Off

**Protocol approval note:** The completed OQ protocol must be reviewed and approved by QA before execution begins. The AI agent must include this requirement on the OQ protocol cover page.

---

*Document Version 1.0 | OQ Test Script Template | For use by CSV Validation AI Agent*
*Regulatory Basis: FDA 21 CFR Part 11 §11.10(a–k), §11.50–§11.300 | EU Annex 11 Sections 4, 6, 7, 8, 9, 12, 14 | GAMP5 Sections 4, 8 | ALCOA+ All Principles*
*Cross-reference: IQ_Test_Script_Template.md | URS_Review_Checklist.md | GAMP5_Reference.md | CrossReference_Matrix.md*
*Prerequisite: IQ_Test_Script_Template.md must be completed and approved before this OQ template is executed*
