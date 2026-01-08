import { query } from '../db/pool.js';
import { leadSourceSchema } from '../validators/index.js';

export const listLeadSources = async (req, res, next) => {
  try {
    const { rows } = await query('SELECT id, name, created_at FROM lead_sources ORDER BY name ASC');
    res.json(rows);
  } catch (err) {
    next(err);
  }
};

export const createLeadSource = async (req, res, next) => {
  try {
    const { error, value } = leadSourceSchema.validate(req.body);
    if (error) return res.status(400).json({ message: error.message });
    const { rows } = await query(
      'INSERT INTO lead_sources (name) VALUES ($1) RETURNING id, name, created_at',
      [value.name],
    );
    res.status(201).json(rows[0]);
  } catch (err) {
    if (err.code === '23505') {
      return res.status(409).json({ message: 'Lead source name must be unique' });
    }
    next(err);
  }
};

export const updateLeadSource = async (req, res, next) => {
  try {
    const { error, value } = leadSourceSchema.validate(req.body);
    if (error) return res.status(400).json({ message: error.message });
    const { rows } = await query(
      'UPDATE lead_sources SET name = $1 WHERE id = $2 RETURNING id, name, created_at',
      [value.name, req.params.id],
    );
    if (!rows.length) return res.status(404).json({ message: 'Lead source not found' });
    res.json(rows[0]);
  } catch (err) {
    if (err.code === '23505') {
      return res.status(409).json({ message: 'Lead source name must be unique' });
    }
    next(err);
  }
};

export const deleteLeadSource = async (req, res, next) => {
  try {
    const { rowCount } = await query('DELETE FROM lead_sources WHERE id = $1', [req.params.id]);
    if (!rowCount) return res.status(404).json({ message: 'Lead source not found' });
    res.status(204).send();
  } catch (err) {
    next(err);
  }
};

