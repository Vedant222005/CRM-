# CRM Module (PERN ERP)

## Structure
- `server/` – Express API (RESTful, JWT-ready)
- `client/` – React + Vite frontend (MUI)

## Database (PostgreSQL)
Run migrations under `server/migrations/` in order.
- `lead_sources`: id, name (unique), created_at
- `leads`: id, name, email (unique), phone, company, status (enum), source_id→lead_sources, value, timestamps
- `contacts`: id, first_name, last_name, email (unique), phone, company, lead_id→leads, timestamps
- `deals`: id, title, amount, stage (enum), lead_id→leads, expected_close_date, timestamps
- `activities`: id, type (enum), subject, description, activity_date, lead_id nullable, deal_id nullable, timestamps, check at least one foreign key

## Backend API
Base URL: `/api`
- Auth: `POST /api/auth/login` → dummy JWT
- Lead Sources: CRUD at `/api/lead-sources`
- Leads: CRUD at `/api/leads`, filters `status`, `source`, `search`; `PUT /api/leads/:id/status`; `POST /api/leads/:id/activities`
- Contacts: CRUD at `/api/contacts` (filter by `leadId`)
- Deals: CRUD at `/api/deals`; `POST /api/deals/:id/activities`
- Activities: list/create/delete at `/api/activities` (filter by `leadId`/`dealId`)

## Frontend (client/src)
Pages:
- `LeadsList` with filters (status, source, search) and actions (view, edit, delete, add activity via detail, convert to deal)
- `LeadCreate` / `LeadEdit` share form
- `LeadDetail` shows lead info + activity timeline + quick add activity + convert to deal
- `DealsList` summary view

Key components:
- `DataTable`, `LeadFilters`, `LeadForm`, `ActivityForm`, `ActivityTimeline`

## Running
Backend:
```bash
cd server
npm install
PORT=4000 DATABASE_URL=postgres://user:pass@localhost:5432/db JWT_SECRET=change npm run dev
```

Frontend:
```bash
cd client
npm install
VITE_API_URL=http://localhost:4000/api npm run dev
```

JWT protection is wired but optional for now; add `Authorization: Bearer <token>` when ready.

