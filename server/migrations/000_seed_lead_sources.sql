-- Optional: Seed initial lead sources
-- Run this AFTER creating the lead_sources table (001_create_lead_sources.sql)
-- This is optional - you can also create sources via the API

INSERT INTO lead_sources (name) VALUES 
  ('Website')
ON CONFLICT (name) DO NOTHING;

INSERT INTO lead_sources (name) VALUES 
  ('Referral')
ON CONFLICT (name) DO NOTHING;

INSERT INTO lead_sources (name) VALUES 
  ('Social Media')
ON CONFLICT (name) DO NOTHING;

INSERT INTO lead_sources (name) VALUES 
  ('Cold Call')
ON CONFLICT (name) DO NOTHING;

INSERT INTO lead_sources (name) VALUES 
  ('Trade Show')
ON CONFLICT (name) DO NOTHING;

INSERT INTO lead_sources (name) VALUES 
  ('Email Campaign')
ON CONFLICT (name) DO NOTHING;

-- Verify
SELECT * FROM lead_sources ORDER BY name;

