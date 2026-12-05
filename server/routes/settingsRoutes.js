import { Router } from 'express';
import {
  getSettings,
  updateSettings,
  updateLogo,
  updateHeroBanners
} from '../controllers/settingsController.js';
import { protect, authorize } from '../middleware/auth.js';
import { upload } from '../services/cloudinary.js';

const router = Router();

// Public route
router.get('/', getSettings);

// Admin routes
router.put('/', protect, authorize('admin'), updateSettings);
router.put('/logo', protect, authorize('admin'), upload.single('logo'), updateLogo);
router.put('/hero-banners', protect, authorize('admin'), upload.array('bannerImages', 5), updateHeroBanners);

export default router;
