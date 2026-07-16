# Reconciliation Report

Generated during the stable-id + BFS drift refactor.
Drift script: `backend/scripts/bfs_drift_report.py`

---

## 1. BFS Drift Table

**Mapping:** BFS `procedural` → `procedures`, BFS `work_life_balance` → `workLife`, BFS `income` → `income`.
**Scale:** BFS 1–10 × 10 = comparator-equivalent 0–100. Δ = Comparator − BFS×10.

| Branch | Status | inc BFS×10 | inc Comp | inc Δ | proc BFS×10 | proc Comp | proc Δ | wl BFS×10 | wl Comp | wl Δ |
|--------|--------|-----------|---------|------|------------|----------|--------|----------|--------|-----|
| Orthopedics | reviewed | 90 | 85 | −5 | 90 | 90 | 0 | 20 | 45 | +25 |
| Radiology | reviewed | 90 | 80 | −10 | 60 | 65 | +5 | 70 | 85 | +15 |
| General Surgery | reviewed | 80 | 75 | −5 | 90 | 95 | +5 | 20 | 35 | +15 |
| Dermatology | reviewed | 90 | 90 | 0 | 50 | 60 | +10 | 80 | 95 | +15 |
| Anesthesia | reviewed | 70 | 70 | 0 | 70 | 70 | 0 | 40 | 60 | +20 |
| Pediatrics | reviewed | 60 | 65 | +5 | 30 | 55 | +25 | 30 | 50 | +20 |
| Ophthalmology | reviewed | 80 | 88 | +8 | 90 | 80 | −10 | 60 | 80 | +20 |
| ENT | reviewed | 70 | 78 | +8 | 80 | 85 | +5 | 60 | 65 | +5 |
| Obstetrics & Gynecology | reviewed | 70 | 72 | +2 | 80 | 88 | +8 | 30 | 40 | +10 |
| General Medicine | reviewed | 60 | 68 | +8 | 30 | 40 | +10 | 40 | 45 | +5 |
| Psychiatry | reviewed | 50 | 60 | +10 | 20 | 20 | 0 | 70 | 90 | +20 |
| Emergency Medicine | reviewed | 60 | 70 | +10 | 60 | 75 | +15 | 20 | 35 | +15 |
| Pulmonary Medicine | draft | 50 | 50 | 0 | 30 | 30 | 0 | 50 | 50 | 0 |
| Pathology | draft | 50 | 50 | 0 | 40 | 40 | 0 | 80 | 80 | 0 |
| Microbiology | draft | 40 | 40 | 0 | 30 | 30 | 0 | 80 | 80 | 0 |
| Pharmacology | draft | 40 | 40 | 0 | 20 | 20 | 0 | 90 | 90 | 0 |
| Community Medicine | draft | 30 | 30 | 0 | 20 | 20 | 0 | 80 | 80 | 0 |
| Forensic Medicine | draft | 40 | 40 | 0 | 40 | 40 | 0 | 80 | 80 | 0 |
| Biochemistry | draft | 30 | 30 | 0 | 20 | 20 | 0 | 90 | 90 | 0 |
| Anatomy | draft | 30 | 30 | 0 | 40 | 40 | 0 | 90 | 90 | 0 |
| **Mean Δ (reviewed 12)** | | | | **+2.6** | | | **+6.1** | | | **+15.4** |

> Draft branches (new 8) show Δ=0 by construction — their `income`, `procedures`, and `workLife`
> were derived directly from BFS×10. Drift is not meaningful to measure for them.

### workLife Hypothesis Verdict

**Hypothesis:** Comparator `workLife` is systematically higher than BFS×10 across all 12 original branches (mean delta ~+15).

**VERDICT: CONFIRMED.**

- Mean `workLife` Δ across reviewed 12: **+15.4**
- All 12 deltas are positive — range [+5, +25]
- No branch where BFS×10 ≥ Comparator `workLife`

**Interpretation:** The Comparator's original data curator rated work-life balance more optimistically than BFS for every specialty — a systematic bias, not noise. This is a clinical judgement call: which service's assessment is more accurate for Indian NEET-PG residents? The code does not attempt to resolve this. See checklist in Section 4.

---

## 2. New Branches: superSpec and Prestige Rationale

Existing range for reference: superSpec 40–85, prestige 60–85 (reviewed 12).

**Definitions:**
- **superSpec**: breadth and availability of DM/MCh/fellowship pathways after this branch.
- **prestige**: professional and social recognition among peers and the public.

| Branch | superSpec | Rationale | prestige | Rationale |
|--------|-----------|-----------|----------|-----------|
| Pulmonary Medicine | 55 | DM Pulmonary Medicine and Critical Care exist with growing seat counts post-COVID. Higher than ENT (55), below Medicine (85) which has more numerous DM pathways. | 60 | COVID-era visibility elevated institutional standing; still below surgical branches in public perception. Anchored near Emergency Medicine (65). |
| Pathology | 45 | DM Neuropathology exists; PDCC Pathology available at select centres. Fewer and less prominent pathways than clinical branches. Ceiling just above Dermatology (40). | 55 | Essential but invisible role — no patient-facing recognition. Below Anesthesia (65). High institutional authority, low public name recognition. |
| Microbiology | 25 | No DM pathway in clinical practice. PhD and research-track certifications only. No MCh equivalent. Placed well below Dermatology (40). | 45 | Primarily institutional/government role; minimal public name recognition. Below Emergency Medicine (65) and Psychiatry (60). |
| Pharmacology | 20 | No DM/MCh clinical pathway. Industry exit is the subspecialty equivalent but is not a formal credential. Lowest in catalog alongside Anatomy/Biochemistry. | 40 | Purely academic/industry role. Lower than Psychiatry (60) which retains clinical patient-facing practice. |
| Community Medicine | 30 | MPH and DrPH available; no DM equivalent. WHO/UNDP program management roles exist but are not specialty credentials. Below Pediatrics (70). | 50 | High systemic impact, low individual recognition. Middle of catalog. Analogous to Psychiatry (60) minus clinical identity. |
| Forensic Medicine | 20 | No DM/MCh; certificate courses in medico-legal and toxicology exist but are not specialty credentials. Floor alongside Pharmacology. | 55 | Judiciary-adjacent authority; courtroom expert positioning carries unique institutional weight above Microbiology (45). |
| Biochemistry | 15 | No DM/MCh in clinical practice. PhD and academic research are the only advanced tracks. Floor of catalog. | 35 | Pre-clinical subject; zero patient-facing practice or market recognition. Lowest in catalog alongside Anatomy. |
| Anatomy | 15 | No DM/MCh clinical pathway. Clinical Anatomy certification programs exist but are not specialty credentials. Floor of catalog. | 35 | Foundation science; student-facing but zero patient-facing or market recognition. Lowest alongside Biochemistry. |

---

## 3. Verify Against MCC Dataset

These `mcc_name` values are best-guess fills. Verify each against the official MCC NEET-PG counselling seat matrix before using in patient-facing copy.

| Slug | mcc_name used | Confidence | Uncertainty |
|------|--------------|------------|-------------|
| radiology | Radiodiagnosis | Medium | MCC has used both "Radiodiagnosis" and "Radio-Diagnosis"; hyphen is inconsistent across years |
| dermatology | Dermatology & Venereology | Medium | Some institutions list as "Dermatology, Venereology & Leprosy" in their seat matrix |
| anesthesia | Anaesthesiology | Medium | British spelling confirmed for NMC; MCC counselling data may differ |
| ent | Otorhinolaryngology | Medium | Full name rarely used; MCC may abbreviate as "ENT" in actual seat matrix |
| obgyn | Obstetrics & Gynaecology | Medium | British spelling assumed; MCC may use "Obstetrics and Gynaecology" without ampersand |
| emergency-medicine | Emergency Medicine | Low | Status as a distinct NEET-PG seat category is recent; verify seat matrix inclusion and naming |
| pulmonary-medicine | Pulmonary Medicine | Low | Also listed as "Respiratory Medicine" and "Chest Diseases" at different institutions |
| community-medicine | Community Medicine | Medium | Also known as "Social & Preventive Medicine" (SPM) at some institutions; may be separate seat category |
| forensic-medicine | Forensic Medicine & Toxicology | Medium | Some institutions list as "Forensic Medicine" without the toxicology suffix |

---

## 4. Needs Medical Advisor Sign-Off

Every judgement call made in this refactor that requires clinical validation before production use:

### Data Calibration
- [ ] **workLife systematic bias (+15.4 mean):** Which service is more accurate for Indian NEET-PG residents — BFS or Comparator? The new 8 branches are calibrated to BFS×10 for workLife; the reviewed 12 use the Comparator's original (higher) values. This creates a visible calibration discontinuity at the boundary between reviewed and draft branches. Resolution requires either re-calibrating the original 12 downward or the new 8 upward — a clinical, not a code, decision.
- [ ] **New branch income/procedures/workLife baseline:** All three dims for the 8 new branches are BFS×10. Verify that the resulting absolute values make sense relative to the reviewed 12 in the context of Indian private practice economics.

### superSpec Values (all 8 new branches)
- [ ] **Pulmonary Medicine (55):** Verify current national DM Pulmonary + Critical Care seat availability and trajectory.
- [ ] **Pathology (45):** DM Neuropathology seat count is very small. Verify whether PDCC Pathology materially changes this estimate.
- [ ] **Microbiology (25):** No DM confirmed. Verify if any NMC-approved fellowship programs have been notified since 2024.
- [ ] **Pharmacology (20):** Confirm no DM/MCh clinical practice pathway exists in the Indian regulatory framework.
- [ ] **Community Medicine (30):** Clarify whether MPH from IIPH/AFMC/similar should be counted as a superSpec equivalent for this tool's purposes.
- [ ] **Forensic Medicine (20):** Confirm policy: certificate courses in medico-legal/toxicology excluded from superSpec count.
- [ ] **Biochemistry (15) / Anatomy (15):** Floor value. Confirm no new fellowship programs notified by NMC.

### Prestige Values
- [ ] **All 8 new branch prestige values:** Prestige is inherently subjective. All proposed values should be validated against peer perception surveys or structured interviews with senior residents before publishing.

### Content (shadow_reality and insight)
- [ ] **All 8 new branch shadow_reality texts:** Marked `content_status: "draft"`. Requires senior residents or faculty from each specialty to review factual claims before promoting to "reviewed".
- [ ] **Community Medicine shadow_reality:** Claim about geographic posting by seniority rotation is policy-dependent. Verify against current NHM/state service conditions.
- [ ] **Pharmacology shadow_reality:** Claim of "3-5x salary uplift" over government academic pay within 5 years requires current pharma industry salary benchmark data.
- [ ] **Radiology shadow_reality (existing, reviewed):** References "FDA-cleared algorithms." In the Indian context, the relevant regulator is CDSCO, not FDA. Recommend updating to "regulatory-approved" or citing CDSCO specifically.

### MCC Names
- [ ] All 9 entries in Section 3 require verification against the current MCC NEET-PG seat matrix data (latest counselling round).
