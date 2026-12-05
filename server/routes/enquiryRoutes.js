import { Router } from 'express';
import {
  createEnquiry,
  getEnquiries,
  getEnquiry,
  updateEnquiryStatus,
  addInternalNote,
  getEnquiryStats
} from '../controllers/enquiryController.js';
import { protect, authorize } from '../middleware/auth.js';
import { enquiryValidation } from '../middleware/validate.js';

const router = Router();

// Public routes
router.post('/', enquiryValidation, createEnquiry);

// Admin routes
router.get('/stats', protect, authorize('admin', 'manager'), getEnquiryStats);
router.get('/', protect, authorize('admin', 'manager'), getEnquiries);
router.get('/:id', protect, authorize('admin', 'manager'), getEnquiry);
router.put('/:id/status', protect, authorize('admin', 'manager'), updateEnquiryStatus);
router.post('/:id/notes', protect, authorize('admin', 'manager'), addInternalNote);

export default router;
