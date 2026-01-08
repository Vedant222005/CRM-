# Environment Variables (.env) Configuration

## Frontend `.env` File

**Location:** `client/.env`

### For Local Development (Default)

```env
VITE_API_URL=http://localhost:4000/api
```

### If Backend Runs on Different Port

If your backend runs on port 5000:
```env
VITE_API_URL=http://localhost:5000/api
```

### For Production/Deployed Backend

If your backend is deployed (e.g., Heroku, Railway, etc.):
```env
VITE_API_URL=https://your-api-domain.com/api
```

**Important Notes:**
- ✅ Must start with `http://` or `https://`
- ✅ Must include `/api` at the end (this is the base path)
- ✅ No trailing slash after `/api`
- ✅ Variable name must be `VITE_API_URL` (Vite requires `VITE_` prefix)

---

## Backend `.env` File

**Location:** `server/.env`

```env
# Database Connection
DATABASE_URL=postgresql://postgres:your_password@localhost:5432/crm_db
DB_SSL=false

# Server Port (default: 4000)
PORT=4000

# JWT Secret (use a long random string in production)
JWT_SECRET=your-secret-key-change-in-production-min-32-chars
```

---

## Complete Example Setup

### Step 1: Create `server/.env`

```env
DATABASE_URL=postgresql://postgres:mypassword@localhost:5432/crm_db
DB_SSL=false
PORT=4000
JWT_SECRET=my-super-secret-jwt-key-change-this-in-production-12345
```

### Step 2: Create `client/.env`

```env
VITE_API_URL=http://localhost:4000/api
```

---

## How It Works

1. **Backend** reads `PORT` from `server/.env` and starts on that port (default: 4000)
2. **Frontend** reads `VITE_API_URL` from `client/.env` and uses it for all API calls
3. All API routes are under `/api` (e.g., `/api/leads`, `/api/contacts`)

---

## Testing Your Configuration

### Test Backend:
```bash
cd server
npm run dev
# Should see: "CRM API listening on port 4000"
# Test: http://localhost:4000/api/health
```

### Test Frontend:
```bash
cd client
npm run dev
# Should see: "Local: http://localhost:5173/"
# Open browser and check Network tab - API calls should go to http://localhost:4000/api
```

---

## Common Issues

**❌ "Network Error" or "CORS Error"**
- Check that backend is running
- Verify `VITE_API_URL` matches backend port
- Restart frontend after changing `.env`

**❌ "404 Not Found" on API calls**
- Make sure URL ends with `/api` (not `/api/`)
- Check backend routes are mounted at `/api`

**❌ Environment variable not working**
- Vite requires `VITE_` prefix for frontend variables
- Restart dev server after changing `.env`
- Check file is named exactly `.env` (not `.env.local` or `.env.development`)

---

## Quick Reference

| Environment | Backend URL | Frontend VITE_API_URL |
|------------|-------------|----------------------|
| Local (default) | `http://localhost:4000` | `http://localhost:4000/api` |
| Custom port | `http://localhost:5000` | `http://localhost:5000/api` |
| Production | `https://api.example.com` | `https://api.example.com/api` |

