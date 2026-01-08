import { Router } from 'express';
import {
  listDeals,
  createDeal,
  updateDeal,
  deleteDeal,
  addActivityToDeal,
} from '../controllers/dealsController.js';
import { optionalAuth } from '../middleware/auth.js';

const router = Router();

router.use(optionalAuth);
router.get('/', listDeals);
router.post('/', createDeal);
router.put('/:id', updateDeal);
router.delete('/:id', deleteDeal);
router.post('/:id/activities', addActivityToDeal);

export default router;

