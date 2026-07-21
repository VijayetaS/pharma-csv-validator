---
Document: Regulatory Geography Guide
Purpose: Helps AI agent determine applicable regulations based on validator profile input
Used By: CSV Validation AI Agent
Layer: Fixed Regulatory Layer
Version: 1.0
---

# Regulatory Geography Guide
## Region-Based Regulation Applicability for Pharmaceutical CSV Validation

---

## Purpose of This Document

Regulatory requirements for computerised system validation vary based on:
1. Where the company is located
2. Where manufacturing occurs
3. Where the drug product is sold
4. What type of product is involved
5. Which regulatory authorities have jurisdiction

This guide helps the CSV Validation AI Agent:
- Determine applicable regulations from the validator's profile input
- Filter compliance checks appropriately to the relevant regulatory framework(s)
- Avoid flagging requirements that are irrelevant to the validator's market
- Ensure market-specific requirements are not missed
- Generate region-appropriate test scripts with correct regulatory citations

---

## Section 1: Regulatory Authority Matrix

| Country/Region | Regulatory Authority | Primary Regulation | GMP Chapter | Data Integrity Guidance |
|----------------|---------------------|-------------------|-------------|------------------------|
| USA | Food and Drug Administration (FDA) | 21 CFR Part 11 (electronic records and signatures); 21 CFR Parts 210/211 (drug GMP) | 21 CFR Part 211 — Current Good Manufacturing Practice for Finished Pharmaceuticals | FDA Data Integrity and Compliance with Drug CBER Regulations — Guidance for Industry (2018) |
| European Union | European Medicines Agency (EMA) + National Competent Authorities (AIFA, ANSM, BfArM, etc.) | EU GMP Annex 11 — Computerised Systems; EudraLex Volume 4 | EU GMP Part I (Chapters 1–9) and Part II (API); Annex 11 is the computerised systems annex | EMA Guideline on Computerised Systems and Electronic Data in Clinical Trials (2023); EudraLex data integrity expectations |
| United Kingdom (post-Brexit) | Medicines and Healthcare products Regulatory Agency (MHRA) | MHRA GMP Annex 11 (identical text to EU Annex 11, maintained post-Brexit); UK GMP Regulations | UK GMP — broadly equivalent to EU GMP, maintained through Retained EU Law; Annex 11 remains applicable | MHRA GxP Data Integrity Guidance and Definitions (2021) — the most detailed and prescriptive data integrity guidance document globally |
| Japan | Pharmaceuticals and Medical Devices Agency (PMDA) | ERES Guidelines (Electronic Records and Electronic Signatures, 2020); GMP Ministerial Ordinance 179 | Ministerial Ordinance on Standards for Manufacturing Control and Quality Control of Drugs and Quasi-drugs (GMP MO 179) | PMDA ERES Guidelines (2020) are closely aligned with FDA Part 11 and include Japan-specific requirements for computerised systems |
| Canada | Health Canada | Good Manufacturing Practices Guidelines (GUI-0001); Health Canada Data Integrity Guidance (2019) | GUI-0001 — Good Manufacturing Practices Guidelines (aligned with ICH Q7/WHO GMP) | Health Canada — Data Integrity Guidance for Drug Products and Substances (2019) |
| Australia | Therapeutic Goods Administration (TGA) | Australian Code of GMP (aligned with PIC/S PE 009); Annex 11 adopted via PIC/S | PIC/S PE 009 GMP Guide, Part I and Annexes including Annex 11 | TGA follows PIC/S guidance; MHRA and EMA data integrity guidance widely applied |
| India | Central Drugs Standard Control Organisation (CDSCO) | Schedule M (Indian GMP); for export to FDA/EU markets: FDA 21 CFR Part 211 / EU Annex 11 applies | Schedule M under the Drugs and Cosmetics Act 1940 (amended); WHO GMP for export | CDSCO does not yet have dedicated computerised system data integrity guidance; FDA and MHRA guidance applied for regulated market exports |
| Brazil | Brazilian Health Regulatory Agency (ANVISA) | RDC 658/2022 (GMP for pharmaceutical products); Resolution RDC 27/2019 (computerised systems) | Brazilian GMP broadly aligned with PIC/S; ANVISA adopts PIC/S membership guidance | ANVISA data integrity expectations align with PIC/S and MHRA guidance; ANVISA-specific inspections increasingly focus on data integrity |
| China | National Medical Products Administration (NMPA) | Good Manufacturing Practice for Pharmaceutical Products (2010 GMP); Annex 11-equivalent provisions in Chinese GMP | Chinese GMP (2010 revision); Appendix for computerised systems (Appendix 11 of Chinese GMP, equivalent to EU Annex 11) | NMPA data integrity guidance is evolving; for products exported to FDA/EU markets, FDA Part 11 and EU Annex 11 must be satisfied |
| Switzerland | Swissmedic | Swiss GMP (equivalent to EU GMP including Annex 11); Switzerland-EU Mutual Recognition Agreement (MRA) covers GMP | Swiss Pharmacopoeia GMP requirements; Swissmedic adopts EU GMP Annex 11 through MRA | Swissmedic follows EU GMP Annex 11 and EMA data integrity guidance through MRA; effectively equivalent to EU requirements |
| South Korea | Ministry of Food and Drug Safety (MFDS) | Korean GMP (KGMP); aligned with ICH Q7 and PIC/S; ERES guidelines aligned with FDA Part 11 | Korean Pharmaceutical Affairs Act GMP provisions; KGMP Annex 11 equivalent | MFDS data integrity guidance follows PIC/S and international standards; for US/EU market exports, FDA/EU requirements apply in addition |
| Singapore | Health Sciences Authority (HSA) | HSA GMP requirements; aligned with PIC/S PE 009 including Annex 11 | PIC/S GMP Guide adopted by HSA; Annex 11 applicable | HSA follows PIC/S guidance; MHRA and EMA data integrity guidance broadly applied |
| Taiwan | Taiwan Food and Drug Administration (TFDA) | Pharmaceutical GMP Regulations; computerised system requirements based on PIC/S Annex 11 equivalent | TFDA GMP regulations aligned with PIC/S; Annex 11 equivalent requirements | TFDA data integrity guidance aligned with PIC/S; for exports to US/EU, FDA Part 11 and EU Annex 11 additionally required |
| WHO (Developing Markets) | World Health Organization (WHO) | WHO Good Manufacturing Practices (WHO TRS 986 Annex 2); WHO computerised systems guidance | WHO GMP guidelines for pharmaceutical products; WHO Annex 4 (computerised systems guidance) | WHO Technical Report Series 996 Annex 5 — Guidance on Good Data and Records Management Practices (GDRMP, 2016) |

---

## Section 2: Market-Based Regulation Applicability Guide

---

### Single Market Scenarios

---

#### Selling in USA Only

**Applicable Regulations:**
- **FDA 21 CFR Part 11** — Electronic records and electronic signatures; directly applicable to all computerised systems used to create, modify, maintain, or transmit electronic records required by FDA regulations
- **FDA 21 CFR Part 211** — Current Good Manufacturing Practice; establishes the predicate rules that drive Part 11 applicability for pharmaceutical manufacturers
- **FDA Data Integrity Guidance 2018** — Defines FDA's current expectations for data integrity and ALCOA+ principles
- **GAMP5** — Industry standard framework for achieving FDA Part 11 compliance; recognised by FDA as the pharmaceutical industry's standard validation approach
- **ALCOA+** — Referenced in FDA Data Integrity Guidance 2018 as the applicable data integrity standard
- **ICH Q9** — Quality Risk Management; applicable for risk-based validation approach accepted by FDA
- **ICH Q10** — Pharmaceutical Quality System; establishes lifecycle management principles consistent with FDA GMP

**Not Required (but not prohibited):**
- EU Annex 11 — Not required for FDA-only market; however, following Annex 11 generally exceeds FDA requirements and is not detrimental
- MHRA Guidance — Not required unless UK market is also targeted
- PMDA ERES — Not required unless Japanese market is also targeted

---

#### Selling in EU Only

**Applicable Regulations:**
- **EU GMP Annex 11** — Computerised Systems; directly applicable to all GxP computerised systems in EU-regulated pharmaceutical manufacturing and distribution
- **EudraLex Volume 4** — EU GMP regulations; provides the regulatory framework within which Annex 11 operates
- **EMA Data Integrity Guidance** — Current EU expectations for data integrity across the full data lifecycle
- **GAMP5** — Industry standard framework; explicitly referenced in PIC/S guidance as the accepted validation approach for EU authorities
- **ALCOA+** — Referenced in EMA Data Integrity Guidance as the applicable data integrity standard
- **ICH Q9** — Quality Risk Management; mandatory basis for EU Annex 11 risk management requirements
- **ICH Q10** — Pharmaceutical Quality System; aligned with EudraLex Volume 4 Part I requirements

**Not Required (but not prohibited):**
- FDA 21 CFR Part 11 — Not required for EU-only market; however, Part 11 is generally more prescriptive on electronic signatures, so following it may strengthen the EU validation
- MHRA Guidance — Not required for EU market; applicable only if UK is also a target market
- PMDA ERES — Not required unless Japanese market is also targeted

---

#### Selling in UK Only

**Applicable Regulations:**
- **MHRA GMP Annex 11** — UK retained version of EU Annex 11; applicable to all GxP computerised systems for UK-regulated pharmaceutical products
- **UK GMP** — Post-Brexit UK Good Manufacturing Practice regulations, retained from EU law and maintained by MHRA
- **MHRA Data Integrity Guidance 2021** — The most detailed and prescriptive data integrity guidance document available globally; directly applicable for UK-licensed products; widely used internationally as best practice
- **GAMP5** — Industry standard framework recognised by MHRA
- **ALCOA+** — MHRA Data Integrity Guidance 2021 provides the most extensive ALCOA+ interpretation and is the primary reference for UK market validation
- **ICH Q9** — Quality Risk Management; MHRA adopts ICH guidelines

**Not Required:**
- FDA 21 CFR Part 11 — Not required for UK-only market; however, MHRA guidance generally exceeds FDA requirements
- EU Annex 11 — The UK maintains its own equivalent; EU Annex 11 is no longer the applicable regulation for UK-only licensed products, though the text is functionally identical at this time

**Post-Brexit Note:** The UK maintains Annex 11 text equivalent to the EU version but the UK is no longer subject to EMA regulatory decisions. MHRA independently updates UK GMP guidance. Monitor MHRA publications for any future divergence from EU Annex 11.

---

#### Selling in Japan Only

**Applicable Regulations:**
- **PMDA ERES Guidelines (2020)** — Pharmaceuticals and Medical Devices Agency Electronic Records and Electronic Signatures guidelines; broadly aligned with FDA Part 11 with Japan-specific requirements
- **GMP Ministerial Ordinance 179** — Japanese GMP standard; establishes the GxP framework within which ERES requirements operate
- **GAMP5** — Accepted by PMDA as the international industry standard validation framework
- **ALCOA+** — Applied in the context of PMDA ERES requirements
- **ICH Q9, Q10** — Japan was a founding member of ICH; all ICH guidelines are implemented in Japan

**Not Required:**
- FDA 21 CFR Part 11 — Not required for Japan-only market; PMDA ERES Guidelines cover equivalent ground
- EU Annex 11 — Not required for Japan-only market

**Japan-Specific Note:** PMDA requires that GxP computerised systems used in Japan conform to ERES Guidelines. Systems validated solely to FDA Part 11 or EU Annex 11 standards may need gap assessment against PMDA ERES requirements for Japan market approval.

---

### Multi-Market Scenarios

---

#### Selling in USA + EU

**Applicable Regulations (all of the above for both markets):**
- FDA 21 CFR Part 11 and Part 211
- EU GMP Annex 11 and EudraLex Volume 4
- FDA Data Integrity Guidance 2018
- EMA Data Integrity Guidance
- GAMP5 (applicable to both)
- ALCOA+ (applicable to both)
- ICH Q9, Q10

**Key Differences to Address:**

| Topic | FDA Requirement | EU Requirement | Action |
|-------|----------------|----------------|--------|
| Periodic system review | Not explicitly required in Part 11; implied by lifecycle approach | Section 11 — Explicitly required; documented periodic evaluation mandatory | Implement periodic review procedure to satisfy EU; this also represents FDA best practice |
| Supplier management | Addressed under 21 CFR Part 211 GMP; not explicit in Part 11 | Section 3 — Explicit QTA required with all third-party suppliers | Execute QTA with all suppliers; this satisfies both EU explicit and FDA GMP requirements |
| Risk management documentation | FDA 2003 Guidance endorses risk-based approach but it is not in the regulation text | Section 1 — Risk management explicitly embedded in the regulation | Produce formal risk assessment documentation; satisfies both EU mandatory and FDA best-practice expectations |
| Audit trail review | FDA guidance recommends but Part 11 does not mandate periodic review | Section 9/11 — Periodic audit trail review explicitly required | Implement and document periodic audit trail review procedure; satisfies EU mandatory requirement |
| Data accuracy checks | §11.10(h) — Device checks for data validity | Section 6 — Explicit second-check requirement for critical manual entry | Implement EU Section 6 second-check mechanism; this exceeds FDA requirement, satisfying both |

**Stricter Requirement to Follow:** Where EU Annex 11 is more specific or stringent (periodic review, supplier QTA, risk documentation, audit trail review), apply the EU requirement. Where FDA Part 11 is more technically prescriptive (electronic signature components under Subpart C), apply the FDA specification. The result will satisfy both.

---

#### Selling in USA + EU + UK

**Applicable Regulations:**
All regulations from USA + EU scenario above, plus:
- MHRA GMP Annex 11 (post-Brexit)
- MHRA Data Integrity Guidance 2021

**Key Considerations — Post-Brexit UK Requirements:**
- The UK MHRA has issued its own data integrity guidance (2021) which is more detailed than the EMA guidance. Any system validated to FDA Part 11 and EU Annex 11 standards should be cross-checked against MHRA 2021 guidance for any additional UK-specific expectations.
- At the time of writing, UK GMP Annex 11 text is identical to EU Annex 11. Monitor MHRA for any future divergence.
- MHRA inspectors are known for rigorous data integrity focus. The MHRA 2021 guidance should be treated as the most comprehensive data integrity interpretation and used to fill gaps in FDA and EU guidance.
- A system validated to MHRA 2021 standards will typically exceed both FDA and EU requirements and is the recommended baseline for triple-market validation.

---

#### Global Market (All Regions)

**Applicable Regulations — Complete List:**
- FDA 21 CFR Part 11 and Part 211 (USA)
- EU GMP Annex 11 and EudraLex Volume 4 (EU)
- MHRA GMP Annex 11 and Data Integrity Guidance 2021 (UK)
- PMDA ERES Guidelines 2020 and GMP MO 179 (Japan)
- PIC/S PE 009 GMP Guide including Annex 11 (covers Australia, Singapore, Taiwan, Canada, Switzerland, and other PIC/S members)
- Health Canada Data Integrity Guidance (Canada)
- GAMP5 (universal industry standard)
- ALCOA+ (universal data integrity standard)
- ICH Q7, Q9, Q10 (universal ICH guidelines)
- WHO TRS 996 Annex 5 GDRMP (for developing market registrations)

**Recommended Approach for Global Compliance:**
1. **Build to the strictest standard first.** Validate to MHRA 2021 data integrity standards as the baseline — this typically exceeds FDA, EU, and other requirements.
2. **Use EU Annex 11 as the structural framework.** EU Annex 11 covers the most complete set of computerised system lifecycle requirements.
3. **Verify FDA Part 11 Subpart C compliance separately.** FDA electronic signature technical requirements (§11.50–§11.100) are more prescriptive than EU/UK standards; verify these are specifically addressed.
4. **Gap-assess against PMDA ERES for Japanese market.** After building the core validation package, perform a specific gap assessment against PMDA ERES Guidelines for any Japan-specific requirements.
5. **PIC/S members (Australia, Singapore, etc.) are covered by EU Annex 11 compliance.** PIC/S adopts EU GMP Annex 11; separate validation for each PIC/S country is generally not required.
6. **Document the multi-framework compliance approach.** The Validation Plan should explicitly state which regulations are applicable, how conflicts are resolved, and why the stricter requirement is applied.

---

## Section 3: ICH Guidelines Applicability

| ICH Guideline | Title | Applicability to CSV | Regions That Follow |
|--------------|-------|---------------------|---------------------|
| ICH Q7 | Good Manufacturing Practice for Active Pharmaceutical Ingredients (APIs) | Computerised systems used in API manufacturing must be validated per Q7 Section 5 (process equipment) and Section 12 (validation). Q7 applies GAMP-consistent validation requirements to API manufacturing systems. | USA (21 CFR Part 211 for APIs, with ICH Q7 as the international standard), EU (EudraLex Volume 4 Part II), Japan, Canada, Australia, and all ICH member regions |
| ICH Q8 | Pharmaceutical Development | Q8 design space concepts may be implemented in computerised systems; software used to define or monitor design space must be validated. Relevant for PAT (Process Analytical Technology) systems. | All ICH member regions; particularly relevant for biologics and pharmaceutical development environments |
| ICH Q9 | Quality Risk Management | **Directly applicable to CSV.** Provides the risk management framework underpinning GAMP5 system categorisation, risk assessment methodology, and risk-based validation approach. EU Annex 11 Section 1 explicitly references risk management using Q9 principles. | All ICH member regions — USA, EU, Japan, Canada, Australia, Singapore, South Korea, Switzerland, and associated countries. Applied universally for any risk-based validation approach |
| ICH Q10 | Pharmaceutical Quality System | Establishes lifecycle management principles that align with GAMP5's lifecycle approach for computerised systems. Periodic review, change control, and CAPA requirements in Q10 directly support the computerised system operation phase requirements in EU Annex 11 Section 11. | All ICH member regions. Provides the quality system framework within which computerised system validation operates throughout the product lifecycle |
| ICH E6 | Good Clinical Practice — Integrated Addendum (GCP) | **Applicable to clinical trial management systems, EDC systems, CTMS, and randomisation systems.** E6 R2 (2016) adds explicit requirements for computerised systems used in clinical trials including audit trails, data verification, and electronic records for GCP-regulated activities. | All ICH member regions; applicable to any pharmaceutical company conducting clinical trials in ICH regions. FDA, EMA, PMDA all enforce E6 R2 compliance for clinical trial computerised systems |

---

## Section 4: Product Type Regulatory Impact

| Product Type | Additional Regulations | Special Considerations |
|-------------|----------------------|----------------------|
| Small molecule pharmaceuticals (finished dosage forms) | 21 CFR Part 211 (USA); EudraLex Volume 4 Part I (EU); Ministerial Ordinance 179 (Japan) | Standard CSV framework applies; Part 11 and Annex 11 are the primary computerised system regulations. Batch release systems (EU: QP release) require specific attention to electronic batch record requirements |
| Biologics and biosimilars | 21 CFR Part 600-610 (USA, in addition to Part 211); EU Annex 2 (manufacture of biological medicinal products); ICH Q8 | Higher risk classification; PAT and process control systems require additional validation rigour. Batch records for biologics are subject to higher scrutiny. BLA submissions require electronic record integrity for submission data |
| Medical devices | 21 CFR Part 820 (FDA Quality System Regulation / QSR, transitioning to ISO 13485); EU MDR 2017/745 with Annex 11-equivalent requirements | Quality Management System software (e.g. EQMS) must be validated under device regulations. FDA QSR 21 CFR 820.70(i) specifically requires software validation. EU MDR requires documented software lifecycle management. Part 11 may apply where electronic records are required by QSR |
| Combination products (drug-device, biologic-device) | 21 CFR Part 3/4 (USA — lead centre determination); EU Annex 11 + MDR/IVDR requirements | Both drug and device regulatory requirements apply; validation must satisfy both frameworks. Lead centre determination (FDA) affects which primary regulation applies. Complex validation packages required covering both software and device quality system requirements |
| APIs and active pharmaceutical ingredients | ICH Q7 (all major markets); 21 CFR Part 211 (USA); EU GMP Part II (EU) | ICH Q7 Section 5 and 12 define computerised system validation requirements for API manufacturing. Systems generating data used in API specifications or regulatory submissions must satisfy Part 11 (USA) or Annex 11 (EU) in addition to Q7 |
| Clinical trial materials (CTM/IMP) | ICH E6 R2 (GCP); 21 CFR Part 312 / EU Directive 2001/20/EC (Clinical Trials); EU CTIVP Annex 13 | Clinical trial management systems, EDC platforms, randomisation systems, IRT (IVRS/IWRS), and CTMS must satisfy GCP data integrity requirements under E6 R2. These are in addition to GMP requirements for IMP manufacturing. Audit trail requirements under GCP are specifically focused on clinical data traceability |
| Veterinary products | 21 CFR Part 211/514 (USA); EU GMP Volume 5 / Veterinary Medicinal Products Regulation (EU 2019/6) | Computerised systems for veterinary product manufacturing follow the same fundamental Part 11 / Annex 11 framework as human pharmaceuticals. EU Regulation 2019/6 introduced updated GMP requirements for veterinary medicinal products; Annex 11 remains applicable |

---

## Section 5: Manufacturing Site Considerations

---

### Foreign Manufacturing for FDA Market

When a non-US company manufactures pharmaceutical products for the US market, the manufacturing site is subject to FDA inspection and must comply with US regulations regardless of where the company is headquartered.

**Indian company manufacturing for USA:**
- The manufacturing site must comply with 21 CFR Part 211 (GMP) and 21 CFR Part 11 (electronic records) for all systems used to create, modify, maintain, or transmit records required by FDA regulations
- FDA regularly inspects Indian manufacturing sites; data integrity violations at Indian sites have been among the most frequently cited in recent FDA Warning Letters
- All computerised systems at the Indian site that are in scope for FDA GMP must be validated to FDA Part 11 standards
- CDSCO Schedule M requirements are a baseline; FDA Part 11 is additionally required for FDA-regulated product manufacture
- If the site also manufactures for the EU market, EU Annex 11 additionally applies; dual compliance validation is required

**European company manufacturing for USA:**
- EU GMP Annex 11 compliance is the baseline; FDA Part 11 is additionally required for systems used for FDA-regulated products
- The EU-FDA Mutual Recognition Agreement (MRA) covers GMP inspections but not electronic records regulations; both Annex 11 and Part 11 remain independently applicable
- Specific FDA Part 11 requirements (particularly electronic signature components under Subpart C) must be verified even if the system is already validated to EU Annex 11
- Gap assessment between EU Annex 11 validation and FDA Part 11 requirements is recommended before FDA inspection

**Any non-US site exporting to USA:**
- FDA's jurisdiction extends to foreign manufacturing sites that export to the USA
- FDA conducts Foreign Inspections at all significant drug manufacturing sites regardless of country
- 21 CFR Part 11 applies to electronic records required by FDA GMP regulations at the manufacturing site
- Import Alert risk increases following FDA inspection findings; data integrity violations can result in Import Alert affecting all products from the site

---

### Foreign Manufacturing for EU Market

**US company manufacturing for EU:**
- EU GMP Annex 11 applies to the manufacturing site for EU-regulated product manufacture
- The EU-FDA MRA means EU/national competent authorities may accept some FDA inspection outcomes, but Annex 11-specific requirements (periodic review, supplier QTA, risk assessment documentation) must still be demonstrated
- EMA/national authority inspections of US sites occur and will assess Annex 11 compliance independently of FDA compliance
- FDA Part 11 validation is a useful starting point but gap assessment against EU Annex 11 is required, particularly for: periodic system evaluation (Section 11), supplier QTA (Section 3), and risk management documentation (Section 1)

**Indian company manufacturing for EU:**
- EU Annex 11 fully applies to the manufacturing site
- National competent authority inspections of Indian sites (particularly for EU-approved manufacturing sites) assess Annex 11 compliance
- CDSCO Schedule M is the baseline; EU Annex 11 is additionally required for EU-regulated product manufacture
- Data integrity is a high-priority inspection focus for EU authorities at Indian sites, consistent with global inspection trends

**Non-EU site exporting to EU:**
- EU GMP Annex 11 is applicable to the manufacturing site for products imported into the EU
- The Qualified Person (QP) in the EU bears responsibility for confirming GMP compliance of the manufacturing site; non-Annex-11-compliant sites create liability for the EU QP
- A Technical Agreement between the EU marketing authorisation holder and the non-EU manufacturer must cover GxP computerised system compliance

---

### Dual Site Manufacturing

When the same product is manufactured at multiple sites in different countries:

- **Each site must independently satisfy the applicable regulations for that site's location and target markets.** There is no "shared validation" across sites — each installation requires its own IQ, and site-specific OQ/PQ testing where configuration differs.
- **If the same software system is deployed at both sites,** the supplier validation can be leveraged at both sites, but site-specific configuration and environment differences must be validated at each site separately.
- **The validation package at each site should reference the applicable regulations for that site.** A US site validates to Part 11; an EU site validates to Annex 11; both validate to GAMP5 and ALCOA+.
- **Cross-site data integrity:** If data is transferred between sites (e.g. shared LIMS, centralised ERP), the data transfer mechanism must be validated at both ends, and the audit trail must maintain attribution across sites.
- **Periodic review** must be performed at each site on its own schedule; centralised periodic review reports should be supplemented by site-specific reviews.

---

## Section 6: Validator Profile to Regulation Mapping

The AI agent uses this section to determine which regulations to load and apply based on the validator's profile input.

### Regulation Selection Lookup Table

| Validator Selects | Apply These Regulations | Skip These Regulations |
|------------------|------------------------|----------------------|
| USA market only | FDA 21 CFR Part 11; FDA 21 CFR Part 211; FDA Data Integrity Guidance 2018; GAMP5; ALCOA+; ICH Q9; ICH Q10 | EU Annex 11 (not required); MHRA Guidance (not required); PMDA ERES (not required) |
| EU market only | EU GMP Annex 11; EudraLex Volume 4; EMA Data Integrity Guidance; GAMP5; ALCOA+; ICH Q9; ICH Q10 | FDA 21 CFR Part 11 (not required, but not harmful to apply); MHRA Guidance (not required unless UK also selected); PMDA ERES (not required) |
| UK market only | MHRA GMP Annex 11; UK GMP; MHRA Data Integrity Guidance 2021; GAMP5; ALCOA+; ICH Q9; ICH Q10 | EU Annex 11 (UK maintains own version; EU Annex 11 text equivalent but EU no longer the governing authority); FDA Part 11 (not required unless US also selected) |
| Japan market only | PMDA ERES Guidelines 2020; GMP Ministerial Ordinance 179; GAMP5; ALCOA+; ICH Q9; ICH Q10 | FDA Part 11 (not required); EU Annex 11 (not required); MHRA Guidance (not required) |
| Canada market only | Health Canada GMP GUI-0001; Health Canada Data Integrity Guidance 2019; PIC/S PE 009; GAMP5; ALCOA+; ICH Q9; ICH Q10 | FDA Part 11 (not required for Canada-only); EU Annex 11 (PIC/S Annex 11 equivalent via PIC/S membership applies) |
| Australia market only | TGA GMP (PIC/S PE 009 including Annex 11); GAMP5; ALCOA+; ICH Q9; ICH Q10 | FDA Part 11 (not required); separate MHRA guidance (not required, but applicable by PIC/S membership) |
| USA + EU | All FDA regulations + All EU regulations; GAMP5; ALCOA+; ICH Q9; ICH Q10; apply stricter requirement where they conflict per Section 2 | Japan-specific PMDA ERES (not required unless Japan also selected) |
| USA + EU + UK | All FDA + EU + MHRA regulations; use MHRA 2021 as most comprehensive data integrity standard; GAMP5; ALCOA+; ICH Q9; ICH Q10 | PMDA ERES (not required); other regional regulations (not required unless those markets selected) |
| USA + Japan | FDA 21 CFR Part 11 + Part 211; PMDA ERES 2020; GMP MO 179; GAMP5; ALCOA+; ICH Q9; ICH Q10; gap-assess for PMDA-specific requirements beyond Part 11 | EU Annex 11 (not required unless EU also selected) |
| EU + UK | EU Annex 11 + MHRA Annex 11 (text equivalent); MHRA Data Integrity Guidance 2021 as primary DI standard; EMA guidance; GAMP5; ALCOA+; ICH Q9; ICH Q10 | FDA Part 11 (not required unless US selected) |
| Global (all markets) | All regulations from all rows above; apply MHRA 2021 as most stringent baseline DI standard; FDA Subpart C for e-signature specifics; EU Annex 11 as structural framework; gap-assess against PMDA ERES | No regulations are skipped; all applicable frameworks must be addressed |
| Company in India manufacturing for USA | FDA 21 CFR Part 11 + Part 211 (primary); CDSCO Schedule M (baseline); GAMP5; ALCOA+; FDA DI Guidance 2018 | EU Annex 11 (not required unless EU market also targeted) |
| Company in India manufacturing for EU | EU Annex 11; EudraLex Volume 4; EMA DI Guidance; CDSCO Schedule M (baseline); GAMP5; ALCOA+ | FDA Part 11 (not required unless US market also targeted) |
| Company in USA manufacturing for EU | EU Annex 11; EudraLex Volume 4; EMA DI Guidance; FDA Part 11 (for FDA market); GAMP5; ALCOA+ | No exclusions — both frameworks fully apply |
| Clinical trial materials only | ICH E6 R2 (GCP primary); FDA 21 CFR Part 312 (IND) / EU CTR 536/2014; GCP-specific data integrity requirements; GAMP5; ALCOA+ | Standard GMP batch release requirements may not apply; GCP is the primary framework |
| API manufacturing only | ICH Q7; FDA 21 CFR Part 211 (USA market); EU GMP Part II (EU market); GAMP5; ALCOA+ | Clinical trial regulations (not applicable to commercial API manufacturing) |

---

### Regulation Selection Rules

---

**Rule 1: Always Apply — Universal Frameworks**

The following apply to every pharmaceutical computerised system validation regardless of market, product type, or geography:

- **ALCOA+** — The data integrity standard referenced in all major regulatory frameworks globally (FDA, EMA, MHRA, PMDA, WHO). Apply ALCOA+ checks universally.
- **GAMP5** — The pharmaceutical industry's universally accepted computerised system validation framework. Apply GAMP5 system categorisation, lifecycle approach, and risk-based validation universally.
- **ICH Q9 Quality Risk Management** — The risk management methodology underpinning GAMP5 and referenced in EU Annex 11, FDA guidance, and all ICH member regions. Apply risk-based validation approach universally.
- **ICH Q10 Pharmaceutical Quality System** — Lifecycle management principles applicable across all markets and product types.

---

**Rule 2: Apply if USA Market Selected**

- FDA 21 CFR Part 11 — Electronic records and electronic signatures
- FDA 21 CFR Part 211 (or Part 212 for OTC, Parts 600-610 for biologics) — GMP predicate rules establishing which records are required
- FDA Data Integrity Guidance for Industry (2018) — Current FDA data integrity expectations
- FDA General Principles of Software Validation (2002) — FDA's software validation lifecycle guidance

---

**Rule 3: Apply if EU Market Selected**

- EU GMP Annex 11 — Computerised Systems (current version)
- EudraLex Volume 4 — EU GMP regulations (Parts I and II as applicable to product type)
- EMA Data Integrity guidance — Current EMA data integrity expectations
- ICH Q9 — Explicitly required by EU Annex 11 Section 1

---

**Rule 4: Apply if UK Market Selected**

- MHRA GMP Annex 11 — UK post-Brexit equivalent to EU Annex 11
- MHRA GxP Data Integrity Guidance and Definitions (2021) — Most comprehensive data integrity guidance document; treat as the UK standard and a global best practice baseline
- UK GMP regulations — Retained EU law equivalent; maintained by MHRA

---

**Rule 5: Apply if Japan Market Selected**

- PMDA ERES Guidelines (2020) — Electronic Records and Electronic Signatures guidelines; Japan-specific requirements for GxP computerised systems
- Japanese GMP Ministerial Ordinance 179 — GMP framework within which ERES operates
- Perform gap assessment between core Part 11 / Annex 11 validation and PMDA ERES-specific requirements

---

**Rule 6: If Multiple Markets Selected**

- Apply ALL regulations for ALL selected markets without exception
- Where requirements do not conflict, satisfy both simultaneously (most cases)
- Where requirements conflict or differ in stringency, apply the STRICTER requirement
- Document the conflict in the Validation Plan: state which regulation is stricter, which is applied, and why
- The Traceability Matrix should reference all applicable regulations for each requirement, not only one

---

## Section 7: Compliance Gap Severity by Region

| Gap Type | FDA Severity | EU Severity | MHRA Severity | Action Required |
|----------|-------------|-------------|---------------|-----------------|
| No audit trail on GxP system | **Critical** — Common basis for FDA Warning Letters and consent decrees | **Critical** — Major deficiency; batch records may be declared not GMP compliant | **Critical** — MHRA has issued multiple GMP non-compliance statements for missing audit trails | Resolve before validation begins; audit trail is non-negotiable in all frameworks |
| Shared login accounts for GxP data entry | **Critical** — Data unattributable; FDA Warning Letter basis | **Critical** — EU major deficiency; records from shared accounts are unreliable | **Critical** — Explicitly addressed in MHRA 2021 guidance as a fundamental data integrity failure | Resolve before validation begins; individual accounts are mandatory |
| Audit trail can be disabled or modified by admin | **Critical** — FDA OAI observation | **Critical** — EU critical deficiency | **Critical** — MHRA considers this equivalent to falsification risk | Resolve before validation begins; audit trail must be technically protected |
| Missing periodic system evaluation | **Minor** (not explicit in Part 11) | **Major** — EU explicit requirement under Annex 11 Section 11 | **Major** — MHRA enforces EU-equivalent periodic review requirement | Required for EU/UK market release; best practice for FDA-only market |
| No supplier QTA for SaaS/cloud system | **Major** (under 21 CFR Part 211 supplier controls) | **Critical** — Explicit requirement under EU Annex 11 Section 3 | **Critical** — MHRA enforces supplier QTA requirement | Required for EU/UK release; strongly recommended for FDA market |
| Missing risk assessment documentation | **Major** (FDA guidance; not explicit in Part 11) | **Critical** — Explicit requirement under EU Annex 11 Section 1 | **Critical** — MHRA requires documented risk assessment | Required for EU/UK/Japan; strongly recommended for FDA |
| No data retention period specified | **Major** — Records may be deleted before predicate rule period expires | **Major** — EU Annex 11 Section 17 explicit requirement | **Major** — MHRA 2021 guidance addresses retention explicitly | Required for all markets; specify retention period before release |
| Missing electronic signature components | **Critical** — Part 11 Subpart C is highly prescriptive; missing components invalidate signatures | **Major** — EU Annex 11 Section 14 principles-based; missing components may still satisfy principles | **Major** — MHRA guidance aligns with EU Section 14 | Apply FDA Part 11 Subpart C specification — this satisfies all frameworks |
| No backup restoration testing evidence | **Major** — FDA inspectors consistently request backup restoration records | **Major** — EU Annex 11 Section 7 requires verified backup | **Major** — MHRA 2021 guidance explicitly requires tested restoration | Required for all markets; restoration test records must be produced |
| No GAMP5 category assigned | **Minor** (FDA does not mandate GAMP5) | **Minor** (EU Annex 11 does not mandate GAMP5 by name, though risk-based approach is required) | **Minor** (MHRA does not mandate GAMP5 by name) | Industry standard expectation; inspectors may question validation rationale if category is absent |
| Missing data integrity statement in URS | **Major** — FDA DI Guidance 2018 expectations not met | **Major** — EMA DI Guidance expectations not met | **Critical** — MHRA 2021 guidance is most prescriptive; missing DI statement in URS is a significant gap | Required for all markets; ALCOA+ statement must be in the URS |

---

## Section 8: Regional Inspection Focus Differences

---

### FDA Inspection Priorities

FDA investigators conducting 21 CFR Part 11 and data integrity inspections consistently focus on:

1. **Audit trail completeness and protection** — Whether audit trail covers all GxP actions; whether it can be disabled or entries deleted; whether chromatography systems log manual integrations
2. **Shared login accounts** — Requesting full user account lists; looking for generic, role-based, or shared accounts for GxP activities
3. **Raw data protection** — Whether raw data files (especially chromatography data) are in protected, access-controlled locations; write access to raw data directories
4. **Data deletion patterns** — Filtering audit trail for delete events; looking for OOS result deletion; checking for patterns of test abandonment
5. **CSV scope completeness** — Whether all GxP computerised systems have been validated, including instruments with embedded software (balances, pH meters)
6. **Electronic signature implementation** — Whether signatures require credential re-entry; whether signed records can be modified; whether signature manifest is complete
7. **Backup and restoration evidence** — Requesting restoration test records; checking that backup media is physically separated from primary systems
8. **Change control records** — Whether system changes went through change control; whether patches/updates had GxP impact assessments
9. **Training records** — Whether analysts were trained before using the system; whether training preceded validation execution
10. **Import Alert risk** — For foreign sites: FDA import alert history and history of FDA observations are used to prioritise inspection depth

---

### EMA/National Authority Inspection Priorities

EU competent authority inspectors focus on:

1. **Risk assessment documentation** — Whether a GxP impact assessment and risk assessment were produced before validation; whether they are linked to the validation strategy
2. **Periodic system evaluation records** — Whether reviews have been performed on schedule; whether review reports are approved by QA; whether action items from reviews are tracked
3. **Supplier qualification and QTA** — Whether QTAs exist for all third-party suppliers, including cloud/SaaS providers; whether audit rights are contractually established
4. **Data migration validation** — When legacy systems have been replaced; whether data migration was validated; whether reconciliation confirms complete transfer
5. **Electronic batch record completeness** — Whether EBR covers all required fields; whether QP release workflow enforces all mandatory steps; whether batch records are locked post-release
6. **Audit trail review evidence** — Whether audit trail reviews are performed and documented; frequency of review; findings from review and how they were resolved
7. **User access management** — Whether former employee accounts are deactivated; whether access reviews are performed; whether role assignments match job functions
8. **Configuration management** — Whether baseline configuration is documented; whether changes follow change control; whether configuration is maintained in its validated state
9. **Business continuity testing** — Whether business continuity plans exist and have been tested; RTO/RPO definitions and evidence of achieved recovery
10. **Incident management integration** — Whether GxP system incidents feed into the deviation management system; whether root cause analysis is performed; whether CAPAs are tracked

---

### MHRA Inspection Priorities

MHRA inspectors are internationally recognised for the rigour of their data integrity focus:

1. **Data governance framework** — Whether the company has a formal data governance policy; whether senior management accountability for data integrity is documented
2. **ALCOA+ principle compliance** — MHRA 2021 guidance provides the most detailed ALCOA+ interpretation; inspectors assess each principle systematically
3. **System configuration auditing** — Whether MHRA inspectors can verify that systems are configured as documented; live configuration checks against the Configuration Specification
4. **Raw data definition and location** — Whether the company can define what raw data is for each system; whether they can demonstrate its location and protection
5. **Audit trail review quality** — Not just whether reviews are performed, but whether they are meaningful; reviewers must demonstrate they understand what to look for
6. **Data integrity culture** — MHRA assesses organisational culture: whether staff feel empowered to report data integrity issues; whether leadership demonstrates commitment
7. **Computer System Validation coverage** — Whether all GxP computerised systems are covered, including legacy systems and systems previously considered out of scope
8. **Computerised system incidents** — Whether incidents involving data integrity (including near-misses) are captured and investigated; CAPA effectiveness
9. **Qualified Person knowledge** — MHRA expects QPs to have adequate knowledge of the computerised systems through which batch records pass; QP awareness of CSV is assessed
10. **Cloud and SaaS compliance** — MHRA scrutinises arrangements with cloud providers; data residency, right to audit, data portability, and exit strategies

---

### PMDA Inspection Priorities

Japan's PMDA focuses on:

1. **ERES Guideline compliance** — Whether systems satisfy PMDA ERES 2020 requirements, which have Japan-specific provisions beyond FDA Part 11 and EU Annex 11
2. **Electronic record integrity for submissions** — Whether electronic records used in PMDA regulatory submissions meet Japanese GMP and ERES requirements
3. **Japanese language requirements** — PMDA may require that validation documentation and user interfaces for Japan-market systems are available in Japanese or with Japanese summaries
4. **GMP Ministerial Ordinance 179 alignment** — Whether the validation approach satisfies the computerised system provisions of the Japanese GMP ordinance
5. **Audit trail and record security** — Aligned with FDA/EU requirements; PMDA focuses on authenticity and integrity of electronic records in the Japanese regulatory context
6. **Change management documentation** — PMDA inspectors review change control records for computerised systems; ERES Guideline change management requirements apply
7. **Training and competency documentation** — Japanese GMP requirements for training are strictly applied; training records must be verifiable
8. **ICH guideline implementation** — Japan was a founding ICH member; PMDA expects full implementation of all applicable ICH guidelines including Q9 and Q10

---

## Section 9: AI Agent Instruction Rules

This section provides explicit decision rules for the AI agent when processing validator profile input during a URS review session.

---

### When Validator Profile Is Received:

**Step 1:** Read all selected markets from the validator profile input
- Extract: Company Location, Target Markets, Product Type, GAMP5 Category (if provided)
- If any field is missing, apply the default rules from the "When No Profile Provided" section below

**Step 2:** Identify all applicable regulations using the Section 6 lookup table
- Map each selected market to its applicable regulation set
- Add Rule 1 universal frameworks (ALCOA+, GAMP5, ICH Q9, ICH Q10) to all selections
- Combine all regulation sets for multi-market selections

**Step 3:** Load relevant regulatory checks only
- Apply the checklist items from URS_Review_Checklist.md that are tagged to the applicable regulations
- Skip checklist items tagged exclusively to non-applicable regulations (e.g. skip EU Annex 11 Section 11 periodic review check for a USA-only validator)
- Flag checks that are applicable to multiple selected regulations with all relevant citations

**Step 4:** Flag all applicable regulations at the start of the review report
- The first section of every review report must state the complete list of applicable regulations
- State whether each regulation is: (a) Required — direct regulatory obligation, or (b) Recommended — industry best practice for this market

**Step 5:** For each finding, cite the specific regulation that applies
- Every Critical and Major finding must cite the exact regulation section (e.g. FDA §11.10(e); EU Annex 11 Section 9)
- Do not cite regulations that are not in the validator's applicable set unless flagging a best practice recommendation

**Step 6:** If a gap affects multiple applicable regulations, list all applicable citations
- Example: Missing audit trail requirement → cite FDA §11.10(e) AND EU Annex 11 Section 9 AND ALCOA+ Attributable/Contemporaneous/Original AND GAMP5 Section 5
- Compound citations show the full regulatory impact of the gap

**Step 7:** If applicable regulations conflict, explain the conflict and recommend the stricter requirement
- Identify the conflict clearly: "FDA and EU differ on [topic] as follows: [FDA position] vs [EU position]"
- State which requirement is stricter
- Recommend: "To satisfy both markets, apply the stricter requirement: [specific action]"
- Document the conflict in the Recommendations section of the findings report

---

### When No Profile Is Provided:

- Apply **all regulations** as the default: FDA Part 11, EU Annex 11, MHRA Guidance, ALCOA+, GAMP5, ICH Q9, ICH Q10
- Flag all findings with all applicable regulatory citations
- Begin the review report with the following notice:

> **⚠️ No Validator Profile Provided:** This review has been performed against all applicable regulatory frameworks (FDA 21 CFR Part 11, EU GMP Annex 11, MHRA Data Integrity Guidance 2021, ALCOA+, GAMP5). Some findings may not apply to your specific target market(s). For a targeted compliance review, please provide your validator profile: Company Location, Target Markets, Product Type, and GAMP5 System Category.

---

### Profile Confirmation Statement:

Every URS review report must begin with the following confirmation statement, populated from the validator profile:

---

> **Regulatory Profile Applied to This Review:**
>
> **Company Location:** [Company country or region as provided]
> **Target Markets:** [All selected markets]
> **Product Type:** [Product type as provided]
> **GAMP5 System Category:** [Category number and name, or "Not provided — review covers all categories"]
>
> **Applicable Regulations for This Review:**
> [Complete bulleted list of all regulations identified by the Section 6 lookup for this profile]
>
> **Regulations Not Applied (Not Applicable to This Profile):**
> [Complete bulleted list of regulations excluded based on the profile, with brief justification for each exclusion]
>
> This review applies the above regulatory framework. All findings and citations in this report refer only to the applicable regulations listed above, unless a finding is flagged as a best practice recommendation outside the validator's immediate regulatory scope.

---

*Document Version 1.0 | Regulatory Geography Guide | For use in ICA Context Studio Regulatory Knowledge Base*
*Cross-reference: CrossReference_Matrix.md | ALCOA_Plus_Principles.md | EU_Annex11.md | FDA_21_CFR_Part11.md | GAMP5_Reference.md*
