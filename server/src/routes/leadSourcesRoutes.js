import { Router } from 'express';
import {
  listLeadSources,
  createLeadSource,
  updateLeadSource,
  deleteLeadSource,
} from '../controllers/leadSourcesController.js';
import { optionalAuth } from '../middleware/auth.js';

const router = Router();

router.use(optionalAuth);
router.get('/', listLeadSources);
router.post('/', createLeadSource);
router.put('/:id', updateLeadSource);
router.delete('/:id', deleteLeadSource);

export default router;

