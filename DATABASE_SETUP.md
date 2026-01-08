# Database Setup Guide

## PostgreSQL Database URL Format

The `DATABASE_URL` follows this pattern:
```
postgresql://username:password@host:port/database_name
```

## Step-by-Step Setup

### 1. Install PostgreSQL
- Download from: https://www.postgresql.org/download/
- Or use a package manager:
  - Windows: `choco install postgresql` or download installer
  - Mac: `brew install postgresql`
  - Linux: `sudo apt-get install postgresql`

### 2. Create Database

Open PostgreSQL command line (psql) or pgAdmin:

```sql
-- Connect to PostgreSQL (default user is usually 'postgres')
-- Then create your database:
CREATE DATABASE crm_db;

-- Optional: Create a dedicated user
CREATE USER crm_user WITH PASSWORD 'your_secure_password';
GRANT ALL PRIVILEGES ON DATABASE crm_db TO crm_user;
```

### 3. Generate DATABASE_URL

Based on your setup, use one of these:

#### Local Development (Default PostgreSQL)
```env
DATABASE_URL=postgresql://postgres:your_password@localhost:5432/crm_db
```

#### Local with Custom User
```env
DATABASE_URL=postgresql://crm_user:your_secure_password@localhost:5432/crm_db
```

#### If PostgreSQL is on Different Port
```env
DATABASE_URL=postgresql://postgres:password@localhost:5433/crm_db
```

#### Cloud Database Examples

**Heroku:**
```env
DATABASE_URL=postgresql://user:pass@ec2-xx-xx-xx.compute-1.amazonaws.com:5432/dbname
```

**Supabase:**
```env
DATABASE_URL=postgresql://postgres.xxxxx:password@aws-0-us-east-1.pooler.supabase.com:6543/postgres
```

**Railway:**
```env
DATABASE_URL=postgresql://postgres:password@containers-us-west-xxx.railway.app:5432/railway
```

**Neon (Serverless):**
```env
DATABASE_URL=postgresql://user:pass@ep-xxx.us-east-2.aws.neon.tech/neondb?sslmode=require
```

### 4. Create `.env` File

In the `server/` folder, create a `.env` file:

```env
# Database
DATABASE_URL=postgresql://postgres:your_password@localhost:5432/crm_db
DB_SSL=false

# Server
PORT=4000

# JWT
JWT_SECRET=your-secret-key-change-in-production
```

### 5. Run Migrations

After setting up the database URL, run the migration files in order:

```bash
# Option 1: Using psql command line
psql -U postgres -d crm_db -f server/migrations/001_create_lead_sources.sql
psql -U postgres -d crm_db -f server/migrations/002_create_leads.sql
psql -U postgres -d crm_db -f server/migrations/003_create_contacts.sql
psql -U postgres -d crm_db -f server/migrations/004_create_deals.sql
psql -U postgres -d crm_db -f server/migrations/005_create_activities.sql

# Option 2: Using pgAdmin GUI
# Open pgAdmin → Right-click on database → Query Tool → Copy/paste SQL from each migration file
```

## Quick Test

Test your connection:

```bash
cd server
node -e "import('dotenv').then(d => { d.default.config(); import('./src/db/pool.js').then(({default: pool}) => pool.query('SELECT NOW()').then(r => { console.log('Connected!', r.rows[0]); process.exit(0); }).catch(e => { console.error('Error:', e.message); process.exit(1); })); });"
```

## Troubleshooting

### "Connection refused"
- Check if PostgreSQL is running: `pg_isready` or check services
- Verify host and port are correct

### "Authentication failed"
- Check username and password
- Verify user has access to the database

### "Database does not exist"
- Create the database first (see step 2)

### SSL Connection Issues
If using a cloud database, you may need:
```env
DB_SSL=true
```

