# OGXAI ProductIQ - Sample Data & Demonstration Catalogs

This directory contains industrial demonstration documents and catalogs for **OGXAI ProductIQ**.

## Supported Documents for Hackathon Demo

Place your real industrial PDF documents here:

1. **`ABB_Motor_Catalog.pdf`** (or `ABB_Motor_Catalog_Rev4.pdf`)
   - *Category*: Low Voltage Process Performance 3-Phase Induction Motors
   - *OEM*: ABB Ltd.
   - *Target Model*: M3BP 160 MLA 4 (7.5 kW, 400/690 V, 50 Hz, IE3, IP55)

2. **`Siemens_1LE1_Catalog.pdf`** (Optional secondary demo)
   - *Category*: SIMOTICS GP Low-Voltage General Purpose Aluminum Motors
   - *OEM*: Siemens AG
   - *Target Model*: 1LE1001-1DB2 (11 kW, 400/690 V, 50 Hz, IE2, IP55)

3. **`WEG_W22_Catalog.pdf`** (Optional secondary demo)
   - *Category*: Severe Duty / Mining Cast Iron Motors
   - *OEM*: WEG S.A.
   - *Target Model*: W22 Mining Premium

---

## How Document Processing Works

When you drag and drop any of these PDFs into the **Upload Product** page:
1. **PyMuPDF (`fitz`)** extracts exact page-by-page text vectors and bounding box positions.
2. **AI Extraction Engine (Gemini / Domain Fallback)** extracts key specifications (Power, Voltage, Frequency, IP Rating, Efficiency Class, Current, Speed).
3. **AI Enrichment Engine** detects missing fields (e.g. RPM / Slip, Thermal Protection) and synthesizes engineering approximations tagged for human verification.
4. **Deterministic & AI Validation** executes IEEE / IEC 60034 boundary constraints.
5. **Product Intelligence Score** calculates dynamic 0–100 quality dimensions.
6. **Source Evidence** retains page numbers and exact quote snippets for 100% explainability.
