import { Router } from 'express';
import {
  getProducts,
  getProduct,
  getFeaturedProducts,
  searchProducts,
  createProduct,
  updateProduct,
  deleteProduct,
  uploadProductImages
} from '../controllers/productController.js';
import { protect, authorize } from '../middleware/auth.js';
import { productValidation } from '../middleware/validate.js';
import { upload } from '../services/cloudinary.js';

const router = Router();

// Public routes (order matters: specific routes before parameterized)
router.get('/featured', getFeaturedProducts);
router.get('/search', searchProducts);
router.get('/', getProducts);
router.get('/:slug', getProduct);

// Admin routes
router.post('/', protect, authorize('admin', 'manager'), upload.array('images', 10), productValidation, createProduct);
router.put('/:id', protect, authorize('admin', 'manager'), upload.array('images', 10), updateProduct);
router.delete('/:id', protect, authorize('admin'), deleteProduct);
router.post('/:id/images', protect, authorize('admin', 'manager'), upload.array('images', 10), uploadProductImages);

export default router;
