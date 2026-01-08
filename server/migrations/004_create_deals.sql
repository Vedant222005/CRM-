CREATE TYPE deal_stage AS ENUM ('Prospecting', 'Proposal', 'Negotiation', 'Closed Won', 'Closed Lost');

CREATE TABLE IF NOT EXISTS deals (
  id SERIAL PRIMARY KEY,
  title VARCHAR(150) NOT NULL,
  amount NUMERIC(12,2) NOT NULL,
  stage deal_stage NOT NULL,
  lead_id INTEGER NOT NULL REFERENCES leads(id) ON DELETE CASCADE,
  expected_close_date DATE,
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_deals_stage ON deals(stage);
CREATE INDEX IF NOT EXISTS idx_deals_lead ON deals(lead_id);

