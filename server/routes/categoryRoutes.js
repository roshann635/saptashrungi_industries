import { Router } from 'express';
import {
  getCategories,
  getCategory,
  createCategory,
  updateCategory,
  deleteCategory
} from '../controllers/categoryController.js';
import { protect, authorize } from '../middleware/auth.js';
import { categoryValidation } from '../middleware/validate.js';
import { upload } from '../services/cloudinary.js';

const router = Router();

// Public routes
router.get('/', getCategories);
router.get('/:slug', getCategory);

// Admin routes
router.post('/', protect, authorize('admin', 'manager'), upload.single('image'), categoryValidation, createCategory);
router.put('/:id', protect, authorize('admin', 'manager'), upload.single('image'), updateCategory);
router.delete('/:id', protect, authorize('admin'), deleteCategory);

export default router;
