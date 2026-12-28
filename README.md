# CivicTrigger — Full-Stack (React + Node.js + Express.js + MongoDB)

**CivicTrigger: A Geo-Crowdsourcing Framework for Auditing Public Scheme Implementation**

Citizens can submit geo-tagged civic issue reports with photos, automatically match them against official government scheme datasets (`PMGSY`, `Smart City Mission`, `Swachh Bharat Mission`, `Jal Jeevan Mission`, `MGNREGA`, `tnrd.gov.in`, etc.), flag discrepancies between official completion records and ground reality, visualize reports on an interactive Leaflet transparency map, verify/moderate issues in the Admin Dashboard, inspect live MongoDB Analytics, and generate & log pre-filled RTI Act, 2005 applications.

---

## Architecture & Modules

- **Frontend (`src/`)**: React 18, Vite, Tailwind CSS, Leaflet (`react-leaflet`), Chart.js (`react-chartjs-2`), `jsPDF`.
- **Backend (`backend/`)**: Node.js, Express.js, Mongoose (MongoDB), JWT Authentication (`jsonwebtoken` + `bcryptjs`), Multer image uploads (`backend/uploads/`).
- **Backend Services (`backend/services/`)**:
  - `schemeMatcher.js`: Geo-spatial Haversine proximity + category matching against MongoDB `Scheme` records and official-vs-ground discrepancy detection.
  - `validationEngine.js`: Duplicate detection (0.5 km radius, 30-day window) and severity/priority scoring (`Low` / `Medium` / `High` / `Critical`).
  - `rtiGenerator.js`: Automated RTI Act, 2005 draft builder with department/PIO routing and targeted audit questions.
  - `seedService.js`: Idempotent initial seeding of schemes, demo citizen/admin accounts, sample geo-tagged reports, RTI requests, and civic alerts.

---

## Setup & Running Locally

### 1. Install dependencies
```bash
# Root (frontend)
npm install

# Backend
npm --prefix backend install
```

### 2. Configure MongoDB (`backend/.env`)
`backend/.env` defaults to local MongoDB (`mongodb://127.0.0.1:27017/civictrigger`).
- **Option A (Local MongoDB / MongoDB Atlas)**: Ensure MongoDB is running at `MONGODB_URI` (or paste your Atlas connection string into `backend/.env`).
- **Option B (Zero-setup In-Memory MongoDB for demo)**: Run the backend with `--in-memory` (`npm --prefix backend run dev:memory`) if MongoDB Community Server is not installed yet.

### 3. Run Backend & Frontend
Open two terminals in the project root:

**Terminal 1 — Backend (http://localhost:5000):**
```bash
npm run server
# Or without local MongoDB installed:
npm --prefix backend run dev:memory
```

**Terminal 2 — Frontend (http://localhost:5173):**
```bash
npm run dev
```

Vite automatically proxies `/api` and `/uploads` requests to `http://localhost:5000`.

---

## Demo Accounts (Auto-seeded on first start)

- **Citizen**: `rajesh@example.com` / `Password123!`
- **Admin**: `admin@civictrigger.in` / `AdminPassword123!`

---

## API Endpoints

- `GET /api/health` — Server & MongoDB connection health
- `POST /api/auth/signup` — Register a citizen account
- `POST /api/auth/login` — Authenticate Citizen or Admin (returns JWT)
- `GET /api/auth/me` — Current user profile
- `POST /api/reports` — Submit geo-tagged issue + photo (`multipart/form-data`), auto-match scheme, flag discrepancies, detect duplicates
- `GET /api/reports/my` — Citizen's submitted reports & summary counts
- `GET /api/reports/map` — All geo-tagged reports for the Transparency Map
- `GET /api/reports` — Admin report listing
- `PATCH /api/reports/:id/status` — Admin Verify / Reject report
- `GET /api/admin/overview` — Admin dashboard KPIs & submissions
- `GET /api/schemes` / `POST /api/schemes` — Government scheme records
- `GET /api/rti/draft` — Auto-generated RTI Act, 2005 draft from a report
- `POST /api/rti` / `GET /api/rti/my` — File & view RTI requests
- `PATCH /api/rti/:id/response` — Upload RTI reply & record Gov Claim vs Reality comparison
- `GET /api/analytics/public` & `GET /api/analytics` — Aggregated dashboard metrics & trends
- `GET /api/alerts` — Civic & report-status alerts

---

## Running Tests
```bash
npm --prefix backend test
```
# Screen Shots
<img width="605" height="403" alt="image" src="https://github.com/user-attachments/assets/2073daff-0cf8-4bc3-93fb-77fcd8212426" />
<img width="580" height="350" alt="image" src="https://github.com/user-attachments/assets/5257aa83-d5b5-4844-ba12-a303afe40f8a" />
<img width="480" height="270" alt="image" src="https://github.com/user-attachments/assets/ea517b89-fa9d-466f-b861-a7e0b40cc08b" />
<img width="757" height="426" alt="image" src="https://github.com/user-attachments/assets/a4fbdadb-6d10-40b6-8eb6-385c32a79642" />
<img width="808" height="454" alt="image" src="https://github.com/user-attachments/assets/3c9ef520-ebc7-41e7-a2f1-3a65a9dece53" />



