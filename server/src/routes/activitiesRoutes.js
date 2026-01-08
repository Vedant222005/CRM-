import { Router } from 'express';
import {
  listActivities,
  createActivity,
  deleteActivity,
} from '../controllers/activitiesController.js';
import { optionalAuth } from '../middleware/auth.js';

const router = Router();

router.use(optionalAuth);
router.get('/', listActivities);
router.post('/', createActivity);
router.delete('/:id', deleteActivity);

export default router;

