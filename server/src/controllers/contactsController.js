import { query } from '../db/pool.js';
import { contactSchema } from '../validators/index.js';

export const listContacts = async (req, res, next) => {
  try {
    const { leadId } = req.query;
    const params = [];
    const where = leadId ? ((params.push(leadId), `WHERE c.lead_id = $1`)) : '';
    const { rows } = await query(
      `SELECT c.*, l.name AS lead_name
       FROM contacts c
       LEFT JOIN leads l ON c.lead_id = l.id
       ${where}
       ORDER BY c.created_at DESC`,
      params,
    );
    res.json(rows);
  } catch (err) {
    next(err);
  }
};

export const createContact = async (req, res, next) => {
  try {
    const { error, value } = contactSchema.validate(req.body);
    if (error) return res.status(400).json({ message: error.message });
    const { rows: leadRows } = await query('SELECT id FROM leads WHERE id = $1', [value.lead_id]);
    if (!leadRows.length) return res.status(404).json({ message: 'Lead not found' });

    const { rows } = await query(
      `INSERT INTO contacts (first_name, last_name, email, phone, company, lead_id)
       VALUES ($1,$2,$3,$4,$5,$6)
       RETURNING *`,
      [
        value.first_name,
        value.last_name || null,
        value.email,
        value.phone || null,
        value.company || null,
        value.lead_id,
      ],
    );
    res.status(201).json(rows[0]);
  } catch (err) {
    if (err.code === '23505') {
      return res.status(409).json({ message: 'Contact email must be unique' });
    }
    next(err);
  }
};

export const updateContact = async (req, res, next) => {
  try {
    const { error, value } = contactSchema.validate(req.body);
    if (error) return res.status(400).json({ message: error.message });
    const params = [
      value.first_name,
      value.last_name || null,
      value.email,
      value.phone || null,
      value.company || null,
      value.lead_id,
      req.params.id,
    ];
    const { rows } = await query(
      `UPDATE contacts
       SET first_name=$1, last_name=$2, email=$3, phone=$4, company=$5, lead_id=$6, updated_at=NOW()
       WHERE id=$7 RETURNING *`,
      params,
    );
    if (!rows.length) return res.status(404).json({ message: 'Contact not found' });
    res.json(rows[0]);
  } catch (err) {
    if (err.code === '23505') {
      return res.status(409).json({ message: 'Contact email must be unique' });
    }
    next(err);
  }
};

export const deleteContact = async (req, res, next) => {
  try {
    const { rowCount } = await query('DELETE FROM contacts WHERE id=$1', [req.params.id]);
    if (!rowCount) return res.status(404).json({ message: 'Contact not found' });
    res.status(204).send();
  } catch (err) {
    next(err);
  }
};

