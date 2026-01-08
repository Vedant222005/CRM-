import { Router } from 'express';
import {
  listLeads,
  getLead,
  createLead,
  updateLead,
  deleteLead,
  updateLeadStatus,
  addActivityToLead,
} from '../controllers/leadsController.js';
import { optionalAuth } from '../middleware/auth.js';

const router = Router();

router.use(optionalAuth);

router.get('/', listLeads);
router.post('/', createLead);
router.get('/:id', getLead);
router.put('/:id', updateLead);
router.delete('/:id', deleteLead);
router.put('/:id/status', updateLeadStatus);
router.post('/:id/activities', addActivityToLead);

export default router;

