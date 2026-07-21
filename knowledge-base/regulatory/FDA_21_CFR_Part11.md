---
Document: FDA 21 CFR Part 11 Reference Guide
Purpose: Regulatory knowledge source for CSV Validation AI Agent
Used By: ICA Context Studio Knowledge Base
Layer: Fixed Regulatory Layer
Version: 1.0
---

# FDA 21 CFR Part 11 — Electronic Records and Electronic Signatures

FDA 21 CFR Part 11 establishes the criteria under which the FDA considers electronic records and electronic signatures to be trustworthy, reliable, and equivalent to paper records and handwritten signatures. Compliance is mandatory for any computerised system used in pharmaceutical manufacturing, laboratory operations, clinical trials, or quality management that generates records subject to FDA oversight.

---

## Quick Reference Summary

| Section   | Title                    | Key Requirement                    |
|-----------|--------------------------|------------------------------------|
| 11.10(a)  | Validation               | Systems must be validated          |
| 11.10(b)  | Audit Trails             | Secure audit trails required       |
| 11.10(c)  | Record Protection        | Records must be protected          |
| 11.10(d)  | Access Controls          | System access must be controlled   |
| 11.10(e)  | Audit Trail Review       | Audit trails must be reviewed      |
| 11.10(f)  | Operational Checks       | Operational system checks required |
| 11.10(g)  | Authority Checks         | Authority checks required          |
| 11.10(i)  | Training                 | Training records required          |
| 11.10(j)  | Written Policies         | Written policies required          |
| 11.10(k)  | Document Controls        | Document controls required         |
| 11.50     | Signature Manifestations | E-signature requirements           |
| 11.70     | Signature Record Linking | Signatures linked to records       |

---

## Section 11.10(a): Validation

**Regulatory Requirement:**
Computerised systems used to create, modify, maintain, archive, retrieve, or transmit electronic records must be validated to ensure accuracy, reliability, consistent intended performance, and the ability to discern invalid or altered records.

**Validation Implication:**
The validation team must produce documented evidence — through a defined lifecycle of planning, testing, and review — that the system consistently performs its intended functions and that any deviation from expected behaviour is detected and recorded.

**Test Script Must Verify:**
- System performs all functions described in the URS accurately and consistently across repeated executions
- Invalid or corrupted records are detected and flagged by the system, not silently accepted
- The system behaves correctly after patches, upgrades, or configuration changes (re-validation evidence)

**Common Compliance Gaps:**
- Validation performed as a one-time activity with no change control process for subsequent updates
- Test scripts verify functionality but do not explicitly test for detection of invalid or altered records
- Validation documentation exists but is not linked to the specific system version in production

**ALCOA+ Connection:**
Addresses **Accurate** (validated system produces accurate records) and **Consistent** (system behaves the same way on every execution). Also underpins **Enduring** — records remain accurate over the validated system's lifetime.

**URS Must Include:**
- Explicit statement that the system will be validated prior to productive use
- Reference to the applicable Validation Plan or Validation Master Plan
- Definition of the validation approach (prospective, retrospective, or concurrent)
- Statement that re-validation will be performed following significant changes

---

## Section 11.10(b): Audit Trail Generation

**Regulatory Requirement:**
Systems must generate secure, computer-generated, time-stamped audit trails that independently record the date and time of operator entries and actions that create, modify, or delete electronic records. Record changes must not obscure previously recorded information. Audit trail documentation must be retained for a period at least as long as the records themselves.

**Validation Implication:**
The validation team must demonstrate that the audit trail is automatically generated without operator intervention, cannot be modified or deleted by any user (including administrators), and captures the full history of every record change including the original value, new value, timestamp, and user identity.

**Test Script Must Verify:**
- Creating, modifying, and deleting a record each generates an automatic audit trail entry with correct timestamp and user ID
- Attempting to edit or delete an audit trail entry is blocked and itself generates an audit trail event
- Original values are preserved and visible in the audit trail after a record is modified
- System clock is synchronised and tamper-resistant; timestamps cannot be manipulated by end users

**Common Compliance Gaps:**
- Audit trail captures the fact that a change occurred but does not record the before value, only the after value
- Administrators have the technical ability to delete or truncate audit trail records
- Audit trail is stored in the same table as the records, allowing a single database action to affect both
- Time zone is not recorded, creating ambiguity in global or multi-site deployments

**ALCOA+ Connection:**
Directly addresses **Attributable** (who made the change), **Legible** (human-readable audit entries), **Contemporaneous** (timestamp at the moment of action), and **Original** (before values preserved). Also supports **Traceable** — full history of every record is maintained.

**URS Must Include:**
- Requirement for automatic, system-generated audit trail without operator initiation
- Specification of all event types to be captured (create, modify, delete, login, logout, failed login)
- Requirement that original values are retained and visible after modification
- Requirement that audit trail records are tamper-proof and cannot be altered by any user role
- Audit trail retention period equal to or greater than the record retention period

---

## Section 11.10(c): Record Protection

**Regulatory Requirement:**
Procedures and controls must protect electronic records to enable their accurate and ready retrieval throughout the records retention period. Systems subject to this part must be capable of producing accurate and complete copies of records in both human-readable and electronic form suitable for inspection, review, and copying by the FDA.

**Validation Implication:**
The validation team must demonstrate that records cannot be lost, corrupted, or made inaccessible during the retention period, and that the system can produce complete, accurate, and legible copies on demand for regulatory inspection.

**Test Script Must Verify:**
- Records remain intact, accurate, and retrievable after system restarts, database maintenance, and simulated failure scenarios
- Export function produces a complete, accurate, human-readable copy of all records including audit trails
- Backup and restore procedures successfully recover all records without data loss or corruption
- Archived records can be retrieved and rendered legibly without requiring the original application version

**Common Compliance Gaps:**
- Backup procedures exist but are untested; restore capability has never been validated
- Records are exportable but the export excludes audit trail data, making it incomplete for FDA inspection
- Long-term archived records depend on proprietary software that may no longer be supported at time of retrieval
- No defined procedure for producing records during an FDA inspection

**ALCOA+ Connection:**
Directly addresses **Enduring** (records survive the full retention period), **Legible** (records remain human-readable), and **Complete** (all data including metadata and audit trails are preserved). Also supports **Available** — records must be readily accessible.

**URS Must Include:**
- Specification of record retention period aligned with applicable regulations
- Requirement for validated backup and recovery procedures with defined Recovery Time Objective (RTO)
- Requirement that records are exportable in both human-readable and machine-readable formats
- Statement that archived records remain retrievable without dependency on a specific software version

---

## Section 11.10(d): Access Controls

**Regulatory Requirement:**
Systems must limit access to authorised individuals only. Controls must ensure that only authorised individuals can use the system, electronically sign records, access the operation or computer system input or output devices, alter a record, or perform operations in question.

**Validation Implication:**
The validation team must demonstrate that the system enforces role-based access controls, that users can only perform actions their role permits, and that attempts to exceed role permissions are blocked and logged.

**Test Script Must Verify:**
- Users can only access functions and data permitted by their assigned role
- Attempting to perform an unauthorised action (e.g. approving a record without approval rights) is blocked with an appropriate error message
- User accounts are unique — no shared logins permitted
- Account provisioning and de-provisioning procedures are enforced; departed employees cannot log in

**Common Compliance Gaps:**
- Shared accounts or generic logins (e.g. "labuser") are in use, making records non-attributable
- Access rights are assigned broadly and never reviewed; users retain access to systems they no longer use
- Privileged administrator accounts have no access restrictions and are not subject to audit trail review
- Password policies are defined in SOPs but not technically enforced by the system

**ALCOA+ Connection:**
Directly addresses **Attributable** — every action must be traceable to a specific, identified individual. Shared accounts fundamentally break attributability and are a critical ALCOA+ failure.

**URS Must Include:**
- Requirement for unique user accounts — shared or generic logins must be explicitly prohibited
- Specification of role-based access control with defined roles and permissions matrix
- Authentication requirements: minimum password length, complexity, expiry, and lockout policy
- Requirement for periodic access rights review (at minimum annually)
- Requirement that access is revoked promptly upon role change or departure

---

## Section 11.10(e): Audit Trail Review

**Regulatory Requirement:**
Use of secure, computer-generated, time-stamped audit trails requires that audit trail documentation be reviewed by the organisation. The regulation requires that audit trail information be reviewed during the record review process, typically as part of routine quality oversight.

**Validation Implication:**
The validation team must demonstrate that there is a defined, documented process for reviewing audit trails at appropriate intervals, and that the system provides tools to support that review efficiently.

**Test Script Must Verify:**
- Audit trail records are presented in a searchable, filterable, human-readable format
- Authorised reviewers can generate audit trail reports filtered by user, date range, record type, or event type
- The system does not allow a record to be approved or closed without the reviewer having access to its full audit trail
- Audit trail review activities are themselves recorded (who reviewed, when)

**Common Compliance Gaps:**
- Audit trails are generated and stored but no defined process or schedule exists for reviewing them
- Audit trail review is performed manually by scrolling through raw log files rather than using a structured review tool
- There is no record of audit trail reviews having taken place — the review itself is undocumented
- Audit trail reports cannot be filtered, making meaningful review impractical for high-volume systems

**ALCOA+ Connection:**
Supports **Accurate** and **Consistent** — regular audit trail review is the mechanism by which the organisation verifies that records remain trustworthy over time. Also supports **Traceable** — the review process itself must be traceable.

**URS Must Include:**
- Requirement for a user-facing audit trail review interface with search and filter capability
- Ability to generate audit trail reports exportable for quality record keeping
- Statement that audit trail review will be incorporated into the batch record review or quality event process
- Requirement that audit trail review activities are documented

---

## Section 11.10(f): Operational System Checks

**Regulatory Requirement:**
Systems must use operational system checks to enforce permitted sequencing of steps and events as appropriate. This means the system must enforce that operations are performed in the correct order and prevent out-of-sequence actions.

**Validation Implication:**
The validation team must demonstrate that the system enforces defined workflows and that it is technically impossible (not merely procedurally prohibited) to bypass required steps or perform them out of sequence.

**Test Script Must Verify:**
- Attempting to approve a record before all required review steps are completed is blocked by the system
- Workflow states transition only in the defined direction; backward or skip transitions are prevented
- The system enforces mandatory data entry before allowing progression to the next workflow step
- Bypass attempts are logged in the audit trail

**Common Compliance Gaps:**
- Workflow sequence is defined in SOPs but the system does not technically enforce it — users can skip steps
- Mandatory fields are marked as required in the UI but can be bypassed through back-end data entry or API calls
- System allows record approval in the same session as record creation without requiring a separate approver
- No testing was performed to confirm that sequence enforcement works under all user roles

**ALCOA+ Connection:**
Addresses **Consistent** (operations always follow the same sequence) and **Complete** (all required steps are completed before a record is finalised). Also supports **Accurate** — ensuring data is reviewed before approval reduces the risk of inaccurate records being locked.

**URS Must Include:**
- Definition of the required workflow sequence for each critical process
- Requirement that the system technically enforces step sequencing — procedural controls alone are insufficient
- Requirement that mandatory fields are enforced at the system level, not only the UI level
- Statement that the same individual cannot be both creator and approver of the same record

---

## Section 11.10(g): Authority Checks

**Regulatory Requirement:**
Systems must use authority checks to ensure that only authorised individuals can use the system, electronically sign a record, access the operation or computer system input or output device, alter a record, or perform the operation at issue.

**Validation Implication:**
The validation team must demonstrate that authority (permission) checks are performed at the point of action — not just at login — so that even an authenticated user cannot perform actions beyond their authorised scope.

**Test Script Must Verify:**
- Authority checks are performed at the time of each sensitive action, not only at initial login
- A user whose role is changed mid-session cannot perform actions permitted under the previous role without re-authentication
- Attempting to electronically sign a record without signature authority is blocked
- Authority check failures are logged in the audit trail with the user ID and attempted action

**Common Compliance Gaps:**
- System checks authority at login only; session-level role changes or privilege escalation are not re-checked
- Authority to sign is granted to all authenticated users rather than a defined subset
- Authority checks are implemented in the application layer but can be bypassed via direct database access
- No testing demonstrates that authority checks function correctly for every sensitive operation

**ALCOA+ Connection:**
Directly reinforces **Attributable** — authority checks ensure that the person performing an action has the legitimately granted right to do so, making attribution meaningful and defensible.

**URS Must Include:**
- Requirement for authority checks at the point of each sensitive action (not only at login)
- Definition of which actions require explicit authority checks (signing, approving, deleting, modifying locked records)
- Requirement that authority checks are enforced at the application layer and cannot be bypassed
- Requirement that authority check failures are logged

---

## Section 11.10(i): Education and Training

**Regulatory Requirement:**
Persons who develop, maintain, or use electronic record and electronic signature systems must have the education, training, and experience to perform their assigned tasks. Training records must be maintained.

**Validation Implication:**
The validation team must demonstrate that all system users, administrators, and developers have received documented training appropriate to their role before using or administering the system in a live environment.

**Test Script Must Verify:**
- The system enforces or verifies training completion before granting access — or a formal process exists to verify training before account provisioning
- Training records are maintained and attributable (who was trained, on what, by whom, when)
- Retraining is triggered and documented following significant system changes
- The training curriculum covers regulatory requirements (21 CFR Part 11) in addition to system operation

**Common Compliance Gaps:**
- System access is granted before training is completed or documented
- Training records are stored separately from the system with no linkage between training completion and account activation
- Training covers system operation only; regulatory background and data integrity principles are not included
- No process exists to identify and retrain users when the system is significantly updated

**ALCOA+ Connection:**
Supports all ALCOA+ principles indirectly — trained users are the foundation of data integrity. Specifically supports **Accurate** (trained users make fewer errors) and **Attributable** (trained users understand their accountability for the records they create).

**URS Must Include:**
- Requirement that training must be completed and documented before system access is granted
- Specification of training curriculum scope: system operation, data integrity, and 21 CFR Part 11 awareness
- Requirement for training records to be maintained with user identity, date, curriculum, and trainer
- Requirement for retraining upon significant system changes or following a data integrity event

---

## Section 11.10(j): Written Policies

**Regulatory Requirement:**
Written policies must be established and adhered to that hold individuals accountable and responsible for actions initiated under their electronic signatures in order to deter record and signature falsification.

**Validation Implication:**
The validation team must confirm that written policies exist (SOPs), are formally approved, are accessible to users, and that users have acknowledged their accountability before being granted access to the system.

**Test Script Must Verify:**
- Users are required to acknowledge the electronic signature and data integrity policy before first access
- Acknowledgement of policies is recorded in the system or training record with date and user identity
- Policies are version-controlled and users are notified and required to re-acknowledge when policies are updated
- The policy explicitly states consequences for falsification of electronic records or signatures

**Common Compliance Gaps:**
- SOPs exist but there is no documented evidence that users have read and acknowledged them
- Policies are reviewed annually but users are not notified of changes or required to re-acknowledge
- The policy covers system use but does not explicitly address accountability for electronic signatures
- Policy acknowledgement is verbal or paper-based rather than electronically documented

**ALCOA+ Connection:**
Supports **Attributable** and **Accurate** — written policies establish the human accountability framework that underpins data integrity. Without acknowledged policies, individuals cannot be held responsible for their electronic actions.

**URS Must Include:**
- Requirement that users must acknowledge data integrity and e-signature policies before access is granted
- Requirement that policy acknowledgement is recorded electronically with timestamp and user identity
- Requirement for policy version control with re-acknowledgement process on update
- Reference to applicable SOPs governing electronic record creation and electronic signatures

---

## Section 11.10(k): Document Controls

**Regulatory Requirement:**
Controls must be in place over systems documentation including distribution, access, and use of documentation for system operation and maintenance procedures. Only authorised versions of documents are to be in use.

**Validation Implication:**
The validation team must demonstrate that all system documentation (user manuals, SOPs, configuration specifications, validation protocols) is version-controlled, access-controlled, and that only current approved versions are in use.

**Test Script Must Verify:**
- Validation documentation is stored in a controlled system with version history and approval workflow
- Superseded documents are archived and clearly marked as obsolete; they cannot be retrieved and used as current versions
- Distribution of controlled documents is tracked — recipients are identifiable
- Unauthorised modifications to controlled documents are prevented and any attempt is logged

**Common Compliance Gaps:**
- Validation documents are stored on shared network drives with no access controls or version tracking
- Multiple versions of the same document are in circulation without clear identification of the current approved version
- SOPs are updated without a formal change control process or re-approval
- Document controls apply to quality SOPs but not to system configuration specifications or validation protocols

**ALCOA+ Connection:**
Supports **Legible** (controlled documents are formatted and maintained for clarity), **Enduring** (document history is preserved), and **Consistent** (all users work from the same approved version).

**URS Must Include:**
- Requirement that all validation and system documentation is stored in a document management system with version control
- Requirement that only approved, current versions of procedures are accessible to users during operations
- Requirement that document change control includes impact assessment and re-approval
- Reference to the document management system or controlled document repository to be used

---

## Section 11.50: Signature Manifestations

**Regulatory Requirement:**
Electronic signatures must contain at minimum: the printed name of the signer, the date and time of signing, and the meaning of the signature (e.g. review, approval, responsibility, authorship). This information must be included in human-readable form on any display or printout of the electronic record.

**Validation Implication:**
The validation team must demonstrate that every electronic signature on every record presents the signer's full name, timestamp, and signature meaning in a clear, human-readable format both on-screen and in printed or exported copies.

**Test Script Must Verify:**
- Every electronic signature on a record displays: full printed name of signer, date and time of signing, and defined signature meaning
- Printed or exported copies of signed records include the complete signature manifestation — not just a signature reference or ID
- Signature meaning is drawn from a controlled vocabulary (review, approved, rejected, etc.) — free-text signature meaning is not permitted
- Signature manifestation is permanently associated with the record and cannot be separated from it

**Common Compliance Gaps:**
- Records display a signature indicator (e.g. a tick mark or user ID) but do not display the full printed name and timestamp
- Exported or printed records show that a signature exists but omit the signature manifestation details
- Signature meaning is free-text, allowing inconsistent or ambiguous meaning descriptions
- Date and time are displayed but the time zone is not shown, creating ambiguity

**ALCOA+ Connection:**
Directly addresses **Attributable** (printed name identifies the signer), **Contemporaneous** (date and time of signing), and **Legible** (manifestation must be human-readable). The signature meaning addresses **Accurate** — the record reflects what the signer intended to attest.

**URS Must Include:**
- Requirement that e-signatures display: full printed name, date and time (including time zone), and signature meaning
- Requirement that signature meanings are drawn from a system-defined controlled list
- Requirement that signature manifestations are included in all printed, exported, and archived copies of records
- Statement that signature manifestations are permanently bound to the record

---

## Section 11.70: Signature and Record Linking

**Regulatory Requirement:**
Electronic signatures and handwritten signatures executed to electronic records must be linked to their respective electronic records in a way that ensures the signatures cannot be excised, copied, or otherwise transferred to falsify an electronic record by ordinary means.

**Validation Implication:**
The validation team must demonstrate that electronic signatures are cryptographically or structurally bound to the specific record they were applied to, and that any tampering — including copying a signature from one record to another — is detectable and prevented.

**Test Script Must Verify:**
- Copying a signature record from one document and associating it with a different document is technically prevented or detectable
- Any modification to a signed record after signing renders the signature invalid or generates a data integrity alert
- Signed records cannot be edited without invalidating the existing signature and requiring re-signing
- The link between signature and record is preserved through the full archival period and survives system migration

**Common Compliance Gaps:**
- Signatures are stored as a separate database record linked by a foreign key only — database-level record manipulation can sever or swap the link
- Signed records can be modified after signing without the signature being invalidated
- No mechanism exists to detect that a signature has been applied to a record different from the one originally signed
- Signature-record linkage is not tested during system migration or archive restoration

**ALCOA+ Connection:**
Directly addresses **Original** (the signed record is the original and cannot be replaced with a falsified version), **Accurate** (the signature attests to the record as it existed at the time of signing), and **Enduring** (the link persists through archival and migration).

**URS Must Include:**
- Requirement that electronic signatures are technically bound to the specific record signed — relational key linkage alone is insufficient
- Requirement that any modification to a signed record invalidates the signature and requires re-signing with audit trail entry
- Requirement that signature-record integrity is verified during system migration and archive restoration testing
- Statement that the signature binding mechanism must withstand database-level manipulation attempts

---

## FDA 21 CFR Part 11 — URS Compliance Checklist

This checklist summarizes everything a URS must address to satisfy FDA 21 CFR Part 11.

### Validation Requirements
- [ ] URS states system will be validated prior to productive use
- [ ] URS defines the validation approach (prospective / retrospective / concurrent)
- [ ] URS references the applicable Validation Plan or Validation Master Plan
- [ ] URS states that re-validation will be performed following significant changes

### Audit Trail Requirements
- [ ] URS specifies requirement for automatic, system-generated audit trail
- [ ] URS defines all event types to be captured (create, modify, delete, login, logout, failed login)
- [ ] URS states that original values are retained and visible after modification
- [ ] URS states that audit trail records are tamper-proof and cannot be altered by any user role
- [ ] URS specifies audit trail retention period equal to or greater than record retention period

### Access Control Requirements
- [ ] URS prohibits shared or generic logins — unique user accounts required
- [ ] URS specifies role-based access control with defined roles and permissions
- [ ] URS defines authentication requirements: password length, complexity, expiry, and lockout policy
- [ ] URS requires periodic access rights review (at minimum annually)
- [ ] URS requires prompt access revocation upon role change or departure

### Data Integrity Requirements
- [ ] URS requires validated backup and recovery procedures with defined Recovery Time Objective (RTO)
- [ ] URS requires records to be exportable in both human-readable and machine-readable formats
- [ ] URS states that archived records remain retrievable without dependency on a specific software version
- [ ] URS specifies record retention period aligned with applicable regulations

### Electronic Signature Requirements
*(Complete only if system uses e-signatures)*
- [ ] URS states that electronic signatures will be used and defines their intended scope
- [ ] URS requires signature manifestation to include: printed name, date/time (with time zone), and meaning
- [ ] URS requires signature meanings to be drawn from a system-defined controlled list
- [ ] URS requires signatures to be technically bound to the specific record signed
- [ ] URS requires that modification of a signed record invalidates the signature and triggers re-signing
- [ ] URS addresses non-repudiation — the signer cannot deny having signed

### Training Requirements
- [ ] URS requires that training is completed and documented before system access is granted
- [ ] URS specifies training curriculum scope: system operation, data integrity, and 21 CFR Part 11 awareness
- [ ] URS requires training records to include user identity, date, curriculum, and trainer
- [ ] URS requires retraining upon significant system changes or following a data integrity event
