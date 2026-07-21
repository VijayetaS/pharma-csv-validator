---
Document: ALCOA+ Data Integrity Principles Reference Guide
Purpose: Data integrity knowledge for CSV Validation AI Agent
Used By: ICA Context Studio Knowledge Base
Layer: Fixed Regulatory Layer
Version: 1.0
Cross Reference: FDA 21 CFR Part 11, EU Annex 11
---

# ALCOA+ Data Integrity Principles
## Comprehensive Reference Guide for Pharmaceutical CSV Validation

---

## What is ALCOA+?

ALCOA+ is a set of data integrity principles used in pharmaceutical and life sciences industries to ensure that data generated during GxP activities is reliable, trustworthy, and fit for its intended purpose.

ALCOA was originally defined by the FDA. The + principles were added later to strengthen data integrity requirements.

ALCOA+ is not a standalone regulation but is referenced and enforced through:
- FDA 21 CFR Part 11
- EU Annex 11
- FDA Data Integrity Guidance 2018
- MHRA Data Integrity Guidance
- WHO Data Integrity Guidance

---

## Quick Reference Summary

| Principle       | Letter | Core Meaning                              | Primary Regulation  |
|-----------------|--------|-------------------------------------------|---------------------|
| Attributable    | A      | Know who did what and when                | FDA 11.10(d)(g)     |
| Legible         | L      | Data must be readable permanently         | EU Annex 11 Sec 8   |
| Contemporaneous | C      | Recorded at time of activity              | FDA 11.10(b)        |
| Original        | O      | First capture of data preserved           | EU Annex 11 Sec 7   |
| Accurate        | A      | Data reflects actual observation          | FDA 11.10(a)        |
| Complete        | +      | All data included, nothing omitted        | EU Annex 11 Sec 5   |
| Consistent      | +      | Consistent application of processes       | FDA 11.10(f)        |
| Enduring        | +      | Data preserved for required lifetime      | EU Annex 11 Sec 17  |
| Available       | +      | Data accessible when needed               | EU Annex 11 Sec 16  |

---

## Principle: A — Attributable

**Definition:**
Every piece of GxP data must be traceable to the person who created, modified, or reviewed it, and to the instrument or system that generated it. It must be possible to answer the question: who did this, and when?

**What It Means for Computerised Systems:**
Computerised systems must enforce individual user accounts — shared logins are prohibited for GxP activities. Every action that creates, modifies, or deletes a GxP record must be captured in an audit trail linked to the specific user account. Instrument interfaces must record the instrument ID alongside the data. Electronic signatures must be non-repudiable and permanently linked to the signed record.

**URS Requirements This Principle Implies:**
- [ ] System must enforce unique individual user accounts; shared accounts are not permitted for GxP activities
- [ ] All GxP data creation, modification, and deletion events must be captured in an audit trail that records the user identity
- [ ] Electronic signatures must be linked to the individual signatory and cannot be repudiated or transferred

**Test Script Verification Points:**
- Verify that login with a shared or generic account is blocked for GxP data entry functions
- Verify that the audit trail records the exact username for every data creation, modification, and deletion event
- Verify that instrument-generated data includes the instrument ID or unique identifier in the electronic record
- Verify that applying an electronic signature requires the signatory's own credentials and cannot be completed with another user's account

**Common Data Integrity Failures:**
- Shared login accounts used for analytical instruments (e.g., a single "lab" account used by all analysts)
- Audit trail records system actions but does not capture the individual user responsible
- Analysts log in for a colleague and enter data on their behalf without any record of the actual operator

**FDA 21 CFR Part 11 Reference:**
§11.10(d) — Limit system access to authorised individuals; §11.10(g) — Use of authority checks to ensure that only authorised individuals can use the system; §11.50 and §11.100 — Electronic signature uniqueness and non-repudiation requirements.

**EU Annex 11 Reference:**
Section 12 (Security) — Individual user accounts and role-based access controls; Section 9 (Audit Trails) — Audit trail must capture user identity for all GxP data changes; Section 14 (Electronic Signature) — Signatures must be unique to the individual.

**Audit Risk:**
FDA and MHRA inspectors will request a list of all system user accounts and check for shared or generic accounts. They will pull audit trail records and cross-reference entries against analyst worksheets to verify that the person logged in was the person who performed the activity. Inspectors will also check whether it is technically possible for one user to authenticate as another.

---

## Principle: L — Legible

**Definition:**
All GxP data must be recorded in a way that is permanent, clear, and readable — by a human — both at the time of recording and throughout the entire retention period. Data that cannot be read is data that cannot be used or inspected.

**What It Means for Computerised Systems:**
Electronic records must be stored in formats that remain readable without specialised or obsolete software. Printed outputs from GxP systems must be clear, unambiguous, and include all necessary identifying information. Archived data must be verified for readability periodically. Data stored in proprietary binary formats must have a migration and readability plan for the full retention period.

**URS Requirements This Principle Implies:**
- [ ] System must store data in formats that remain human-readable throughout the defined retention period
- [ ] Printed records must include all required identifying information and be legible without special equipment
- [ ] Archived data format and readability must be reviewed periodically to confirm continued accessibility

**Test Script Verification Points:**
- Verify that all printed reports include system name, report title, date and time of printing, page number, and record identifier
- Verify that electronic records can be viewed in a human-readable format without proprietary software unavailable to regulators
- Verify that archived records retrieved during testing are fully legible and complete
- Verify that the font size, formatting, and layout of printed GxP records meet minimum legibility standards

**Common Data Integrity Failures:**
- Records archived in a proprietary format that requires a now-discontinued software version to open
- Handwritten annotations on printed records are illegible or ambiguous
- Electronic records truncate field values in printed output, cutting off critical data

**FDA 21 CFR Part 11 Reference:**
§11.10(b) — The ability to generate accurate and complete copies of records in both human-readable and electronic form; §11.10(c) — Protection of records to enable accurate and ready retrieval.

**EU Annex 11 Reference:**
Section 8 (Printouts) — Printed records must be identifiable and legible; Section 17 (Archiving) — Archived data must remain readable and accessible throughout the retention period, with periodic readability verification.

**Audit Risk:**
Inspectors will request to see printed copies of GxP records and will check whether the printout includes all required fields and identifying information. They will also ask to retrieve records from the archive and verify they can be opened and read without special technical assistance. Archive readability test records will be reviewed to confirm periodic verification has been performed.

---

## Principle: C — Contemporaneous

**Definition:**
GxP data must be recorded at the time the activity is performed — not recalled from memory later, not pre-entered in anticipation of a result, and not entered retrospectively after the fact. The timestamp on the record must reflect the actual time of the activity.

**What It Means for Computerised Systems:**
Computerised systems must prevent backdating of records. System clocks must be synchronised to an authoritative time source (e.g., NTP server) and must be tamper-resistant. Timestamps must be generated by the system — not entered manually by users. It must not be possible for a user to change the system clock without a privileged, controlled, and logged administrative action.

**URS Requirements This Principle Implies:**
- [ ] System must generate timestamps automatically from a synchronised, tamper-resistant system clock
- [ ] Users must not be able to manually enter, modify, or backdate timestamps on GxP records
- [ ] System clock synchronisation source must be documented and the synchronisation verified during IQ

**Test Script Verification Points:**
- Verify that timestamps on GxP records are generated automatically by the system and cannot be manually entered or edited by the user
- Verify that the system clock is synchronised to a documented NTP or equivalent time source
- Verify that any attempt to modify the system clock requires administrator-level access and is captured in the audit trail
- Verify that the time difference between the system clock and the reference time source is within the defined acceptable tolerance

**Common Data Integrity Failures:**
- System allows users to manually type a date and time when entering a result, enabling backdating
- System clock is not synchronised; drifts significantly over time, creating inaccurate timestamps
- Workstation clocks set manually by local IT without a synchronised time source policy

**FDA 21 CFR Part 11 Reference:**
§11.10(b) — Accurate and complete copies of records including time-stamps; §11.10(e) — Computer-generated, time-stamped audit trails for operator actions.

**EU Annex 11 Reference:**
Section 9 (Audit Trails) — Audit trail must include timestamps for all data changes; Section 4 (Validation) — System must be validated to ensure timestamps are accurate and tamper-resistant.

**Audit Risk:**
Inspectors will compare the timestamps on GxP records with analyst worksheets, equipment logs, and laboratory notebooks to verify that electronic entries were made contemporaneously. They will check the system clock synchronisation configuration and may request evidence of the NTP server setup. Systems without clock synchronisation controls are a common observation in FDA warning letters.

---

## Principle: O — Original

**Definition:**
The first recorded value of a piece of GxP data is the original record and must be preserved. If data is subsequently corrected or modified, both the original value and the corrected value must be retained. Original data may never be deleted, overwritten, or hidden.

**What It Means for Computerised Systems:**
Electronic systems must retain the original data entry when a correction is made. The correction must be stored alongside the original, with the user, timestamp, and reason for the change captured in the audit trail. Raw instrument data files (e.g., chromatographic raw data) must be retained in their original, unprocessed form. Exporting data to a different format (e.g., from a system to a spreadsheet) does not create a new original — the system record remains the original.

**URS Requirements This Principle Implies:**
- [ ] System must preserve the original value of any GxP data field when a correction is made; the original must never be overwritten
- [ ] Raw data generated by interfaced instruments must be retained in original, unprocessed form
- [ ] Data migration activities must preserve original data values and include validation to confirm no data was altered during migration

**Test Script Verification Points:**
- Verify that editing a GxP data field retains the original value in the audit trail alongside the new value
- Verify that the original value is visible and retrievable from the audit trail at any time after the correction
- Verify that bulk deletion of original records is not possible without a controlled, logged, and approved process
- Verify that raw instrument data files are stored in a read-only or write-protected location that prevents modification

**Common Data Integrity Failures:**
- System allows users to overwrite original data with no retention of the prior value
- Chromatographic raw data files stored in locations accessible to analysts who can modify or delete them
- Data exported to Excel for review; original electronic record deleted; Excel file treated as the original record

**FDA 21 CFR Part 11 Reference:**
§11.10(e) — Audit trails that capture the original and modified values for electronic records; §11.10(c) — Protection of records to enable accurate retrieval throughout the retention period.

**EU Annex 11 Reference:**
Section 5 (Data) — Original data must be retained; data must not be deleted or overwritten without a controlled process; Section 7 (Data Storage) — Stored data must be protected against modification.

**Audit Risk:**
Inspectors will specifically test whether original data values can be retrieved after a correction. They will attempt to locate raw data files and check whether they are stored in a protected, tamper-evident location. Any system where a corrected value replaces the original without a trace is likely to result in a data integrity observation or warning letter.

---

## Principle: A — Accurate

**Definition:**
GxP data must be an accurate and truthful reflection of the observation, measurement, or activity it represents. Data must not be altered, manipulated, falsified, or recorded selectively to achieve a desired outcome.

**What It Means for Computerised Systems:**
Computerised systems must include technical controls that minimise the opportunity for inaccurate data entry and that make deliberate data manipulation detectable. Instruments must be calibrated and validated. Data entry fields must include range checks and format validation. The system must make it technically difficult, not merely procedurally discouraged, to enter false data.

**URS Requirements This Principle Implies:**
- [ ] System must implement data entry validation including range checks, format checks, and mandatory field controls for GxP-critical data
- [ ] Interfaced instruments must be calibrated and the calibration status must be verified before data from those instruments is accepted
- [ ] System must make selective data deletion (e.g., deleting out-of-specification results) technically impossible without a controlled, logged process

**Test Script Verification Points:**
- Verify that entry of a value outside the defined acceptable range is rejected or flagged with a warning that prevents uncontrolled acceptance
- Verify that mandatory fields cannot be bypassed — the system must not allow saving of a GxP record with required fields empty
- Verify that the system rejects or warns when a connected instrument has an expired calibration status
- Verify that out-of-specification results cannot be deleted without triggering a documented deviation workflow

**Common Data Integrity Failures:**
- Out-of-specification results deleted before investigation is completed — never appearing in the system record
- Analysts manually override system range checks by claiming results are "known exceptions" with no formal approval
- Instrument calibration status not checked by the system before accepting data from that instrument

**FDA 21 CFR Part 11 Reference:**
§11.10(a) — Validation of systems to ensure accuracy; §11.10(h) — Use of device checks to determine the validity of the source of data; §11.10(f) — Operational checks to enforce permitted sequencing and detection of entries outside defined limits.

**EU Annex 11 Reference:**
Section 5 (Data) — Data must be stored correctly and completely; Section 6 (Accuracy Checks) — Additional accuracy checks required for critical manual data entry; Section 4 (Validation) — System must be validated to confirm accurate data storage and processing.

**Audit Risk:**
Inspectors will request audit trail reports specifically filtered to show deleted records and cancelled tests. A pattern of deleted results, particularly out-of-specification results, is one of the most serious data integrity red flags. Inspectors will also check whether range checks and mandatory field controls are actually enforced by the system or can be easily bypassed.

---

## Principle: + — Complete

**Definition:**
The GxP record must include all data generated during an activity — including data that does not support the desired outcome. Nothing may be omitted, selectively excluded, or left unrecorded. A complete record includes all original observations, all repeat tests with their justification, and all anomalous or out-of-specification results.

**What It Means for Computerised Systems:**
Computerised systems must capture all data generated during a GxP activity, including failed runs, invalid sequences, aborted tests, and out-of-specification results. The system must not allow selective reporting that presents only passing or favourable results. All data — including data from abandoned or repeated analyses — must be retained and accessible.

**URS Requirements This Principle Implies:**
- [ ] System must capture and retain all data generated during a GxP activity, including failed, repeated, and out-of-specification results
- [ ] System must not permit selective deletion of individual results without a formal deviation and approval workflow
- [ ] Audit trail must be complete — capturing all system events, not only user-initiated changes

**Test Script Verification Points:**
- Verify that cancelled or aborted test sequences are retained in the system with their data, not silently discarded
- Verify that out-of-specification results appear in all reports and cannot be excluded from reporting without an authorised, documented justification
- Verify that the audit trail has no configurable exclusions — all GxP-relevant events must be captured
- Verify that reinjections or repeat analyses are recorded alongside the original analysis with traceability between them

**Common Data Integrity Failures:**
- Chromatography system configured to automatically delete or overwrite sequences that did not meet system suitability criteria
- Laboratory reports generated to show only passing results; failing results retained in the system but excluded from the official report
- Audit trail configured to exclude certain event types, creating gaps in the complete record

**FDA 21 CFR Part 11 Reference:**
§11.10(b) — Generation of accurate and complete copies of records; §11.10(e) — Audit trails must capture all operator actions that create, modify, or delete electronic records.

**EU Annex 11 Reference:**
Section 5 (Data) — Data must be stored correctly and completely; Section 9 (Audit Trails) — Audit trails must be retained for the life of the record; Section 13 (Incident Management) — All GxP incidents must be recorded, not omitted.

**Audit Risk:**
Inspectors will compare the number of analyses performed (from instrument logs or sample receipt records) against the number of results in the system. Any discrepancy — more samples received than results recorded — is a major red flag. They will also specifically look for evidence of selective reporting or incomplete audit trails.

---

## Principle: + — Consistent

**Definition:**
GxP processes and data recording practices must be applied in the same way every time — using the same methods, the same formats, and the same standards regardless of who performs the activity or when it is performed. Inconsistency in how data is recorded or processes are applied undermines the reliability of the data.

**What It Means for Computerised Systems:**
Computerised systems must enforce consistency through standardised data formats, controlled vocabularies, validated calculation methods, and configured workflows. The system should make it technically difficult to apply a process differently on different occasions. Date and time formats must be consistent across all records. Calculation methods must be locked and validated.

**URS Requirements This Principle Implies:**
- [ ] System must enforce standardised date and time formats across all records — user-configurable date formats are not acceptable for GxP data fields
- [ ] Calculation methods used for GxP results must be locked and validated; users must not be able to modify calculation parameters without a change control process
- [ ] Controlled vocabularies or drop-down selections must be used for coded data fields to prevent free-text inconsistency

**Test Script Verification Points:**
- Verify that date and time format is system-enforced and consistent across all records — users cannot enter dates in alternative formats
- Verify that calculation formulas or methods are locked and cannot be modified by non-administrator users
- Verify that coded fields (e.g., test status, result disposition) use controlled vocabularies rather than free-text entry
- Verify that the system applies the same workflow steps in the same sequence regardless of who initiates the process

**Common Data Integrity Failures:**
- Date fields that accept free-text allow analysts to enter dates in different formats (DD/MM/YY vs MM/DD/YY), creating ambiguous records
- Spreadsheet-based calculations where formula cells are unprotected and can be changed by users
- Different analysts follow the same SOP in different ways because the system does not enforce the sequence of steps

**FDA 21 CFR Part 11 Reference:**
§11.10(f) — Use of operational system checks to enforce permitted sequencing of steps and events; §11.10(a) — System validation to ensure consistent and intended performance.

**EU Annex 11 Reference:**
Section 4 (Validation) — Validated system must perform consistently as intended; Section 10 (Change and Configuration Management) — Consistent configuration must be maintained and controlled.

**Audit Risk:**
Inspectors will look for inconsistencies between records — different date formats in the same batch record, different calculation results for the same method, workflow steps skipped or performed out of order. Inconsistency across records is often an indicator of manual manipulation or inadequate system controls.

---

## Principle: + — Enduring

**Definition:**
GxP data must be preserved for as long as regulations require and must remain intact, uncorrupted, and retrievable throughout the entire retention period. Data that degrades, becomes corrupted, or is deleted before the end of its required retention period is a data integrity failure.

**What It Means for Computerised Systems:**
Computerised systems must store GxP data on durable, qualified media. Backup and archiving procedures must ensure data is protected against hardware failure, software obsolescence, media degradation, and accidental or deliberate deletion. The integrity of archived data must be verified periodically. Migration to new systems or formats must be validated to confirm no data loss or corruption occurred.

**URS Requirements This Principle Implies:**
- [ ] System must specify data retention periods for all GxP data categories and must enforce those periods technically (data cannot be deleted before the retention period expires)
- [ ] Backup and archiving procedures must be documented, validated, and tested to confirm data survives hardware failure and software changes
- [ ] Data migration activities must be validated to confirm complete and accurate transfer with no loss or alteration of data

**Test Script Verification Points:**
- Verify that the system or supporting infrastructure prevents deletion of GxP records before their defined retention period expires
- Verify that backup recovery has been tested and that recovered data is complete and accurate
- Verify that archived data stored on physical media (disk, tape) has been verified for integrity (e.g., checksum validation)
- Verify that data stored in the system from the earliest test records remains fully accessible and readable at the time of validation

**Common Data Integrity Failures:**
- Server hardware upgraded and old data migrated without a validated migration protocol; some records lost or corrupted during migration
- Archive media (e.g., optical disks) stored in poor conditions; media degrades and archived records become unreadable
- Retention periods not enforced technically; records deleted manually before retention period expires to free up storage space

**FDA 21 CFR Part 11 Reference:**
§11.10(c) — Protection of records to enable accurate and ready retrieval throughout the records retention period; §11.10(b) — Accurate and complete copies of records must be available throughout the retention period.

**EU Annex 11 Reference:**
Section 17 (Archiving) — GxP data must be archived in a way that ensures it remains accessible, readable, and authentic for the full regulatory retention period; Section 7 (Data Storage) — Data must be stored securely and protected against loss.

**Audit Risk:**
Inspectors will ask to retrieve specific historical records and verify they are available and readable. They will review the archive maintenance logs and backup test records. If the company cannot produce a record that should be within its retention period, this is a critical data integrity failure regardless of the explanation offered.

---

## Principle: + — Available

**Definition:**
GxP data must be accessible and retrievable whenever it is needed — during the manufacturing process, for QC review, for regulatory inspections, or for recall investigations. A system that holds data but cannot provide timely access to it when required does not satisfy the Available principle.

**What It Means for Computerised Systems:**
Computerised systems used for GxP activities must have defined availability requirements (uptime targets). Business continuity and disaster recovery plans must ensure GxP operations can continue or resume within acceptable timeframes. Data must be retrievable by authorised users without excessive delay. Inspection readiness means data must be retrievable and presentable to regulators at short notice.

**URS Requirements This Principle Implies:**
- [ ] System must define availability requirements (e.g., minimum uptime percentage) appropriate to the criticality of the GxP process it supports
- [ ] Disaster recovery plan must define Recovery Time Objective (RTO) and Recovery Point Objective (RPO) and these must be tested
- [ ] Archived and historical data must be retrievable within a defined timeframe to support regulatory inspections

**Test Script Verification Points:**
- Verify that the system meets its defined availability/uptime requirements over the qualification period
- Verify that disaster recovery procedures have been tested and that recovery was completed within the defined RTO
- Verify that the search and retrieval functions allow any historical GxP record to be located and displayed within a reasonable timeframe
- Verify that access to data during system maintenance or downtime is addressed through fallback procedures

**Common Data Integrity Failures:**
- Archive system requires obsolete hardware to retrieve data; hardware fails and archived records become inaccessible
- No disaster recovery plan; system failure results in extended downtime with no fallback to maintain GxP operations
- Data retrievable in theory but retrieval process is so slow or cumbersome that inspectors cannot access records within inspection timeframes

**FDA 21 CFR Part 11 Reference:**
§11.10(c) — Protection of records to enable accurate and ready retrieval throughout the records retention period.

**EU Annex 11 Reference:**
Section 16 (Business Continuity) — Continuity plan must ensure operations can continue or be restored rapidly; Section 17 (Archiving) — Archived data must remain accessible for the full retention period.

**Audit Risk:**
During an inspection, the FDA or MHRA may request specific records to be retrieved immediately. An inability to produce requested records promptly — whether due to system unavailability, archive inaccessibility, or slow retrieval — is both a data integrity concern and an inspection management failure. Inspectors may also review business continuity plans and ask for evidence that disaster recovery has been tested.

---

## ALCOA+ in Practice — Common Scenarios

---

### Scenario 1: Laboratory Information Management System (LIMS)

A LIMS is used to manage sample receipt, test assignments, result entry, specification review, and disposition decisions.

| ALCOA+ Principle | LIMS Requirement | What the System Must Demonstrate |
|-----------------|------------------|-----------------------------------|
| Attributable    | Individual analyst login required for result entry | Audit trail shows analyst name for every result entered |
| Legible         | Results displayed and printed clearly with units and reference ranges | Printed certificates of analysis are unambiguous and complete |
| Contemporaneous | Result entry timestamp generated by system at time of entry | System clock synchronised; timestamps cannot be manually entered |
| Original        | Original result retained when an analyst correction is made | Audit trail shows original value alongside corrected value |
| Accurate        | Range checks prevent entry of physiologically impossible values | Out-of-specification results cannot be deleted without a deviation |
| Complete        | All test results including OOS and repeat tests captured | Audit trail shows no gaps; repeat analyses linked to original |
| Consistent      | Specification limits enforced uniformly for all analysts and batches | Same result evaluated against same specification regardless of user |
| Enduring        | Test results and batch records retained per regulatory requirement | Archived records verified as readable during periodic review |
| Available       | LIMS available during working hours with defined downtime procedures | Disaster recovery tested; fallback to paper procedure documented |

---

### Scenario 2: Electronic Batch Record System

An Electronic Batch Record (EBR) system manages the complete manufacturing batch record from batch initiation through QP release.

| ALCOA+ Principle | EBR Requirement | What the System Must Demonstrate |
|-----------------|-----------------|-----------------------------------|
| Attributable    | Each manufacturing step signed by the operator who performed it | Electronic signature captures operator identity, date, time, and step meaning |
| Legible         | Batch record printout is complete and unambiguous for QP review | All manufacturing parameters, in-process checks, and deviations visible in printout |
| Contemporaneous | In-process checks recorded at the time of execution, not at batch end | Timestamps on in-process entries reflect actual time of check |
| Original        | Original manufacturing parameters retained even if corrected during batch | Both original and corrected values visible with justification |
| Accurate        | Critical process parameters checked against predefined limits in real time | System alerts or blocks if a critical parameter falls outside the accepted range |
| Complete        | All deviations, out-of-limit events, and corrective actions captured in the batch record | Batch record cannot be closed with unresolved open items |
| Consistent      | Batch record format, workflow sequence, and review steps are identical for every batch | System enforces mandatory review steps; cannot be skipped or reordered |
| Enduring        | Completed batch records retained for the required post-expiry period | Batch records archived in a retrievable and readable format |
| Available       | Batch records accessible to QP for release review and to regulators during inspection | Retrieval search by batch number, product, date range is fast and reliable |

---

### Scenario 3: Chromatography Data System

A Chromatography Data System (CDS) acquires, processes, and stores raw chromatographic data from analytical instruments.

| ALCOA+ Principle | CDS Requirement | What the System Must Demonstrate |
|-----------------|-----------------|-----------------------------------|
| Attributable    | Each injection sequence and integration event linked to the analyst who executed it | Audit trail shows analyst identity for all sequence runs and manual integrations |
| Legible         | Chromatograms stored and printable in human-readable format with peak labels and scales | Printed chromatograms include run parameters, analyst, date, and instrument ID |
| Contemporaneous | Run timestamps generated by the instrument interface at the time of injection | Instrument clock synchronised; injection timestamps cannot be manually altered |
| Original        | Raw data files stored in original, unmodified instrument format in a protected location | Raw data files are read-only; any reprocessing creates a new file linked to the original |
| Accurate        | Integration parameters locked; manual integration requires documented justification | System prevents unauthorised changes to integration parameters after validation |
| Complete        | All injections including failed system suitability runs retained | Deleted or aborted sequences retained in the audit trail with reason |
| Consistent      | Processing method parameters locked and version-controlled | All results for the same method processed with the same validated parameters |
| Enduring        | Raw data and processed results retained for the required regulatory period | Archive includes raw data files, processed results, and audit trails |
| Available       | Raw data retrievable by batch number, analyst, or date range | Archive retrieval tested; raw data openable in current system version |

---

### Scenario 4: Document Management System

A Document Management System (DMS) manages the lifecycle of controlled GxP documents including SOPs, specifications, and validation protocols.

| ALCOA+ Principle | DMS Requirement | What the System Must Demonstrate |
|-----------------|-----------------|-----------------------------------|
| Attributable    | Document authors, reviewers, and approvers individually identified | Each workflow step shows the name of the person who completed it with timestamp |
| Legible         | Controlled documents stored and retrievable in readable format | Documents display correctly in the system and can be printed without loss of content |
| Contemporaneous | Document approval timestamps reflect the actual time of approval | System-generated approval timestamps; approval date cannot be backdated |
| Original        | Superseded document versions retained and accessible | Previous versions of documents retrievable from the version history |
| Accurate        | Document content matches the approved version at the time of issue | Version control prevents distribution of unapproved or draft documents |
| Complete        | Full document history including revision comments and change justification retained | Revision history shows all changes, authors, and approval dates |
| Consistent      | Document numbering, formatting templates, and review cycles enforced consistently | System applies the same numbering scheme and template for all documents of the same type |
| Enduring        | Obsolete and superseded documents archived for the required retention period | Archived documents retrievable and readable; archive reviewed periodically |
| Available       | Current approved documents accessible to all relevant staff during operations and inspections | Current version always available; system search returns the effective approved version |

---

## ALCOA+ URS Review Master Checklist

Use this checklist when reviewing any pharmaceutical system URS for ALCOA+ data integrity compliance.

### Attributable
- [ ] URS requires unique user identification
- [ ] URS requires audit trail capturing user identity for all GxP actions
- [ ] URS prohibits shared login credentials
- [ ] URS requires electronic signature where applicable

### Legible
- [ ] URS specifies data must remain readable throughout retention period
- [ ] URS addresses font and display requirements for printed records
- [ ] URS specifies format for archived data readability

### Contemporaneous
- [ ] URS requires data recorded at time of activity
- [ ] URS requires system clock synchronization
- [ ] URS prohibits backdating of records
- [ ] URS requires timestamp on all GxP records

### Original
- [ ] URS specifies original data must be preserved
- [ ] URS requires raw data retention
- [ ] URS addresses data migration with original data preservation
- [ ] URS prohibits overwriting original records

### Accurate
- [ ] URS requires data entry validation checks
- [ ] URS specifies accuracy verification methods
- [ ] URS addresses instrument calibration requirements

### Complete
- [ ] URS requires all data captured including out of specification results
- [ ] URS prohibits selective data deletion
- [ ] URS addresses complete audit trail requirement

### Consistent
- [ ] URS requires consistent date and time format
- [ ] URS requires consistent process application
- [ ] URS specifies standardized data entry formats

### Enduring
- [ ] URS specifies data retention periods
- [ ] URS addresses long term data storage format
- [ ] URS requires data remain readable over retention period

### Available
- [ ] URS specifies data availability requirements
- [ ] URS addresses disaster recovery
- [ ] URS specifies system availability and uptime requirements
- [ ] URS addresses regulatory inspection data access

---

## ALCOA+ Inspection Red Flags

The following violations are among the most commonly cited in FDA Warning Letters and MHRA data integrity inspection reports. Validation test scripts must specifically address each of these failure modes to ensure the system is technically resistant to these violations.

| Violation | Principle Breached | Regulatory Reference | Test to Prevent |
|-----------|-------------------|---------------------|-----------------|
| Shared login accounts used for GxP data entry (e.g., a single "lab" account used by all analysts on a shift) | Attributable | FDA 21 CFR Part 11 §11.10(d); EU Annex 11 Section 12 | Test that system blocks login with any account flagged as shared; verify each active account is assigned to one named individual |
| System clock not synchronised; analysts able to set workstation date/time manually | Contemporaneous | FDA 21 CFR Part 11 §11.10(e); EU Annex 11 Section 9 | Verify NTP synchronisation is active and tamper-protected; attempt to change system clock and verify the action is blocked or logged |
| Out-of-specification results deleted from the system before investigation is completed | Accurate / Complete | FDA Data Integrity Guidance 2018; EU Annex 11 Section 5 | Verify that OOS result deletion requires a formal deviation workflow and is captured in the audit trail; verify deleted results remain visible in audit trail |
| Raw chromatographic data files stored in a user-accessible folder where they can be modified or deleted | Original | EU Annex 11 Section 7; FDA 21 CFR Part 11 §11.10(c) | Verify raw data files are stored in a write-protected, access-controlled location; attempt to modify a raw data file and verify the attempt is blocked |
| Audit trail can be disabled by the system administrator without a logged record of the action | Attributable / Complete | FDA 21 CFR Part 11 §11.10(e); EU Annex 11 Section 9 | Verify that disabling the audit trail is either technically impossible or requires a privileged action that is itself captured in a separate security log |
| Electronic batch records that can be modified after QP release without triggering a deviation | Original / Complete | EU Annex 11 Section 15; FDA 21 CFR Part 211 | Verify that the batch record is locked upon QP release; attempt to edit a released batch record and verify the system prevents or requires formal deviation to proceed |
| Data exported from a validated system to an uncontrolled spreadsheet for further processing | Original / Consistent | FDA Data Integrity Guidance 2018; EU Annex 11 Section 5 | Verify that the system's own reporting and calculation functions are used for GxP outputs; verify no procedure permits exporting GxP data to uncontrolled tools |
| Periodic review of audit trails not performed or not documented | Complete / Consistent | EU Annex 11 Section 11; FDA Data Integrity Guidance 2018 | Verify that audit trail review procedure is documented with defined frequency; verify that completed review records exist for the system operational period |
| Archived records stored in a proprietary format; readable only with obsolete or discontinued software | Legible / Available | EU Annex 11 Section 17; FDA 21 CFR Part 11 §11.10(c) | Verify archived data can be opened and read in the current system version or a non-proprietary viewer; verify periodic readability testing records exist |
| System allows result entries to be made hours or days after the analytical run, with the entry timestamp reflecting the entry time rather than the run time | Contemporaneous | FDA 21 CFR Part 11 §11.10(e); EU Annex 11 Section 9 | Verify that the run timestamp is captured automatically by the instrument interface and cannot be altered; verify that manual result entry includes a required justification if entry occurs more than a defined time after the event |
| No business continuity plan; GxP system failure results in loss of manufacturing data and extended unplanned downtime | Available / Enduring | EU Annex 11 Section 16; FDA 21 CFR Part 211.68 | Verify that a documented and tested business continuity plan exists; verify that disaster recovery has been tested within the last twelve months; verify that a paper-based fallback procedure is available |

---

*Document Version 1.0 | ALCOA+ Data Integrity Principles | For use in ICA Context Studio Regulatory Knowledge Base*
*Cross-reference: FDA 21 CFR Part 11 | EU GMP Annex 11 | FDA Data Integrity Guidance 2018 | MHRA Data Integrity Guidance*
