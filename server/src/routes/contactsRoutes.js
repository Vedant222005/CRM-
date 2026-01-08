import { Router } from 'express';
import {
  listContacts,
  createContact,
  updateContact,
  deleteContact,
} from '../controllers/contactsController.js';
import { optionalAuth } from '../middleware/auth.js';

const router = Router();

router.use(optionalAuth);
router.get('/', listContacts);
router.post('/', createContact);
router.put('/:id', updateContact);
router.delete('/:id', deleteContact);

export default router;

