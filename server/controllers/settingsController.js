import SiteSettings from '../models/SiteSettings.js';
import { uploadToCloudinary, deleteFromCloudinary } from '../services/cloudinary.js';

/**
 * @desc    Get site settings (public, excludes sensitive fields)
 * @route   GET /api/settings
 * @access  Public
 */
export const getSettings = async (req, res, next) => {
  try {
    const settings = await SiteSettings.getSettings();

    // Create a plain object and exclude sensitive/internal fields for public access
    const settingsObj = settings.toObject();

    if (!req.user) {
      delete settingsObj.analytics;
      delete settingsObj.__v;
    }

    res.json({
      success: true,
      data: settingsObj
    });
  } catch (error) {
    next(error);
  }
};

/**
 * @desc    Update site settings
 * @route   PUT /api/settings
 * @access  Private (Admin)
 */
export const updateSettings = async (req, res, next) => {
  try {
    let settings = await SiteSettings.getSettings();

    const allowedFields = [
      'companyName', 'tagline', 'phone', 'whatsapp', 'email',
      'factoryAddress', 'branchAddress', 'socialMedia', 'businessHours',
      'seo', 'aboutContent', 'manufacturingContent', 'analytics', 'newsletter'
    ];

    const updateData = {};
    for (const field of allowedFields) {
      if (req.body[field] !== undefined) {
        updateData[field] = req.body[field];
      }
    }

    // Parse JSON fields if they come as strings (from multipart form data)
    for (const field of allowedFields) {
      if (typeof updateData[field] === 'string') {
        try {
          updateData[field] = JSON.parse(updateData[field]);
        } catch {
          // leave as-is if not valid JSON
        }
      }
    }

    Object.assign(settings, updateData);
    await settings.save();

    res.json({
      success: true,
      data: settings
    });
  } catch (error) {
    next(error);
  }
};

/**
 * @desc    Update logo
 * @route   PUT /api/settings/logo
 * @access  Private (Admin)
 */
export const updateLogo = async (req, res, next) => {
  try {
    if (!req.file) {
      return res.status(400).json({
        success: false,
        message: 'Please upload a logo image'
      });
    }

    const settings = await SiteSettings.getSettings();

    // Delete old logo from Cloudinary
    if (settings.logo && settings.logo.publicId) {
      await deleteFromCloudinary(settings.logo.publicId);
    }

    const result = await uploadToCloudinary(req.file.buffer, 'saptashrungi/branding');

    settings.logo = { url: result.url, publicId: result.publicId };
    await settings.save();

    res.json({
      success: true,
      data: settings.logo
    });
  } catch (error) {
    next(error);
  }
};

/**
 * @desc    Update hero banners
 * @route   PUT /api/settings/hero-banners
 * @access  Private (Admin)
 */
export const updateHeroBanners = async (req, res, next) => {
  try {
    const settings = await SiteSettings.getSettings();

    let bannersData = req.body.banners;

    // Parse if string
    if (typeof bannersData === 'string') {
      try {
        bannersData = JSON.parse(bannersData);
      } catch {
        return res.status(400).json({
          success: false,
          message: 'Invalid banners data format'
        });
      }
    }

    // Handle banner image uploads
    if (req.files && req.files.length > 0) {
      for (let i = 0; i < req.files.length; i++) {
        const file = req.files[i];
        const result = await uploadToCloudinary(file.buffer, 'saptashrungi/banners');

        // Match file to banner by field name pattern: bannerImage_0, bannerImage_1, etc.
        const fieldMatch = file.fieldname.match(/bannerImage_(\d+)/);
        const bannerIndex = fieldMatch ? parseInt(fieldMatch[1], 10) : i;

        if (bannersData && bannersData[bannerIndex]) {
          bannersData[bannerIndex].image = { url: result.url, publicId: result.publicId };
        }
      }
    }

    if (bannersData && Array.isArray(bannersData)) {
      // Delete removed banner images from Cloudinary
      const existingPublicIds = (settings.heroBanners || [])
        .filter(b => b.image && b.image.publicId)
        .map(b => b.image.publicId);

      const newPublicIds = bannersData
        .filter(b => b.image && b.image.publicId)
        .map(b => b.image.publicId);

      const removedIds = existingPublicIds.filter(id => !newPublicIds.includes(id));
      await Promise.all(removedIds.map(id => deleteFromCloudinary(id)));

      settings.heroBanners = bannersData;
    }

    await settings.save();

    res.json({
      success: true,
      data: settings.heroBanners
    });
  } catch (error) {
    next(error);
  }
};
