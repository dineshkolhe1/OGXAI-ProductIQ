# OGXAI ProductIQ - 5-Minute Hackathon Demo Script

Follow this script to present **OGXAI ProductIQ** to hackathon judges.

---

## 🕒 Timestamp Overview (5 Minutes)

- **0:00 - 0:45**: The Industrial Data Problem & Dashboard Introduction
- **0:45 - 1:45**: Uploading Real Industrial PDF & Neural Extraction Pipeline
- **1:45 - 2:45**: Product Intelligence Screen & Anti-Hallucination Evidence Modal
- **2:45 - 3:45**: AI Enrichment & Human-In-The-Loop Verification
- **3:45 - 4:30**: Dynamic Scoring & Authoritative JSON / CSV Export
- **4:30 - 5:00**: Catalog Search, Macro Analytics & Wrap-up

---

## Step 1: The Problem & Dashboard (0:00 - 0:45)

1. Open `http://localhost:5173`.
2. **What to say**:
   > *"Industrial distributors and OEM manufacturers manage thousands of messy technical PDF catalogs and engineering datasheets. Converting scattered specifications into verified, commerce-ready product data takes weeks of manual work. Meet **OGXAI ProductIQ** — the platform that turns scattered data into intelligent products."*
3. Show the **Dashboard**:
   - Highlight the **1,248 Total Products**, **92.4 Average Intelligence Score**, and quality dimensions.
   - Point to the recent products table (ABB M3BP, Siemens 1LE1, WEG W22).

---

## Step 2: Upload Real Industrial Document (0:45 - 1:45)

1. Click **Upload Document** (or navigate to `/upload`).
2. Select **`ABB_Motor_Catalog.pdf`** from `sample-data/` (or click the 1-click ABB demo picker).
3. Click **Analyze Product with AI**.
4. **What to say**:
   > *"Our backend uses PyMuPDF to extract text layer by layer and dispatches the document into our Google Gemini AI pipeline with strict anti-hallucination constraints."*
5. Watch the multi-step animated pipeline complete (Parsing -> Spec Extraction -> Category Classification -> AI Enrichment -> IEC Validation -> Scoring).

---

## Step 3: Product Intelligence & Source Evidence (1:45 - 2:45)

1. The page automatically redirects to `/products/abb-m3bp`.
2. **What to say**:
   > *"Notice that we do NOT build a generic chatbot. This is an enterprise product intelligence workspace. On the left, we have verified technical parameters. On the right, our dynamic Product Intelligence Score (94/100)."*
3. Point out the verified specs:
   - **Rated Output Power**: `7.5 kW` (98% confidence)
   - **Rated Voltage**: `400/690 V` (97% confidence)
   - **Ingress Protection**: `IP55` (95% confidence)
   - **Efficiency Class**: `IE3 Premium` (91% confidence)
4. Click **Page 12** on the Power specification to open the **Source Evidence Modal**.
5. **What to say**:
   > *"Every single verified fact is explainable. We cite the exact source document, page number, and quote snippet: 'Rated output at 50 Hz: 7.5 kW...'. No hallucinated specifications."*

---

## Step 4: AI Enrichment & Human-In-The-Loop (2:45 - 3:45)

1. Scroll down to the **✨ AI Enrichment** panel.
2. Show the **Rated Speed (RPM)** suggestion (`1475 RPM`, 78% confidence):
   - Highlight the explainable synthesis rationale: *'Derived from 50Hz 4-pole synchronous speed (1500 RPM) with 1.67% slip coefficient.'*
3. **What to say**:
   > *"The catalog omitted the exact RPM speed. Instead of hallucinating, our AI engine identifies it as missing, calculates a physics-backed slip approximation, and flags it as 'Requires Verification'."*
4. Click **[Accept & Verify]** on the RPM suggestion.
5. Watch the database update:
   - The status changes to **Verified by Human**.
   - The Product Intelligence Score refreshes.
   - The Validation panel updates from warning to passed!

---

## Step 5: Authoritative Export (3:45 - 4:30)

1. Click **Export Record** in the header.
2. Click **Export JSON**:
   - Opens the backend-generated commerce-ready JSON payload ready for ERP/SAP/e-commerce catalogs.
3. Click **Export CSV**:
   - Downloads the technical specification matrix with citations.

---

## Step 6: Catalog & Analytics (4:30 - 5:00)

1. Click **Catalog View** (`/products`):
   - Type `7.5 kW` or `M3BP` in the search bar. Show real-time filtering and table/grid view toggle.
2. Click **Analytics** (`/analytics`):
   - Show the **Validation Distribution** donut chart, **Top AI-Enriched Specifications** bar chart, and **Confidence Score Distribution**.
3. **Conclusion**:
   > *"OGXAI ProductIQ delivers a complete, end-to-end industrial product data pipeline with zero hallucination, 100% source explainability, and human-in-the-loop validation."*
