import { Router } from 'express';
import {
  getTestimonials,
  createTestimonial,
  updateTestimonial,
  deleteTestimonial
} from '../controllers/testimonialController.js';
import { protect, authorize } from '../middleware/auth.js';
import { upload } from '../services/cloudinary.js';

const router = Router();

// Public routes
router.get('/', getTestimonials);

// Admin routes
router.post('/', protect, authorize('admin', 'manager'), upload.single('image'), createTestimonial);
router.put('/:id', protect, authorize('admin', 'manager'), upload.single('image'), updateTestimonial);
router.delete('/:id', protect, authorize('admin'), deleteTestimonial);

export default router;
