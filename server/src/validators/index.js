import Joi from 'joi';

export const leadSourceSchema = Joi.object({
  name: Joi.string().min(2).max(100).required(),
});

export const leadSchema = Joi.object({
  name: Joi.string().min(2).max(150).required(),
  email: Joi.string().email().required(),
  phone: Joi.string().max(30).allow('', null),
  company: Joi.string().max(150).allow('', null),
  status: Joi.string()
    .valid('New', 'Qualified', 'Opportunity', 'Negotiation', 'Proposal', 'Won', 'Lost')
    .default('New'),
  source_id: Joi.number().integer().required(),
  value: Joi.number().precision(2).min(0).allow(null),
});

export const leadUpdateSchema = leadSchema.fork(
  ['name', 'email', 'source_id'],
  (schema) => schema.optional(),
);

export const leadStatusSchema = Joi.object({
  status: Joi.string()
    .valid('New', 'Qualified', 'Opportunity', 'Negotiation', 'Proposal', 'Won', 'Lost')
    .required(),
});

export const contactSchema = Joi.object({
  first_name: Joi.string().max(100).required(),
  last_name: Joi.string().max(100).allow('', null),
  email: Joi.string().email().required(),
  phone: Joi.string().max(30).allow('', null),
  company: Joi.string().max(150).allow('', null),
  lead_id: Joi.number().integer().required(),
});

export const dealSchema = Joi.object({
  title: Joi.string().max(150).required(),
  amount: Joi.number().precision(2).min(0).required(),
  stage: Joi.string()
    .valid('Prospecting', 'Proposal', 'Negotiation', 'Closed Won', 'Closed Lost')
    .required(),
  lead_id: Joi.number().integer().required(),
  expected_close_date: Joi.date().allow(null),
});

export const dealUpdateSchema = dealSchema.fork(
  ['title', 'amount', 'stage', 'lead_id'],
  (schema) => schema.optional(),
);

export const activitySchema = Joi.object({
  type: Joi.string().valid('call', 'meeting', 'email', 'note').required(),
  subject: Joi.string().max(150).required(),
  description: Joi.string().allow('', null),
  activity_date: Joi.date().required(),
  lead_id: Joi.number().integer().allow(null),
  deal_id: Joi.number().integer().allow(null),
});

