import { Router } from 'express';
import {
  getProjects,
  getProject,
  getFeaturedProjects,
  createProject,
  updateProject,
  deleteProject
} from '../controllers/projectController.js';
import { protect, authorize } from '../middleware/auth.js';
import { upload } from '../services/cloudinary.js';

const router = Router();

// Public routes
router.get('/featured', getFeaturedProjects);
router.get('/', getProjects);
router.get('/:slug', getProject);

// Admin routes
router.post('/', protect, authorize('admin', 'manager'), upload.array('images', 10), createProject);
router.put('/:id', protect, authorize('admin', 'manager'), upload.array('images', 10), updateProject);
router.delete('/:id', protect, authorize('admin'), deleteProject);

export default router;
