import { query } from '../db/pool.js';
import {
  leadSchema,
  leadUpdateSchema,
  leadStatusSchema,
  activitySchema,
} from '../validators/index.js';

const buildLeadFilters = ({ status, source, search }) => {
  const clauses = [];
  const values = [];

  if (status) {
    values.push(status);
    clauses.push(`l.status = $${values.length}`);
  }

  if (source) {
    values.push(source);
    clauses.push(`ls.name ILIKE $${values.length}`);
  }

  if (search) {
    values.push(`%${search}%`);
    clauses.push(`(l.name ILIKE $${values.length} OR l.email ILIKE $${values.length} OR l.company ILIKE $${values.length})`);
  }

  return { clauses, values };
};

export const listLeads = async (req, res, next) => {
  try {
    const { clauses, values } = buildLeadFilters(req.query);
    const where = clauses.length ? `WHERE ${clauses.join(' AND ')}` : '';
    const sql = `
      SELECT l.*, ls.name AS source_name
      FROM leads l
      LEFT JOIN lead_sources ls ON l.source_id = ls.id
      ${where}
      ORDER BY l.created_at DESC
    `;
    const { rows } = await query(sql, values);
    res.json(rows);
  } catch (err) {
    next(err);
  }
};

export const getLead = async (req, res, next) => {
  try {
    const { rows } = await query(
      `SELECT l.*, ls.name AS source_name
       FROM leads l
       LEFT JOIN lead_sources ls ON l.source_id = ls.id
       WHERE l.id = $1`,
      [req.params.id],
    );
    if (!rows.length) return res.status(404).json({ message: 'Lead not found' });
    const lead = rows[0];
    const { rows: activities } = await query(
      'SELECT * FROM activities WHERE lead_id = $1 ORDER BY activity_date DESC',
      [req.params.id],
    );
    lead.activities = activities;
    res.json(lead);
  } catch (err) {
    next(err);
  }
};

export const createLead = async (req, res, next) => {
  try {
    const { error, value } = leadSchema.validate(req.body);
    if (error) return res.status(400).json({ message: error.message });
    const params = [
      value.name,
      value.email,
      value.phone || null,
      value.company || null,
      value.status || 'New',
      value.source_id,
      value.value ?? null,
    ];
    const { rows } = await query(
      `INSERT INTO leads (name, email, phone, company, status, source_id, value)
       VALUES ($1,$2,$3,$4,$5,$6,$7)
       RETURNING *`,
      params,
    );
    res.status(201).json(rows[0]);
  } catch (err) {
    if (err.code === '23505') {
      return res.status(409).json({ message: 'Lead email must be unique' });
    }
    next(err);
  }
};

export const updateLead = async (req, res, next) => {
  try {
    const { error, value } = leadUpdateSchema.validate(req.body);
    if (error) return res.status(400).json({ message: error.message });

    const fields = [];
    const params = [];
    Object.entries(value).forEach(([key, val]) => {
      params.push(val);
      fields.push(`${key} = $${params.length}`);
    });
    if (!fields.length) return res.status(400).json({ message: 'No fields to update' });
    params.push(req.params.id);
    const { rows } = await query(
      `UPDATE leads SET ${fields.join(', ')}, updated_at = NOW() WHERE id = $${params.length} RETURNING *`,
      params,
    );
    if (!rows.length) return res.status(404).json({ message: 'Lead not found' });
    res.json(rows[0]);
  } catch (err) {
    if (err.code === '23505') {
      return res.status(409).json({ message: 'Lead email must be unique' });
    }
    next(err);
  }
};

export const deleteLead = async (req, res, next) => {
  try {
    const { rowCount } = await query('DELETE FROM leads WHERE id = $1', [req.params.id]);
    if (!rowCount) return res.status(404).json({ message: 'Lead not found' });
    res.status(204).send();
  } catch (err) {
    next(err);
  }
};

export const updateLeadStatus = async (req, res, next) => {
  try {
    const { error, value } = leadStatusSchema.validate(req.body);
    if (error) return res.status(400).json({ message: error.message });

    // Centralised, strict pipeline definition for leads.
    // The UI will only surface transitions that are allowed here.
    const allowed = {
      New: ['Qualified', 'Lost'],
      Qualified: ['Opportunity', 'Lost'],
      Opportunity: ['Won', 'Lost'],
      Won: [],
      Lost: [],
    };

    const { rows: currentRows } = await query('SELECT status FROM leads WHERE id = $1', [
      req.params.id,
    ]);
    if (!currentRows.length) return res.status(404).json({ message: 'Lead not found' });
    const currentStatus = currentRows[0].status;
    if (allowed[currentStatus] && !allowed[currentStatus].includes(value.status)) {
      return res.status(400).json({
        message: `Invalid status transition from ${currentStatus} to ${value.status}`,
      });
    }
    const { rows } = await query(
      'UPDATE leads SET status = $1, updated_at = NOW() WHERE id = $2 RETURNING *',
      [value.status, req.params.id],
    );
    res.json(rows[0]);
  } catch (err) {
    next(err);
  }
};

export const addActivityToLead = async (req, res, next) => {
  try {
    const basePayload = { ...req.body, lead_id: Number(req.params.id), deal_id: null };
    const { error, value } = activitySchema.validate(basePayload);
    if (error) return res.status(400).json({ message: error.message });
    const { rows: leadRows } = await query('SELECT id FROM leads WHERE id = $1', [
      req.params.id,
    ]);
    if (!leadRows.length) return res.status(404).json({ message: 'Lead not found' });

    const { rows } = await query(
      `INSERT INTO activities (type, subject, description, activity_date, lead_id, deal_id)
       VALUES ($1,$2,$3,$4,$5,$6) RETURNING *`,
      [
        value.type,
        value.subject,
        value.description || null,
        value.activity_date,
        value.lead_id,
        value.deal_id,
      ],
    );
    res.status(201).json(rows[0]);
  } catch (err) {
    next(err);
  }
};

