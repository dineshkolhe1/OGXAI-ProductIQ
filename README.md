# 🚀 OGXAI ProductIQ

> **From Scattered Data to Intelligent Products.**

[![FastAPI](https://img.shields.io/badge/FastAPI-0.115+-009688.svg?logo=fastapi&logoColor=white)](https://fastapi.tiangolo.com)
[![React](https://img.shields.io/badge/React-19.0+-61DAFB.svg?logo=react&logoColor=black)](https://reactjs.org/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind-3.4+-38B2AC.svg?logo=tailwind-css&logoColor=white)](https://tailwindcss.com/)
[![SQLite](https://img.shields.io/badge/SQLite-SQLAlchemy-003B57.svg?logo=sqlite&logoColor=white)](https://www.sqlalchemy.org/)
[![Google Gemini](https://img.shields.io/badge/Google_Gemini-LLM_API-4285F4.svg?logo=google&logoColor=white)](https://aistudio.google.com/)
[![License](https://img.shields.io/badge/License-MIT-green.svg)](LICENSE)

**Team:** OGXAI  
**Hackathon Category:** AI / Generative AI / Industrial Commerce / Product Intelligence

---

## 📌 Problem Statement

Industrial distributors, manufacturers, and e-commerce platforms manage massive volumes of technical product information scattered across:
- Unstructured PDF catalogs & technical datasheets
- Engineering manuals & supplier specification sheets
- CSV/Excel dumps & disparate web tables

Converting this scattered and incomplete information into accurate, structured, validated, and commerce-ready product data is manual, error-prone, and expensive. Generic chatbots fail because industrial operations demand **zero hallucination**, **mathematical and domain bounds validation**, **100% source attribution**, and **human-in-the-loop oversight**.

---

## 💡 Solution: OGXAI ProductIQ

**OGXAI ProductIQ** is an enterprise-grade AI product data intelligence platform that automatically transforms unstructured industrial product documents into structured, enriched, validated, and commerce-ready product assets.

```text
Unstructured Industrial PDF (ABB, Siemens, WEG)
             ↓
    PyMuPDF Layer Extraction
             ↓
    AI Structured Parameter Extraction (Google Gemini)
             ↓
    Missing Attribute Detection
             ↓
    AI Domain Enrichment (Slip & Accessory Synthesis)
             ↓
    Deterministic + AI Rule Validation (IEC 60034)
             ↓
    Confidence Scoring & Source Attribution
             ↓
    Human-In-The-Loop Approval / Rejection
             ↓
    Dynamic Product Intelligence Score (0–100)
             ↓
    Commerce-Ready JSON / CSV Export
```

---

## ✨ Key Features

1. **End-to-End PDF Ingestion**: High-fidelity page-by-page text parsing with vector preservation and character location mapping via PyMuPDF.
2. **Anti-Hallucination AI Extraction**: Strict Google Gemini extraction schema that only records source-backed parameters and returns `null` for unverified fields.
3. **Domain-Specific AI Enrichment**: Automatically detects missing parameters (e.g. RPM / rotor slip, winding PTC protection, mounting type) and generates explainable engineering approximations tagged for human review.
4. **Deterministic & AI Rule Validation Engine**: Validates domain physical constraints (Power > 0, standard grid voltages, 50/60Hz frequency, IEC IPxx enclosure rating, IE1–IE5 efficiency classes).
5. **Explainable Source Evidence**: Inspectable citations with exact document filenames, page numbers, and quote snippets.
6. **Human-In-The-Loop Verification**: 1-click **[Accept & Verify]** or **[Reject]** workflows that dynamically update the database, boost confidence, and recalculate scores.
7. **Multi-Dimensional Product Intelligence Score**:
   - **Completeness (25%)**
   - **Accuracy (25%)**
   - **Consistency (20%)**
   - **Source Coverage (15%)**
   - **AI Confidence (15%)**
8. **Authoritative Downstream Export**: Standardized JSON (ERP/SAP ready) and CSV specification matrix exports.
9. **Macro Catalog Analytics**: Interactive Recharts telemetry for validation distributions, enrichment frequency, and confidence tiers.
10. **Resilient Dual-Mode Architecture**: Full Google Gemini LLM API integration with automatic fallback to high-fidelity offline domain extraction (`DEMO_MODE=true`).

---

## 🏛 System Architecture

```text
                    React 19 + Vite Frontend (#070B14 Dark SaaS)
                                     │
                                     │ REST API (Axios)
                                     ▼
                           FastAPI Backend Gateway
                                     │
         ┌───────────────────────────┼───────────────────────────┐
         │                           │                           │
         ▼                           ▼                           ▼
   PyMuPDF Service              AI Service               Validation Service
 (Page-by-page text)      (Google Gemini / Engine)     (Deterministic + AI Rules)
         │                           │                           │
         └───────────────────────────┼───────────────────────────┘
                                     ▼
                         Scoring & Enrichment Engine
                                     │
                                     ▼
                            SQLAlchemy ORM Layer
                                     │
                                     ▼
                            SQLite Database
```

---

## 🛠 Technology Stack

### Frontend
- **Framework:** React.js 19 + Vite
- **Styling:** Tailwind CSS (Dark AI SaaS theme: `#070B14`, `#0D1321`, `#1E293B`)
- **Icons:** Lucide React
- **Visualizations:** Recharts (Radial gauges, Bar charts, Donut charts)
- **Routing & Networking:** React Router v7, Axios

### Backend
- **Framework:** FastAPI (Python 3.11+)
- **Validation & Schemas:** Pydantic v2
- **Document Processing:** PyMuPDF (`fitz` / `pymupdf`)
- **Database & ORM:** SQLite, SQLAlchemy v2 (PostgreSQL ready)
- **Primary AI Provider:** Google Gemini API (`google-generativeai`)

---

## 📁 Project Structure

```text
OGXAI-ProductIQ/
├── backend/                      # FastAPI Python Backend
│   ├── app/
│   │   ├── database/             # SQLite connection & initial catalog seeder
│   │   │   ├── database.py
│   │   │   └── seed.py
│   │   ├── models/               # SQLAlchemy ORM Models
│   │   │   └── product.py        # Product, ProductSpecification, EnrichmentSuggestion, ValidationResult
│   │   ├── schemas/              # Pydantic Request & Response Schemas
│   │   │   └── product.py
│   │   ├── services/             # Core Neural & Domain Services
│   │   │   ├── pdf_service.py    # PyMuPDF parser
│   │   │   ├── ai_service.py     # Gemini LLM & anti-hallucination prompt engine
│   │   │   ├── validation_service.py # IEC 60034 rule engine
│   │   │   └── scoring_service.py    # Product Intelligence Score calculator
│   │   ├── routes/               # API Endpoints
│   │   │   ├── health.py         # GET /api/health
│   │   │   ├── products.py       # Upload, Analyze, List, Detail, Approve/Reject, Export
│   │   │   ├── dashboard.py      # GET /api/dashboard
│   │   │   └── analytics.py      # GET /api/analytics
│   │   └── main.py               # Application entry point & CORS
│   ├── tests/
│   │   └── test_api.py           # Pytest test suite (10 automated tests)
│   ├── uploads/                  # Temporary file upload directory
│   ├── requirements.txt
│   ├── .env.example
│   └── .gitignore
│
├── src/                          # React Frontend Source
│   ├── components/
│   │   ├── common/               # Badge, Button, Card, Loader, Modal, Toast
│   │   ├── dashboard/            # StatCard, ProcessingChart, IntelligenceScore, RecentProduct
│   │   ├── layout/               # Navbar, Sidebar, PageHeader
│   │   ├── product/              # ProductHeader, ProductOverview, SpecificationTable,
│   │   │                         # EnrichmentPanel, ValidationPanel, EvidenceModal, ProductScore
│   │   └── upload/               # UploadBox, FilePreview, UploadInstructions
│   ├── context/                  # ProductContext (React State & API Synchronization)
│   ├── data/                     # Fallback mock catalog datasets
│   ├── layouts/                  # DashboardLayout
│   ├── pages/                    # Dashboard, Upload, Processing, Products, ProductDetails, Analytics
│   ├── services/                 # Axios API service layer (api.js)
│   ├── utils/                    # JSON/CSV helpers & formatters
│   ├── App.jsx
│   ├── main.jsx
│   └── index.css
│
├── sample-data/                  # Real Demo Catalogs
│   ├── ABB_Motor_Catalog.pdf     # Primary demonstration catalog
│   └── README.md
│
├── docs/                         # Documentation
│   ├── architecture.md           # Deep dive architecture & dataflow diagrams
│   └── demo.md                   # 5-minute hackathon judge demo script
│
├── package.json
├── vite.config.js
├── tailwind.config.js
└── README.md
```

---

## 🚀 Quickstart & Installation

### Prerequisites
- **Node.js** v18+ and **npm**
- **Python** 3.10+ and **pip**

---

### 1. Start Backend

```bash
# Navigate to backend directory
cd backend

# Install Python dependencies
pip install -r requirements.txt

# (Optional) Add your Google Gemini API key to .env
# If left empty, backend runs in offline high-fidelity DEMO_MODE automatically!
cp .env.example .env

# Run FastAPI server
uvicorn app.main:app --reload --port 8000
```

- **Backend API:** `http://127.0.0.1:8000`
- **Swagger Documentation:** `http://127.0.0.1:8000/docs`
- **Health Check:** `http://127.0.0.1:8000/api/health`

---

### 2. Start Frontend

```bash
# Open a new terminal in the project root
npm install

# Start Vite development server
npm run dev
```

- **Frontend App:** `http://localhost:5173`

---

## 🧪 Automated Testing

Run the comprehensive 10-test backend verification suite:

```bash
python -m pytest backend/tests/test_api.py -v
```

**Test Coverage:**
- ✅ `test_health_endpoint`
- ✅ `test_get_dashboard`
- ✅ `test_get_analytics`
- ✅ `test_get_products_list`
- ✅ `test_get_product_detail`
- ✅ `test_validation_and_scoring_services`
- ✅ `test_enrichment_approval_and_rejection`
- ✅ `test_json_and_csv_exports`
- ✅ `test_analyze_sample_upload`
- ✅ `test_analyze_multipart_file_upload`

---

## 🎯 Hackathon Demonstration Workflow

Follow this 5-minute workflow during judging:

1. **Dashboard (`/`)**: View catalog health, 92.4 average intelligence score, and recent processed models.
2. **Upload Document (`/upload`)**: Drag & drop `ABB_Motor_Catalog.pdf` from `sample-data/` (or use the 1-click sample selector).
3. **AI Processing (`/processing`)**: Watch live neural extraction stages.
4. **Product Intelligence (`/products/abb-m3bp`)**:
   - Inspect verified specifications (Power: 7.5 kW, Voltage: 400/690 V, Frequency: 50 Hz, IP55, IE3).
   - Click **View Evidence** on any specification to open the exact PDF page citation modal.
5. **AI Enrichment**: Review the AI-synthesized **Rated Speed (1475 RPM)** derived from synchronous pole-frequency slip equations.
6. **Human-In-The-Loop**: Click **[Accept & Verify]** to approve the enrichment. Watch the score increase and validation checklist update to green in real time!
7. **Export**: Click **Export Record** -> **Export JSON** or **Export CSV** to download commerce-ready assets.
8. **Catalog & Analytics (`/products` & `/analytics`)**: Search across all models and view macro validation curves.

---

## 📡 API Reference Summary

| Method | Endpoint | Description |
| :--- | :--- | :--- |
| `GET` | `/api/health` | Service health and Gemini AI status |
| `POST` | `/api/products/analyze` | Full PDF upload & AI intelligence pipeline |
| `GET` | `/api/products` | Filterable product catalog (search, category, status, brand) |
| `GET` | `/api/products/{id}` | Detailed product record with specs & enrichments |
| `POST` | `/api/products/{id}/enrichment/{eid}/approve` | Human acceptance of AI suggestion |
| `POST` | `/api/products/{id}/enrichment/{eid}/reject` | Human rejection of AI suggestion |
| `GET` | `/api/products/{id}/validation` | Rule checklist & constraint verification results |
| `GET` | `/api/products/{id}/evidence` | OCR citation quotes with page references |
| `GET` | `/api/products/{id}/export/json` | Authoritative commerce-ready JSON export |
| `GET` | `/api/products/{id}/export/csv` | Authoritative technical specifications CSV export |
| `GET` | `/api/dashboard` | Aggregated catalog KPIs & charts |
| `GET` | `/api/analytics` | Macro validation distributions & enrichment metrics |

---

## 🔒 Security & Best Practices

- **Zero Key Leaks**: All AI API keys are stored in backend `.env` and never transmitted to the frontend.
- **MIME & Size Defense**: Enforces 10 MB maximum file size and strict format checks.
- **SQLAlchemy ORM**: Full SQL injection prevention.
- **Input Sanitization**: Pydantic v2 schema validation for all incoming and outgoing payloads.

---

## 🔮 Future Roadmap

- **Multi-lingual Technical Catalog Parsing** (German DIN, Chinese GB/T, Japanese JIS standards).
- **Computer Vision Bounding Box Overlays** directly on rendered PDF canvases.
- **Automated ERP Connectors** for direct 1-click sync to SAP S/4HANA, Shopify Plus, and Akeneo PIM.
- **CAD & 3D Step File Integration** for mechanical dimensional verification.

---

## 👥 Team

**Team OGXAI**  
*Building intelligent autonomous solutions for industrial commerce.*
