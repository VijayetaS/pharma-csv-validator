---
Document: IQ Test Script Template
Purpose: Standard template for AI-generated Installation Qualification test scripts
Used By: CSV Validation AI Agent
Layer: Industry Standard Templates Layer
Version: 1.0
Regulatory Basis: FDA 21 CFR Part 11 §11.10(a), EU Annex 11 Section 4, GAMP5 IQ Guidelines, ALCOA+ Principles
---

# Installation Qualification (IQ) Test Script Template
## AI-Generated Pharmaceutical GxP Computerised System Validation

---

## What is Installation Qualification?

IQ verifies that a computerised system has been installed correctly according to approved specifications.

**IQ answers the question:** *"Was the system installed as intended?"*

IQ typically verifies:
- Hardware components are present and match the approved specification
- Software version matches the specification exactly
- System configuration matches the approved baseline configuration document
- Security settings are correctly applied per the security specification
- Audit trail is correctly configured and active
- Network connections are established correctly and documented
- Supporting infrastructure (backup, UPS, physical environment) is verified

**IQ is the FIRST formal test phase in the validation lifecycle.**
**IQ must PASS before OQ begins.** No OQ testing may commence while any IQ Critical deviation remains open.

**Regulatory basis for IQ:**
- FDA 21 CFR Part 11 §11.10(a) — Validation to ensure accuracy, reliability, and consistent intended performance
- EU Annex 11 Section 4 — Validation evidence required for the entire system lifecycle
- GAMP5 Section 4 (Project Phase — Testing) — IQ as the first formal test phase
- GAMP5 Section 8 (Testing Strategy) — IQ confirms correct installation per specification

---

## IQ Protocol Header Template

| Field | Content |
|-------|---------|
| Protocol Title | Installation Qualification Protocol |
| System Name | [SYSTEM NAME] |
| System Version | [VERSION — must match the specification exactly] |
| Protocol Number | IQ-[SYSTEM ID]-001 |
| Version | 1.0 |
| Status | Draft |
| Author | [NAME] \| [ROLE] \| [DATE] |
| Reviewer | [NAME] \| [ROLE] \| [DATE] |
| Approver | [NAME] \| [ROLE] \| [DATE] |
| Installation Site | [SITE NAME AND ADDRESS] |
| Test Environment | [Production / Validation / UAT — specify which environment this IQ covers] |
| Planned Test Date | [DATE] |
| Actual Test Date | [DATE — completed at execution] |
| Regulatory Basis | [List all applicable regulations per validator profile: e.g. FDA 21 CFR Part 11; EU Annex 11; ALCOA+; GAMP5] |
| URS Reference | [URS document number and version] |
| Configuration Specification Reference | [Config Spec document number and version] |
| Supplier Assessment Reference | [Supplier assessment document number, if applicable] |

---

## IQ Prerequisite Checklist

The following items must be confirmed complete **before** IQ testing begins. If any item cannot be confirmed, testing must not commence until the item is resolved and the resolution is documented.

- [ ] IQ Protocol is approved and signed by all required authorities before execution begins
- [ ] Approved URS is available and accessible during testing
- [ ] Approved Configuration Specification is available for comparison during tests
- [ ] Vendor documentation package has been received and reviewed
- [ ] Test environment has been prepared and is ready for validation use
- [ ] All test equipment (if applicable) is calibrated and within calibration period
- [ ] All testers are trained and training records are on file before execution commences
- [ ] Change control record has been approved authorising the installation
- [ ] GxP Impact Assessment and Risk Assessment are complete and approved
- [ ] Previous test environment or legacy system data has been appropriately managed prior to installation
- [ ] Supplier assessment or QTA is in place (for Category 3/4/5 systems with third-party suppliers)

---

## IQ Test Script Sections

---

### Test ID: IQ-001
**Test Title:** Hardware Component Verification
**Test Objective:** Verify that all hardware components installed at the site match the approved hardware specification in type, model, quantity, and condition, and that serial numbers are recorded.
**Regulatory Basis:** GAMP5 Section 4 (Build and Configure Phase — installation per specification); EU Annex 11 Section 4 (validation documentation); GAMP5 Section 8 (IQ confirms correct installation)
**ALCOA+ Principle:** Attributable (installation record is traceable to the verified specification); Accurate (hardware matches specification without discrepancy)
**Risk Level:** High
**Prerequisites:** Hardware specification document approved; hardware physically installed; serial number labels visible

**Test Procedure:**

| Step | Action | Expected Result | Actual Result | Pass/Fail |
|------|--------|-----------------|---------------|-----------|
| 1 | Obtain the approved hardware specification document. Record document number and version. | Hardware specification document available; document number and version recorded | | |
| 2 | Physically inspect the server(s). Record manufacturer, model number, and serial number for each server unit. | Server manufacturer, model, and serial number match the hardware specification. All specified server components present. | | |
| 3 | Verify server RAM, storage capacity, and processor specification against the hardware specification. | RAM, storage, and processor meet or exceed the minimum specifications stated in the hardware specification document. | | |
| 4 | Inspect all network equipment (switches, routers, network cards). Record model and serial numbers. | Network equipment matches specification; all specified network components present. | | |
| 5 | Inspect all client workstations designated for GxP use. Record manufacturer, model, and serial number for each workstation. | Workstation specifications match the hardware specification. Number of workstations matches the specified quantity. | | |
| 6 | Inspect all peripheral devices specified (printers, barcode scanners, label printers, analytical instrument interfaces). Record model and serial numbers. | Peripheral devices present as specified; models and quantities match specification. | | |
| 7 | Verify Uninterruptible Power Supply (UPS) is installed and connected. Record model, rated capacity, and serial number. | UPS model and capacity meet specification; UPS is connected to the server and network equipment as specified. | | |
| 8 | Confirm that all hardware is physically connected as described in the installation documentation (rack layout diagram, cabling diagram, or equivalent). | Physical connections match the installation documentation. No unexpected connections or missing connections observed. | | |
| 9 | Photograph the installed hardware and label the photographs with date, location, and component description. Attach photographs to this protocol as evidence Appendix IQ-001-A. | Photographs taken and labelled; attached as IQ-001-A. | | |
| 10 | Record all serial numbers in the Hardware Installation Record (Appendix IQ-001-B). | All serial numbers recorded; Hardware Installation Record complete and signed. | | |

**Test Data Required:** Approved hardware specification document; hardware installation diagram or rack layout; blank Hardware Installation Record form.

**Evidence to Capture:** Photographs of installed hardware (Appendix IQ-001-A); completed Hardware Installation Record with all serial numbers (Appendix IQ-001-B); signed copy of hardware specification used as reference.

**Deviation Reference:** ___________________

**Tested By:** _________________________ Date: ___________

**Reviewed By:** _______________________ Date: ___________

---

### Test ID: IQ-002
**Test Title:** Software Version Verification
**Test Objective:** Verify that the software version installed on the system exactly matches the approved version specified in the URS and Configuration Specification, and that no unauthorised software is present.
**Regulatory Basis:** FDA 21 CFR Part 11 §11.10(a) — Validation of systems to ensure accuracy and consistent intended performance; EU Annex 11 Section 4 — Validation evidence; GAMP5 Section 4 (Build Phase — software installed to specification)
**ALCOA+ Principle:** Accurate (the installed system is exactly what was specified and validated); Consistent (system behaviour is consistent with a known, approved software version)
**Risk Level:** Critical
**Prerequisites:** Configuration Specification approved and available; system powered on and accessible; vendor release notes available for the specified version

**Test Procedure:**

| Step | Action | Expected Result | Actual Result | Pass/Fail |
|------|--------|-----------------|---------------|-----------|
| 1 | Navigate to the system's version information screen (e.g. Help > About, System Information, or equivalent). Record the displayed application name and version number. | Application name and version number displayed on screen. Version number recorded verbatim. | | |
| 2 | Compare the displayed version number against the version specified in the Configuration Specification and URS. | Displayed version number exactly matches the approved version in the specification. No discrepancy permitted. | | |
| 3 | Record the Operating System name, version, and patch level (e.g. Windows Server 2022 Version 21H2 Build 20348.XXX). | OS name, version, and patch level recorded. Must match the OS specification in the Configuration Specification. | | |
| 4 | If the system uses a database engine, navigate to the database version information and record the database product name and version. | Database product name and version recorded. Must match the database specification in the Configuration Specification. | | |
| 5 | If the system includes middleware or application server components, record their versions. | All middleware and application server component versions recorded. Each must match the specification. | | |
| 6 | Review the list of installed software on the server (e.g. via Control Panel > Programs, or equivalent system tool). Verify no unauthorised software is present on the GxP server. | No unauthorised software present. Only approved software components listed in the Configuration Specification are installed. | | |
| 7 | Verify that the software licence is valid for the installed version and the number of authorised users/seats. Record the licence reference or licence key identifier. | Valid licence confirmed for the installed version. Licence covers the required number of users. | | |
| 8 | Confirm that the installed version matches the version referenced in the supplier assessment documentation or qualification package. | Installed version is the same version that was assessed by the supplier assessment. If a different version is installed, raise a deviation. | | |

**Test Data Required:** Approved Configuration Specification (showing approved software version); URS (showing version requirement); supplier assessment documentation showing assessed version.

**Evidence to Capture:** Screenshot of application version information screen (Appendix IQ-002-A); screenshot of OS version information (Appendix IQ-002-B); screenshot of installed software list showing no unauthorised software (Appendix IQ-002-C).

**Deviation Reference:** ___________________

**Tested By:** _________________________ Date: ___________

**Reviewed By:** _______________________ Date: ___________

---

### Test ID: IQ-003
**Test Title:** System Configuration Verification
**Test Objective:** Verify that all system configuration parameters have been applied as specified in the approved Configuration Specification and that the configuration baseline is established and documented.
**Regulatory Basis:** FDA 21 CFR Part 11 §11.10(a) — Validation must cover system configuration; EU Annex 11 Section 10 — Configuration management; GAMP5 Section 6 (Configuration Specification as key document)
**ALCOA+ Principle:** Consistent (system behaves consistently because configuration is locked and documented); Accurate (configuration matches specification without deviation)
**Risk Level:** Critical
**Prerequisites:** Approved Configuration Specification available; system installed; access to configuration screens available to the tester

**Test Procedure:**

| Step | Action | Expected Result | Actual Result | Pass/Fail |
|------|--------|-----------------|---------------|-----------|
| 1 | Obtain the approved Configuration Specification. Record document number and version. | Configuration Specification available; document number and version recorded. | | |
| 2 | For each configuration parameter listed in the Configuration Specification, navigate to the corresponding system configuration screen and record the current value. | All configuration parameters accessible. Each parameter can be compared to the specification. | | |
| 3 | Compare each recorded configuration value to the approved value in the Configuration Specification. | Every configuration parameter matches the approved specification value. Any discrepancy is a deviation. | | |
| 4 | Verify that GxP-critical configuration parameters (audit trail scope, access control settings, data retention period, backup schedule) match the specification exactly. | All GxP-critical configuration parameters match specification. | | |
| 5 | Verify that configuration parameters that must be locked (e.g. audit trail enabled, date/time format, calculation methods) cannot be changed by standard users. Attempt to change a locked parameter as a standard user. | Locked configuration parameters cannot be modified by a standard user. System displays an error or restricts access. | | |
| 6 | Record the complete as-built configuration in the Configuration Baseline Record (Appendix IQ-003-A). The Configuration Baseline Record becomes the reference document for all future change control assessments. | Configuration Baseline Record complete with all parameter names, specified values, and verified actual values. | | |
| 7 | Confirm that the Configuration Baseline Record has been reviewed and will be approved by the IT Lead before IQ is closed. | Configuration Baseline Record reviewed; approval pending or complete. | | |

**Test Data Required:** Approved Configuration Specification (all parameters and approved values).

**Evidence to Capture:** Completed Configuration Baseline Record (Appendix IQ-003-A) showing all parameters with specification value vs actual value and pass/fail for each; screenshots of key configuration screens (Appendix IQ-003-B).

**Deviation Reference:** ___________________

**Tested By:** _________________________ Date: ___________

**Reviewed By:** _______________________ Date: ___________

---

### Test ID: IQ-004
**Test Title:** Security Configuration Verification
**Test Objective:** Verify that all security configuration settings have been correctly applied per the security specification, including password policy, account lockout, session timeout, user role structure, and network security settings.
**Regulatory Basis:** FDA 21 CFR Part 11 §11.10(d) — Limit system access to authorised individuals; §11.10(g) — Authority checks; §11.300 — Controls for identification codes/passwords; EU Annex 11 Section 12 — Physical and logical security
**ALCOA+ Principle:** Attributable — security controls ensure that every GxP action can be attributed to an identified, authorised individual
**Risk Level:** Critical
**Prerequisites:** Security specification or Configuration Specification security section approved; administrator access available to tester; security configuration screens accessible

**Test Procedure:**

| Step | Action | Expected Result | Actual Result | Pass/Fail |
|------|--------|-----------------|---------------|-----------|
| 1 | Navigate to the password policy configuration. Record the settings for: minimum password length, complexity requirements (uppercase, lowercase, numeric, special character), password expiry interval, and password reuse restriction. | Password policy settings match the specification: minimum length ≥ [specified value]; complexity requirements enforced; expiry ≤ [specified interval]; reuse restriction ≥ [specified number of previous passwords]. | | |
| 2 | Navigate to the account lockout configuration. Record: lockout threshold (number of failed attempts), lockout duration, and unlock procedure. | Account lockout threshold matches specification (e.g. locks after [X] failed attempts). Lockout duration or manual unlock procedure matches specification. | | |
| 3 | Navigate to the session timeout configuration. Record the inactivity timeout interval. | Session timeout matches specification (e.g. session locks after [X] minutes of inactivity). | | |
| 4 | Verify that all user roles defined in the Configuration Specification have been created in the system. List the roles and confirm each is present. | All specified user roles are present in the system. Role names match the specification. | | |
| 5 | Verify that the system administrator account is secured with a strong password that has been changed from any vendor default. Confirm the administrator password was set by an authorised individual. | Administrator account does not use a vendor default password. Password change is documented. | | |
| 6 | Verify that any vendor-supplied default or guest accounts that are not required for operation have been disabled or removed. List any default accounts found and their status. | No active default or guest accounts present that are not required. Any required default accounts are locked pending legitimate user assignment. | | |
| 7 | Verify that shared or generic accounts (e.g. "admin", "user", "analyst") are either not present or are explicitly prohibited from GxP activities. | No shared or generic accounts are available for GxP data entry or record creation. | | |
| 8 | Navigate to network security settings. Verify firewall rules are applied per the network security specification. Verify that only required ports are open. | Firewall configuration matches specification. Only specified ports are open. | | |
| 9 | If remote access is configured, verify that remote access requires encrypted connection (VPN or equivalent) and individual user authentication. | Remote access requires encrypted connection. Individual authentication is enforced for remote access — shared remote credentials are not permitted. | | |
| 10 | Verify that physical access to the server room or infrastructure location is restricted to authorised personnel. Confirm the access control mechanism (e.g. keycard, PIN, key) is functioning. | Physical access to server infrastructure is controlled. Access mechanism is functioning. Access list is documented. | | |

**Test Data Required:** Approved security specification or Configuration Specification security section showing all required security parameter values.

**Evidence to Capture:** Screenshots of password policy settings (Appendix IQ-004-A); screenshots of account lockout settings (Appendix IQ-004-B); screenshots of session timeout settings (Appendix IQ-004-C); list of configured user roles (Appendix IQ-004-D); confirmation of admin password change (statement in protocol, not the password itself).

**Deviation Reference:** ___________________

**Tested By:** _________________________ Date: ___________

**Reviewed By:** _______________________ Date: ___________

---

### Test ID: IQ-005
**Test Title:** Audit Trail Configuration Verification
**Test Objective:** Verify that the audit trail is enabled, correctly configured to capture all required GxP data elements, cannot be modified or deleted by any user, and that a test entry confirms correct capture of all required fields.
**Regulatory Basis:** FDA 21 CFR Part 11 §11.10(e) — Computer-generated, time-stamped audit trails; EU Annex 11 Section 9 — Audit trails for GxP-relevant data; GAMP5 Section 5 (Critical function — data integrity)
**ALCOA+ Principle:** Attributable (user identity captured); Contemporaneous (timestamp captured at time of action); Original (prior value retained on change)
**Risk Level:** Critical
**Prerequisites:** System installed and operational; administrator access to audit trail configuration; test user account available for performing a test data entry

**Test Procedure:**

| Step | Action | Expected Result | Actual Result | Pass/Fail |
|------|--------|-----------------|---------------|-----------|
| 1 | Navigate to the audit trail configuration in the system settings. Verify that audit trail is enabled (active). | Audit trail configuration screen accessible. Audit trail status shows as Enabled or Active. | | |
| 2 | Verify the audit trail is configured to capture: (a) user identity (username of the person who performed the action). | Audit trail configuration shows user identity capture is enabled. | | |
| 3 | Verify the audit trail is configured to capture: (b) timestamp (date and time of the action, system-generated). | Audit trail configuration shows automatic timestamp capture is enabled. | | |
| 4 | Verify the audit trail is configured to capture: (c) the action type (e.g. Create, Modify, Delete). | Audit trail configuration shows action type capture is enabled. | | |
| 5 | Verify the audit trail is configured to capture: (d) the field or record affected. | Audit trail configuration shows field/record identification is captured. | | |
| 6 | Verify the audit trail is configured to capture: (e) the previous value (before change) for modification events. | Audit trail configuration shows prior value capture is enabled for modification events. | | |
| 7 | Verify the audit trail is configured to capture: (f) the new value (after change) for modification events. | Audit trail configuration shows new value capture is enabled for modification events. | | |
| 8 | Using a test user account, create a test GxP record (e.g. enter a test data value in a GxP field). Immediately navigate to the audit trail and locate the creation event. | Audit trail entry for the test creation event is present. Entry shows: username, timestamp, action = "Create", record identifier, and entered value. | | |
| 9 | Using the same or another test user account, modify the test GxP record (change a value). Immediately navigate to the audit trail and locate the modification event. | Audit trail entry for the modification event is present. Entry shows: username, timestamp, action = "Modify", field name, prior value, and new value. | | |
| 10 | Attempt to edit or delete an audit trail entry as a standard user. Attempt the same as an administrator user. | Neither standard user nor administrator can modify or delete an audit trail entry. System prevents the action or the attempt is blocked. | | |
| 11 | Attempt to disable the audit trail as a standard user. Attempt the same as an administrator. | Standard user cannot disable the audit trail. Administrator action (if technically possible) is itself captured in the audit trail or in a separate security log. | | |
| 12 | Delete the test records created in Steps 8–9. Navigate to audit trail and confirm the deletion events are captured. | Deletion events appear in the audit trail with: username, timestamp, action = "Delete", and record identifier. Deleted records remain visible in the audit trail. | | |

**Test Data Required:** Test user account credentials; administrator account credentials; test data values for GxP record entry.

**Evidence to Capture:** Screenshot of audit trail configuration showing all fields enabled (Appendix IQ-005-A); screenshot of audit trail entries for the test creation event (Appendix IQ-005-B); screenshot of audit trail entries for the test modification event showing prior value and new value (Appendix IQ-005-C); screenshot of audit trail entries for the test deletion event (Appendix IQ-005-D); screenshot confirming audit trail entry cannot be deleted (Appendix IQ-005-E).

**Deviation Reference:** ___________________

**Tested By:** _________________________ Date: ___________

**Reviewed By:** _______________________ Date: ___________

---

### Test ID: IQ-006
**Test Title:** User Account Configuration Verification
**Test Objective:** Verify that initial user accounts are correctly configured per the Configuration Specification, that default vendor passwords have been changed, that test or demonstration accounts are not present in the production environment, and that the user account creation process is functional.
**Regulatory Basis:** FDA 21 CFR Part 11 §11.10(d) — Limit system access to authorised individuals; §11.10(g) — Authority checks to ensure only authorised individuals can use the system; EU Annex 11 Section 12 — Individual user accounts required
**ALCOA+ Principle:** Attributable — every GxP action must be traceable to an individual; individual accounts are the foundational control
**Risk Level:** Critical
**Prerequisites:** System installed; administrator access available; user role structure configured (verified in IQ-004); list of initial authorised users from the system owner

**Test Procedure:**

| Step | Action | Expected Result | Actual Result | Pass/Fail |
|------|--------|-----------------|---------------|-----------|
| 1 | Navigate to the user account management section. Generate a list of all currently active user accounts. Record the account names and roles. | Complete list of active user accounts obtained. | | |
| 2 | Compare the list of active accounts to the approved initial user account list from the System Owner. | Active accounts match the approved initial user account list. No accounts exist that are not on the approved list. | | |
| 3 | Confirm that the system administrator account (or equivalent privileged account) exists and is assigned to a named, identified individual — not a shared or generic identity. | Administrator account is assigned to a named individual. No shared or generic administrator account is active. | | |
| 4 | Confirm that all vendor-supplied demonstration, training, or test accounts have been removed or disabled before production go-live. | No vendor demonstration, training, or test accounts are active in the production environment. | | |
| 5 | Verify that each active user account is assigned to one of the approved user roles defined in the Configuration Specification. | Every active account has a single, defined role assignment consistent with the approved role structure. | | |
| 6 | Using the administrator account, create a new test user account (e.g. test.user.iq006). Assign it to a standard user role. Verify the account creation is reflected in the audit trail. | Test account created successfully. Account appears in the active user list. Audit trail records the account creation event with the administrator's identity and timestamp. | | |
| 7 | Verify that the newly created test account requires a password change on first login (or that an initial password was set per the approved password policy). Log in as the test user and confirm first-login password change prompt if applicable. | Test account prompts for password change on first login (if configured) OR initial password meets the password policy requirements. | | |
| 8 | Disable the test user account created in Step 6 using the administrator account. Verify the account is no longer able to log in. | Test account disabled successfully. Attempt to log in with the disabled account is rejected. Audit trail records the account deactivation. | | |
| 9 | Delete or permanently remove the test user account created in Step 6. Confirm removal. | Test user account removed. Account no longer appears in the active user list. | | |

**Test Data Required:** Approved initial user account list from System Owner; administrator account credentials; test user name for Step 6 (e.g. test.user.iq006).

**Evidence to Capture:** Screenshot of the full active user account list (Appendix IQ-006-A); screenshot confirming no vendor test accounts are present (Appendix IQ-006-B); screenshot of audit trail showing test account creation, deactivation, and deletion events (Appendix IQ-006-C).

**Deviation Reference:** ___________________

**Tested By:** _________________________ Date: ___________

**Reviewed By:** _______________________ Date: ___________

---

### Test ID: IQ-007
**Test Title:** Network Connectivity Verification
**Test Objective:** Verify that all network connections are established correctly, the system communicates with all dependent systems as specified, firewall rules are applied, and network documentation accurately reflects the as-installed state.
**Regulatory Basis:** EU Annex 11 Section 12 — Logical security requires correctly configured network; GAMP5 Section 4 (Build Phase — network configuration); GAMP5 Section 8 (IQ: interfaces correctly installed and network connectivity confirmed)
**ALCOA+ Principle:** Available (network connectivity is required for data to be accessible); Consistent (network configuration matches specification and is reproducible)
**Risk Level:** High
**Prerequisites:** System installed and powered on; network infrastructure in place; list of dependent systems and their IP addresses or hostnames; firewall rule specification available

**Test Procedure:**

| Step | Action | Expected Result | Actual Result | Pass/Fail |
|------|--------|-----------------|---------------|-----------|
| 1 | From the server, verify the network interface configuration (IP address, subnet mask, default gateway, DNS servers). Compare to the network specification. | Network interface configuration matches the network specification exactly. | | |
| 2 | Perform a connectivity test (ping or equivalent) from the server to the network gateway. Record the result. | Network gateway is reachable. Response time is within acceptable range. | | |
| 3 | For each system listed as an interface in the URS or Configuration Specification, perform a connectivity test from this system to the dependent system. Record the result for each. | All specified dependent systems are reachable. Connection to each system confirmed. | | |
| 4 | Verify that the firewall rules applied to the system only permit the ports and protocols specified in the network security specification. Confirm no additional ports are open beyond what is specified. | Only specified ports are open. No unspecified ports are accessible. | | |
| 5 | If remote access is configured (VPN, remote desktop, or equivalent), verify connectivity through the remote access mechanism from a test remote endpoint. | Remote access connection established through the approved mechanism. Connection requires authentication. | | |
| 6 | Verify that the system cannot be reached on prohibited ports or protocols (e.g. Telnet port 23, FTP port 21, if these are prohibited by the security specification). Attempt connection on a prohibited port. | Connection on prohibited port is refused or times out. Firewall blocking is confirmed. | | |
| 7 | Review the network diagram in the installation documentation. Confirm the as-installed network connections match the documented diagram. Record any discrepancies. | As-installed network connections match the network diagram. No undocumented connections are present. | | |
| 8 | Verify that the system clock is synchronised to the approved NTP (Network Time Protocol) server or equivalent time synchronisation source specified in the Configuration Specification. Record the NTP server address and confirm synchronisation is active. | NTP synchronisation is active. System clock is synchronised to the approved time source. Time difference between system and NTP server is within acceptable tolerance (typically ≤ 1 second). | | |

**Test Data Required:** Approved network specification showing IP configuration, gateway, DNS; list of dependent systems with IP addresses or hostnames; network diagram; firewall rule specification; NTP server address from Configuration Specification.

**Evidence to Capture:** Screenshot of server network interface configuration (Appendix IQ-007-A); screenshot or record of connectivity test results for each dependent system (Appendix IQ-007-B); screenshot confirming NTP synchronisation status (Appendix IQ-007-C); screenshot of firewall port scan confirming only specified ports are open (Appendix IQ-007-D).

**Deviation Reference:** ___________________

**Tested By:** _________________________ Date: ___________

**Reviewed By:** _______________________ Date: ___________

---

### Test ID: IQ-008
**Test Title:** Backup Configuration Verification
**Test Objective:** Verify that the backup system is correctly configured per the backup specification, that backups execute on schedule, that backup encryption is enabled, that backup notifications are configured, and that a manual backup can be triggered and produces a verifiable backup log.
**Regulatory Basis:** FDA 21 CFR Part 11 §11.10(c) — Protect records to enable accurate and ready retrieval throughout the retention period; EU Annex 11 Section 7 — Data stored securely; regular backups required; EU Annex 11 Section 16 — Business continuity
**ALCOA+ Principle:** Enduring — data must be preserved against hardware failure and loss; Available — data must be recoverable when needed
**Risk Level:** Critical
**Prerequisites:** Backup software installed and configured; backup destination (separate storage location) confirmed and accessible; backup specification approved and available

**Test Procedure:**

| Step | Action | Expected Result | Actual Result | Pass/Fail |
|------|--------|-----------------|---------------|-----------|
| 1 | Navigate to the backup configuration in the system or backup software. Record the backup scope (which data and directories are included in the backup). | Backup scope matches the specification. All GxP data directories and database are included. | | |
| 2 | Verify the backup schedule is configured per the specification. Record the scheduled backup frequency and execution time. | Backup schedule matches the specification (e.g. daily at [time]). Schedule is active and enabled. | | |
| 3 | Verify that the backup destination is a separate physical location from the primary server. Record the backup destination path or storage device identifier. | Backup destination is confirmed as separate from the primary server. Backup destination matches the specification. | | |
| 4 | Verify that backup encryption is enabled (if specified in the backup specification). Record the encryption method. | Backup encryption is enabled per specification. Encryption method recorded. | | |
| 5 | Verify that backup completion notifications are configured per the specification (e.g. email notification to system administrator on success or failure). | Backup notification is configured to the specified recipient(s). Notification triggers on both success and failure. | | |
| 6 | Trigger a manual backup using the administrator account. Record the start time. | Manual backup initiates without error. Backup process begins. | | |
| 7 | Upon backup completion, navigate to the backup log. Verify the log shows: start time, end time, backup scope, status (Success/Failure), and backup file size or record count. | Backup log entry present and complete. Status shows Success. Log entry includes start time, end time, scope, and file size or record count. | | |
| 8 | Verify that the backup file was created at the specified destination. Confirm the backup file exists and has a non-zero file size. | Backup file present at the specified destination. File size is greater than zero. | | |
| 9 | Verify the backup retention policy is configured to retain backup copies for the period specified in the backup specification (e.g. retain last 30 days of daily backups). | Backup retention policy matches specification. | | |

**Test Data Required:** Approved backup specification showing scope, schedule, destination, encryption, notification, and retention requirements; administrator account credentials for triggering manual backup.

**Evidence to Capture:** Screenshot of backup configuration showing scope, schedule, and destination (Appendix IQ-008-A); screenshot of backup log showing successful manual backup completion (Appendix IQ-008-B); screenshot confirming backup file exists at destination (Appendix IQ-008-C).

**Deviation Reference:** ___________________

**Tested By:** _________________________ Date: ___________

**Reviewed By:** _______________________ Date: ___________

---

### Test ID: IQ-009
**Test Title:** System Documentation Verification
**Test Objective:** Verify that all required documentation has been received from the supplier and is available for use during the validation lifecycle and operational life of the system.
**Regulatory Basis:** FDA 21 CFR Part 11 §11.10(k) — Written policies and documentation; GAMP5 Section 7 (Supplier Assessment — leveraging supplier documentation); GAMP5 Section 6 (IQ as validation documentation deliverable)
**ALCOA+ Principle:** Complete — the validation package must include all required documentation, not just test execution records
**Risk Level:** Medium
**Prerequisites:** System installation complete; supplier documentation package expected based on supplier agreement

**Test Procedure:**

| Step | Action | Expected Result | Actual Result | Pass/Fail |
|------|--------|-----------------|---------------|-----------|
| 1 | Verify that the vendor-supplied installation manual or installation guide has been received and is available. Record the document title and version. | Installation manual received. Document title and version recorded. | | |
| 2 | Verify that the vendor-supplied configuration guide or administration guide has been received and is available. Record the document title and version. | Configuration guide received. Document title and version recorded. | | |
| 3 | Verify that the vendor-supplied end-user manual or user guide has been received. Record the document title and version. | User manual received. Document title and version recorded. | | |
| 4 | Verify that vendor technical support contact information is available (support email, phone number, and portal access if applicable). | Support contact information available and accessible. | | |
| 5 | Verify that the software licence documentation is available. Confirm the licence covers the installed version and number of authorised users. Record the licence reference. | Licence documentation present. Licence scope confirmed as adequate for the installation. | | |
| 6 | Verify that the System Specification document (or equivalent: URS, Functional Specification, or vendor-supplied specification) is available and has been reviewed. | System specification document present and reviewed. Document number and version recorded. | | |
| 7 | Verify that the supplier's qualification documentation package (e.g. Vendor Validation Package, IQ/OQ evidence from supplier, Certificate of Conformance) has been received if required by the supplier assessment plan. | Supplier qualification documentation received (if required). Document titles and versions recorded. | | |
| 8 | Verify that the approved Validation Plan for this system is available and that this IQ protocol is consistent with the Validation Plan. | Validation Plan available. This IQ protocol reference is consistent with the Validation Plan. | | |
| 9 | Verify that the approved URS is available and version-controlled. Confirm this is the same version that was used to generate this IQ protocol. | URS available. Version matches the URS reference on the IQ protocol header. | | |

**Test Data Required:** Supplier documentation list from the supplier agreement or Statement of Work; expected documentation list from the supplier assessment.

**Evidence to Capture:** Completed documentation receipt checklist (Appendix IQ-009-A) listing all received documents with title, version, and date received; copies of key documents archived with the validation package.

**Deviation Reference:** ___________________

**Tested By:** _________________________ Date: ___________

**Reviewed By:** _______________________ Date: ___________

---

### Test ID: IQ-010
**Test Title:** Physical Environment Verification
**Test Objective:** Verify that the physical environment in which the system is installed meets the requirements for temperature control, humidity control, physical security, fire suppression, power protection, and access control for GxP server infrastructure.
**Regulatory Basis:** GAMP5 Section 4 (Build Phase — environment qualification); EU Annex 11 Section 12 — Physical security of system infrastructure; GAMP5 Section 3 (Category 1 Infrastructure — physical environment is part of infrastructure qualification)
**ALCOA+ Principle:** Enduring — physical environment must protect hardware from damage that could result in data loss; Attributable — physical access controls support individual accountability
**Risk Level:** High
**Prerequisites:** Server room or data centre accessible for physical inspection; facilities team available to confirm environment controls; access control records available

**Test Procedure:**

| Step | Action | Expected Result | Actual Result | Pass/Fail |
|------|--------|-----------------|---------------|-----------|
| 1 | Verify that temperature monitoring is in place in the server room. Record the current temperature reading and the acceptable temperature range specification. | Temperature monitoring is present and operational. Current temperature is within the specified acceptable range (typically 18–27°C for server environments). | | |
| 2 | Verify that humidity monitoring is in place. Record the current humidity reading and the acceptable humidity range specification. | Humidity monitoring is present and operational. Current humidity is within the specified acceptable range (typically 40–60% relative humidity for server environments). | | |
| 3 | Verify that the physical security mechanism controlling entry to the server room is operational. Record the type of access control (keycard, PIN pad, biometric, key). | Physical access control mechanism is operational. Only authorised personnel can enter the server room. | | |
| 4 | Obtain or confirm that an approved access list exists defining which individuals are authorised to enter the server room. Verify the access control system is set to only allow listed individuals. | Authorised access list exists and is approved. Access control is configured to enforce the access list. | | |
| 5 | Verify that fire suppression equipment is present in the server room and is within its service/inspection date. Record the equipment type and last inspection date. | Fire suppression equipment present. Inspection date is within the required service interval. | | |
| 6 | Verify that the UPS connected to the server infrastructure is operational and its battery is within acceptable health parameters (not expired or degraded). Confirm the UPS self-test result. | UPS is operational. UPS self-test passes. Battery health indicator shows acceptable status. | | |
| 7 | Verify that the server room does not have any water or leak risk that could affect the infrastructure (e.g. no water pipes directly overhead, no evidence of moisture or previous water ingress). | No water or moisture risk is observed. Server room environment is dry and protected from water ingress. | | |
| 8 | Confirm that the access log to the server room is being maintained (e.g. electronic log via keycard system, or manual sign-in log). Verify that a log entry would be created if access occurred now. | Access log is being maintained. Test access generates a log entry. | | |

**Test Data Required:** Environmental specification for the server room (temperature and humidity ranges); access control list; UPS model and battery health specification; fire suppression inspection record.

**Evidence to Capture:** Photograph of server room environment showing temperature and humidity monitors (Appendix IQ-010-A); photograph of physical access control mechanism (Appendix IQ-010-B); copy of authorised access list (Appendix IQ-010-C); fire suppression inspection record (Appendix IQ-010-D); UPS self-test result or health indicator screenshot (Appendix IQ-010-E).

**Deviation Reference:** ___________________

**Tested By:** _________________________ Date: ___________

**Reviewed By:** _______________________ Date: ___________

---

## IQ Deviation Record Template

Record all test step failures and discrepancies here. Every deviation must be resolved before the IQ is closed unless risk-accepted with documented QA approval.

| Deviation ID | Test ID | Step | Description of Discrepancy | GxP Impact | Proposed Resolution | Resolution Date | Status |
|-------------|---------|------|---------------------------|------------|--------------------|--------------------|--------|
| DEV-IQ-001 | | | | | | | Open / Closed |
| DEV-IQ-002 | | | | | | | Open / Closed |
| DEV-IQ-003 | | | | | | | Open / Closed |

**Deviation Classification:**
- **Critical** — Directly impacts patient safety, product quality, or data integrity. OQ cannot proceed until resolved. Requires QA approval of resolution.
- **Major** — Impacts regulatory compliance or validated state. Must be resolved before system release. Requires QA review.
- **Minor** — Does not directly impact GxP compliance. May be resolved in next revision cycle with documented justification.

---

## IQ Summary and Sign-Off Template

### IQ Execution Summary

| Test ID | Test Title | Planned Date | Actual Date | Result | Deviation Ref |
|---------|------------|-------------|-------------|--------|---------------|
| IQ-001 | Hardware Component Verification | | | Pass / Fail / N/A | |
| IQ-002 | Software Version Verification | | | Pass / Fail / N/A | |
| IQ-003 | System Configuration Verification | | | Pass / Fail / N/A | |
| IQ-004 | Security Configuration Verification | | | Pass / Fail / N/A | |
| IQ-005 | Audit Trail Configuration Verification | | | Pass / Fail / N/A | |
| IQ-006 | User Account Configuration Verification | | | Pass / Fail / N/A | |
| IQ-007 | Network Connectivity Verification | | | Pass / Fail / N/A | |
| IQ-008 | Backup Configuration Verification | | | Pass / Fail / N/A | |
| IQ-009 | System Documentation Verification | | | Pass / Fail / N/A | |
| IQ-010 | Physical Environment Verification | | | Pass / Fail / N/A | |
| [Additional IQ tests generated from URS] | | | | | |

### Deviation Summary

| Total Deviations Raised | Critical | Major | Minor | Open | Closed |
|------------------------|----------|-------|-------|------|--------|
| | | | | | |

### Overall IQ Result

- [ ] **PASS** — All tests passed with no open deviations. System may proceed to OQ.
- [ ] **CONDITIONAL PASS** — Minor deviations only; all deviations documented and risk-accepted with QA approval. System may proceed to OQ subject to QA approval of this IQ report.
- [ ] **FAIL** — One or more Critical or unresolved Major deviations remain open. System must NOT proceed to OQ until all Critical deviations are resolved and a re-test is performed.

### IQ Completion Sign-Off

All signatories confirm that IQ testing was performed in accordance with this approved protocol, that all results have been accurately recorded, and that the stated IQ result is an accurate reflection of the testing outcomes.

| Role | Printed Name | Signature | Date |
|------|-------------|-----------|------|
| Lead Validator / Validation Engineer | | | |
| IT Lead / System Administrator | | | |
| QA Reviewer | | | |
| System Owner (Process Owner) | | | |

---

## AI Agent IQ Generation Instructions

This section provides explicit step-by-step rules for the AI agent to follow when generating an IQ test script from a URS document and validator profile.

---

### Step 1: Read Validator Profile
- Identify all applicable regulations from the confirmed validator profile (Section 0 of URS_Review_Checklist.md)
- Note the target markets (FDA / EU / MHRA / PMDA / Other)
- Note the GAMP5 system category
- Note whether company SOPs have been uploaded; if so, incorporate SOP-specific steps where they differ from the standard template

### Step 2: Identify System Category from GAMP5 Classification
Apply IQ depth based on GAMP5 category:

| GAMP5 Category | IQ Approach |
|---------------|-------------|
| Category 1 — Infrastructure | Infrastructure qualification only: hardware spec, OS version, network config, physical environment, backup. Full IQ-001 through IQ-010 as applicable. |
| Category 2 — Non-configured | Basic installation verification: software version (IQ-002), documentation (IQ-009). Abbreviated IQ scope. |
| Category 3 — Configured | Full standard IQ: IQ-001 through IQ-010 as applicable. Configuration Specification verification (IQ-003) is especially important. |
| Category 4 — Configured + Custom Code | Full IQ-001 through IQ-010 plus: verify custom code is deployed to the specified version; verify interfaces are installed and connected (IQ-007 extended). |
| Category 5 — Custom Software | Full IQ-001 through IQ-010 plus: verify custom software version matches the build specification; verify all custom modules are deployed; verify integration with all specified systems. |

### Step 3: Map URS Requirements to IQ Tests
- Review each URS requirement tagged for IQ verification in the URS Review Checklist (Section 3)
- For each URS requirement requiring installation verification, generate a numbered IQ test using the standard IQ test script format
- Assign a unique test ID: IQ-[sequence number starting from 011 for URS-specific tests after the standard tests]
- Set the regulatory basis from the requirement's cited regulation
- Set the risk level from the URS GxP impact classification (Critical / High / Medium / Low)

### Step 4: Always Include These Standard IQ Tests
Regardless of system type, URS content, or GAMP5 category, the following IQ tests must always be included:

| Test ID | Test Title | Justification for Mandatory Inclusion |
|---------|------------|---------------------------------------|
| IQ-001 | Hardware Component Verification | Required to establish that the physical installation matches the specification; foundation for all other IQ tests |
| IQ-002 | Software Version Verification | **Critical** — wrong version invalidates the entire validation package; always required |
| IQ-003 | System Configuration Verification | Required to establish the configuration baseline; prerequisite for change control throughout the system lifecycle |
| IQ-004 | Security Configuration Verification | Required for FDA §11.10(d) and EU Annex 11 Section 12 compliance; always a Critical test |
| IQ-005 | Audit Trail Configuration Verification | Required for FDA §11.10(e) and EU Annex 11 Section 9 compliance; always a Critical test |
| IQ-008 | Backup Configuration Verification | Required for data protection throughout the retention period; FDA §11.10(c) and EU Annex 11 Section 7 |
| IQ-009 | System Documentation Verification | Required to confirm documentation package is complete; prerequisite for Traceability Matrix completion |

### Step 5: Add Regulation-Specific Tests

**If FDA market is selected:** Emphasise in IQ-004 the password controls required by §11.300; emphasise in IQ-005 the specific audit trail elements required by §11.10(e); ensure IQ-006 verifies compliance with §11.10(d)(g) authority checks.

**If EU market is selected:** Emphasise in IQ-005 the EU Annex 11 Section 9 audit trail review capability; include IQ-010 physical environment verification per EU Annex 11 Section 12 physical security requirements; include IQ-007 NTP synchronisation step per data integrity requirements.

**If MHRA (UK) market is selected:** Apply EU requirements above plus ensure IQ-005 includes verification that audit trail cannot be disabled by any user per MHRA 2021 guidance.

**If both FDA and EU/MHRA selected:** Include all tests from both sets above; no tests are excluded.

### Step 6: Assign Risk Levels to All Tests

| Risk Level | Criteria | Examples |
|-----------|----------|---------|
| **Critical** | Direct impact on patient safety, product quality, or GxP data integrity; failure blocks OQ | Audit trail configuration (IQ-005); software version (IQ-002); security configuration (IQ-004) |
| **High** | Significant impact on regulatory compliance; failure must be resolved before system release | Hardware verification (IQ-001); network connectivity (IQ-007); user accounts (IQ-006) |
| **Medium** | Impact on process or operational effectiveness; failure should be resolved but does not block release with documented justification | Documentation verification (IQ-009); physical environment (IQ-010) |
| **Low** | Administrative or informational; no direct regulatory impact | Peripheral device verification within IQ-001 |

### Step 7: Generate the Complete IQ Protocol
Assemble the complete IQ protocol in this order:

1. IQ Protocol Header (populated from validator profile and system information)
2. IQ Prerequisite Checklist
3. Standard IQ tests IQ-001 through IQ-010 (all applicable tests)
4. URS-specific IQ tests IQ-011 onwards (generated from URS requirements in Step 3)
5. IQ Deviation Record Template
6. IQ Execution Summary Table (all test IDs pre-populated; results blank for tester to complete)
7. IQ Completion Sign-Off

**Protocol approval note:** The completed IQ protocol must be reviewed and approved by the IT Lead and QA before any execution begins. The AI agent should flag this requirement in the generated protocol cover page.

---

*Document Version 1.0 | IQ Test Script Template | For use by CSV Validation AI Agent*
*Regulatory Basis: FDA 21 CFR Part 11 §11.10(a)(c)(d)(e)(g) | EU Annex 11 Sections 4, 7, 9, 12 | GAMP5 Sections 4, 6, 8 | ALCOA+ Principles*
*Cross-reference: URS_Review_Checklist.md | OQ_Test_Script_Template.md | GAMP5_Reference.md | CrossReference_Matrix.md*
