import { query } from '../db/pool.js';
import { activitySchema } from '../validators/index.js';

export const listActivities = async (req, res, next) => {
  try {
    // Support both snake_case and camelCase query params for flexibility:
    // - lead_id / deal_id (documented)
    // - leadId / dealId (internal usage)
    const leadId = req.query.lead_id || req.query.leadId;
    const dealId = req.query.deal_id || req.query.dealId;
    const clauses = [];
    const params = [];
    if (leadId) {
      params.push(leadId);
      clauses.push(`lead_id = $${params.length}`);
    }
    if (dealId) {
      params.push(dealId);
      clauses.push(`deal_id = $${params.length}`);
    }
    const where = clauses.length ? `WHERE ${clauses.join(' AND ')}` : '';
    const { rows } = await query(
      `SELECT * FROM activities ${where} ORDER BY activity_date DESC, created_at DESC`,
      params,
    );
    res.json(rows);
  } catch (err) {
    next(err);
  }
};

export const createActivity = async (req, res, next) => {
  try {
    const { error, value } = activitySchema.validate(req.body);
    if (error) return res.status(400).json({ message: error.message });
    const { rows } = await query(
      `INSERT INTO activities (type, subject, description, activity_date, lead_id, deal_id)
       VALUES ($1,$2,$3,$4,$5,$6) RETURNING *`,
      [
        value.type,
        value.subject,
        value.description || null,
        value.activity_date,
        value.lead_id || null,
        value.deal_id || null,
      ],
    );
    res.status(201).json(rows[0]);
  } catch (err) {
    next(err);
  }
};

export const deleteActivity = async (req, res, next) => {
  try {
    const { rowCount } = await query('DELETE FROM activities WHERE id=$1', [req.params.id]);
    if (!rowCount) return res.status(404).json({ message: 'Activity not found' });
    res.status(204).send();
  } catch (err) {
    next(err);
  }
};

