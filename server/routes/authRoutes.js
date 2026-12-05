import { Router } from 'express';
import { setup, login, getMe, register, updatePassword } from '../controllers/authController.js';
import { protect, authorize } from '../middleware/auth.js';
import { loginValidation } from '../middleware/validate.js';

const router = Router();

// Public routes
router.post('/setup', setup);
router.post('/login', loginValidation, login);

// Protected routes
router.get('/me', protect, getMe);
router.post('/register', protect, authorize('admin'), register);
router.put('/update-password', protect, updatePassword);

export default router;
