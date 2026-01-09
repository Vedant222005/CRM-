-- Simple demo seed data for leads and activities to exercise the CRM pipeline and timeline.
-- NOTE: adjust source_ids if your lead_sources table uses different ids.

INSERT INTO leads (name, email, phone, company, status, source_id, value)
VALUES
  ('Acme Corp - John Doe', 'john.doe+acme@example.com', '+1-555-0100', 'Acme Corp', 'New', 1, 15000),
  ('Globex - Jane Smith', 'jane.smith+globex@example.com', '+1-555-0101', 'Globex', 'Qualified', 1, 25000),
  ('Initech - Peter Gibbons', 'peter.gibbons+initech@example.com', '+1-555-0102', 'Initech', 'Opportunity', 2, 40000),
  ('Umbrella - Alice Johnson', 'alice.johnson+umbrella@example.com', '+1-555-0103', 'Umbrella', 'Won', 2, 30000),
  ('Soylent - Bob Brown', 'bob.brown+soylent@example.com', '+1-555-0104', 'Soylent', 'Lost', 3, 12000);

-- Attach a few activities of each type across different leads.
INSERT INTO activities (type, subject, description, activity_date, lead_id, deal_id)
VALUES
  ('call', 'Intro call with Acme', 'Initial discovery call with John from Acme.', NOW() - INTERVAL '5 days', 1, NULL),
  ('email', 'Follow-up email to Acme', 'Shared product overview deck and pricing.', NOW() - INTERVAL '4 days', 1, NULL),
  ('note', 'Internal note on Acme', 'Strong fit, budget confirmed.', NOW() - INTERVAL '3 days', 1, NULL),

  ('meeting', 'Qualification meeting with Globex', 'Reviewed needs and timeline with Jane.', NOW() - INTERVAL '7 days', 2, NULL),
  ('email', 'Send proposal draft to Globex', 'Sent first proposal draft for review.', NOW() - INTERVAL '6 days', 2, NULL),

  ('call', 'Opportunity call with Initech', 'Discussed technical requirements with Peter.', NOW() - INTERVAL '2 days', 3, NULL),
  ('note', 'Opportunity notes - Initech', 'High urgency, looking to close this month.', NOW() - INTERVAL '36 hours', 3, NULL),

  ('meeting', 'Kickoff meeting - Umbrella', 'Project kickoff after closing the deal.', NOW() - INTERVAL '10 days', 4, NULL),

  ('call', 'Lost reason call - Soylent', 'Customer went with competitor due to pricing.', NOW() - INTERVAL '8 days', 5, NULL);

