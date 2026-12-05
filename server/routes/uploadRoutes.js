import { Router } from 'express';
import { protect, authorize } from '../middleware/auth.js';
import { upload, uploadToCloudinary } from '../services/cloudinary.js';

const router = Router();

/**
 * @desc    Upload a single image
 * @route   POST /api/upload
 * @access  Private (Admin)
 */
router.post('/', protect, authorize('admin', 'manager'), upload.single('image'), async (req, res, next) => {
  try {
    if (!req.file) {
      return res.status(400).json({
        success: false,
        message: 'Please upload an image'
      });
    }

    const folder = req.body.folder || 'saptashrungi/uploads';
    const result = await uploadToCloudinary(req.file.buffer, folder);

    res.json({
      success: true,
      data: {
        url: result.url,
        publicId: result.publicId
      }
    });
  } catch (error) {
    next(error);
  }
});

/**
 * @desc    Upload multiple images
 * @route   POST /api/upload/multiple
 * @access  Private (Admin)
 */
router.post('/multiple', protect, authorize('admin', 'manager'), upload.array('images', 10), async (req, res, next) => {
  try {
    if (!req.files || req.files.length === 0) {
      return res.status(400).json({
        success: false,
        message: 'Please upload at least one image'
      });
    }

    const folder = req.body.folder || 'saptashrungi/uploads';

    const uploadPromises = req.files.map(file =>
      uploadToCloudinary(file.buffer, folder)
    );

    const results = await Promise.all(uploadPromises);

    res.json({
      success: true,
      data: results.map(r => ({ url: r.url, publicId: r.publicId }))
    });
  } catch (error) {
    next(error);
  }
});

export default router;
