import Testimonial from '../models/Testimonial.js';
import { uploadToCloudinary, deleteFromCloudinary } from '../services/cloudinary.js';

/**
 * @desc    Get published testimonials
 * @route   GET /api/testimonials
 * @access  Public
 */
export const getTestimonials = async (req, res, next) => {
  try {
    const filter = {};

    // Public requests only see published testimonials
    if (!req.user) {
      filter.published = true;
    } else if (req.query.all !== 'true') {
      filter.published = true;
    }

    const testimonials = await Testimonial.find(filter)
      .sort({ displayOrder: 1, createdAt: -1 });

    res.json({
      success: true,
      data: testimonials
    });
  } catch (error) {
    next(error);
  }
};

/**
 * @desc    Create testimonial
 * @route   POST /api/testimonials
 * @access  Private (Admin)
 */
export const createTestimonial = async (req, res, next) => {
  try {
    const testimonialData = { ...req.body };

    // Handle image upload
    if (req.file) {
      const result = await uploadToCloudinary(req.file.buffer, 'saptashrungi/testimonials');
      testimonialData.image = { url: result.url, publicId: result.publicId };
    }

    const testimonial = await Testimonial.create(testimonialData);

    res.status(201).json({
      success: true,
      data: testimonial
    });
  } catch (error) {
    next(error);
  }
};

/**
 * @desc    Update testimonial
 * @route   PUT /api/testimonials/:id
 * @access  Private (Admin)
 */
export const updateTestimonial = async (req, res, next) => {
  try {
    const testimonial = await Testimonial.findById(req.params.id);

    if (!testimonial) {
      return res.status(404).json({
        success: false,
        message: 'Testimonial not found'
      });
    }

    const updateData = { ...req.body };

    // Handle image upload
    if (req.file) {
      // Delete old image from Cloudinary
      if (testimonial.image && testimonial.image.publicId) {
        await deleteFromCloudinary(testimonial.image.publicId);
      }
      const result = await uploadToCloudinary(req.file.buffer, 'saptashrungi/testimonials');
      updateData.image = { url: result.url, publicId: result.publicId };
    }

    const updatedTestimonial = await Testimonial.findByIdAndUpdate(
      req.params.id,
      updateData,
      { new: true, runValidators: true }
    );

    res.json({
      success: true,
      data: updatedTestimonial
    });
  } catch (error) {
    next(error);
  }
};

/**
 * @desc    Delete testimonial
 * @route   DELETE /api/testimonials/:id
 * @access  Private (Admin)
 */
export const deleteTestimonial = async (req, res, next) => {
  try {
    const testimonial = await Testimonial.findById(req.params.id);

    if (!testimonial) {
      return res.status(404).json({
        success: false,
        message: 'Testimonial not found'
      });
    }

    // Delete image from Cloudinary
    if (testimonial.image && testimonial.image.publicId) {
      await deleteFromCloudinary(testimonial.image.publicId);
    }

    await Testimonial.findByIdAndDelete(req.params.id);

    res.json({
      success: true,
      message: 'Testimonial deleted successfully'
    });
  } catch (error) {
    next(error);
  }
};
