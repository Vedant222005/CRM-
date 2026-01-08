CREATE TYPE lead_status AS ENUM ('New', 'Qualified', 'Opportunity', 'Negotiation', 'Proposal', 'Won', 'Lost');

CREATE TABLE IF NOT EXISTS leads (
  id SERIAL PRIMARY KEY,
  name VARCHAR(150) NOT NULL,
  email VARCHAR(150) NOT NULL UNIQUE,
  phone VARCHAR(30),
  company VARCHAR(150),
  status lead_status NOT NULL DEFAULT 'New',
  source_id INTEGER NOT NULL REFERENCES lead_sources(id) ON DELETE RESTRICT,
  value NUMERIC(12,2),
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_leads_status ON leads(status);
CREATE INDEX IF NOT EXISTS idx_leads_source ON leads(source_id);
CREATE INDEX IF NOT EXISTS idx_leads_email ON leads(email);

