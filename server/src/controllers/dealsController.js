import { query } from '../db/pool.js';
import { dealSchema, dealUpdateSchema, activitySchema } from '../validators/index.js';

export const listDeals = async (req, res, next) => {
  try {
    const { leadId } = req.query;
    const params = [];
    const where = leadId ? ((params.push(leadId), 'WHERE d.lead_id = $1')) : '';
    const { rows } = await query(
      `SELECT d.*, l.name AS lead_name
       FROM deals d
       LEFT JOIN leads l ON d.lead_id = l.id
       ${where}
       ORDER BY d.created_at DESC`,
      params,
    );
    res.json(rows);
  } catch (err) {
    next(err);
  }
};

export const createDeal = async (req, res, next) => {
  try {
    const { error, value } = dealSchema.validate(req.body);
    if (error) return res.status(400).json({ message: error.message });
    const { rows: leadRows } = await query('SELECT id FROM leads WHERE id = $1', [value.lead_id]);
    if (!leadRows.length) return res.status(404).json({ message: 'Lead not found' });
    const { rows } = await query(
      `INSERT INTO deals (title, amount, stage, lead_id, expected_close_date)
       VALUES ($1,$2,$3,$4,$5) RETURNING *`,
      [
        value.title,
        value.amount,
        value.stage,
        value.lead_id,
        value.expected_close_date || null,
      ],
    );
    res.status(201).json(rows[0]);
  } catch (err) {
    next(err);
  }
};

export const updateDeal = async (req, res, next) => {
  try {
    const { error, value } = dealUpdateSchema.validate(req.body);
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
      `UPDATE deals SET ${fields.join(', ')}, updated_at = NOW() WHERE id=$${params.length} RETURNING *`,
      params,
    );
    if (!rows.length) return res.status(404).json({ message: 'Deal not found' });
    res.json(rows[0]);
  } catch (err) {
    next(err);
  }
};

export const deleteDeal = async (req, res, next) => {
  try {
    const { rowCount } = await query('DELETE FROM deals WHERE id=$1', [req.params.id]);
    if (!rowCount) return res.status(404).json({ message: 'Deal not found' });
    res.status(204).send();
  } catch (err) {
    next(err);
  }
};

export const addActivityToDeal = async (req, res, next) => {
  try {
    const basePayload = { ...req.body, deal_id: Number(req.params.id), lead_id: null };
    const { error, value } = activitySchema.validate(basePayload);
    if (error) return res.status(400).json({ message: error.message });
    const { rows: dealRows } = await query('SELECT id FROM deals WHERE id = $1', [
      req.params.id,
    ]);
    if (!dealRows.length) return res.status(404).json({ message: 'Deal not found' });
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

