# Post-Migration Setup Guide

## ✅ After Running Migrations - Next Steps

### Step 1: Verify Database Tables

Check that all tables were created successfully:

```sql
-- Connect to your database and run:
\dt

-- Or query:
SELECT table_name 
FROM information_schema.tables 
WHERE table_schema = 'public' 
ORDER BY table_name;
```

You should see:
- `lead_sources`
- `leads`
- `contacts`
- `deals`
- `activities`

---

### Step 2: Set Up Backend Environment

1. **Create `.env` file in `server/` folder:**

```env
# Database (use your actual credentials)
DATABASE_URL=postgresql://postgres:your_password@localhost:5432/crm_db
DB_SSL=false

# Server
PORT=4000

# JWT
JWT_SECRET=your-secret-key-change-in-production-min-32-chars
```

2. **Install backend dependencies:**

```bash
cd server
npm install
```

3. **Test database connection:**

```bash
# Quick test (optional)
node -e "import('dotenv').then(d => { d.default.config(); import('./src/db/pool.js').then(({default: pool}) => pool.query('SELECT NOW()').then(r => { console.log('✅ Connected!', r.rows[0]); process.exit(0); }).catch(e => { console.error('❌ Error:', e.message); process.exit(1); })); });"
```

4. **Start the backend server:**

```bash
npm run dev
```

You should see:
```
CRM API listening on port 4000
```

**Test the API:**
- Open browser: `http://localhost:4000/api/health`
- Should return: `{"status":"ok","module":"crm"}`

---

### Step 3: Set Up Frontend Environment

1. **Create `.env` file in `client/` folder:**

```env
VITE_API_URL=http://localhost:4000/api
```

2. **Install frontend dependencies:**

```bash
cd client
npm install
```

3. **Start the frontend:**

```bash
npm run dev
```

You should see:
```
VITE v5.x.x  ready in xxx ms

➜  Local:   http://localhost:5173/
```

4. **Open the application:**
   - Open `http://localhost:5173` in your browser
   - You should see the CRM interface

---

### Step 4: (Optional) Seed Initial Data

Create some sample data to test the system:

**Option A: Using SQL (Quick)**

```sql
-- Insert sample lead sources
INSERT INTO lead_sources (name) VALUES 
  ('Website'),
  ('Referral'),
  ('Social Media'),
  ('Cold Call'),
  ('Trade Show');

-- Insert a sample lead
INSERT INTO leads (name, email, phone, company, status, source_id, value)
VALUES 
  ('John Doe', 'john@example.com', '+1234567890', 'Acme Corp', 'New', 1, 5000.00);
```

**Option B: Using API (Recommended)**

1. **Create Lead Sources:**
```bash
# Using curl or Postman
POST http://localhost:4000/api/lead-sources
Content-Type: application/json

{
  "name": "Website"
}
```

2. **Create a Lead:**
```bash
POST http://localhost:4000/api/leads
Content-Type: application/json

{
  "name": "John Doe",
  "email": "john@example.com",
  "phone": "+1234567890",
  "company": "Acme Corp",
  "status": "New",
  "source_id": 1,
  "value": 5000.00
}
```

---

### Step 5: Verify Everything Works

**Backend API Tests:**

1. **Health Check:**
   ```
   GET http://localhost:4000/api/health
   ```

2. **Get Lead Sources:**
   ```
   GET http://localhost:4000/api/lead-sources
   ```

3. **Get Leads:**
   ```
   GET http://localhost:4000/api/leads
   ```

**Frontend Tests:**

1. Navigate to Leads page
2. Try creating a new lead
3. Test filters (status, source, search)
4. View lead details
5. Add an activity
6. Convert lead to deal

---

### Step 6: Common Issues & Solutions

**❌ "Cannot connect to database"**
- Check `DATABASE_URL` in `.env` is correct
- Verify PostgreSQL is running
- Test connection: `psql -U postgres -d crm_db`

**❌ "Port 4000 already in use"**
- Change `PORT` in `server/.env` to another port (e.g., 4001)
- Update `VITE_API_URL` in `client/.env` accordingly

**❌ "CORS error"**
- Backend should handle CORS automatically
- Check that backend is running on correct port

**❌ "Module not found" errors**
- Run `npm install` in both `server/` and `client/` folders
- Delete `node_modules` and `package-lock.json`, then reinstall

**❌ Frontend can't connect to API**
- Verify `VITE_API_URL` in `client/.env` matches backend port
- Check backend is running
- Restart frontend after changing `.env`

---

### Step 7: Development Workflow

**Terminal 1 - Backend:**
```bash
cd server
npm run dev
```

**Terminal 2 - Frontend:**
```bash
cd client
npm run dev
```

**Terminal 3 - Database (if needed):**
```bash
psql -U postgres -d crm_db
```

---

## 🎉 You're Ready!

Your CRM module is now fully set up and running. You can:

- ✅ Create and manage leads
- ✅ Track activities
- ✅ Convert leads to deals
- ✅ Filter and search leads
- ✅ View lead timelines

**Next Steps:**
- Add more lead sources
- Create sample leads and contacts
- Test all CRUD operations
- Customize the UI as needed

