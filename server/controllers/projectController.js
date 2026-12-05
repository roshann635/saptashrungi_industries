import Project from '../models/Project.js';
import { uploadToCloudinary, deleteFromCloudinary } from '../services/cloudinary.js';

/**
 * @desc    Get projects with pagination and category filter
 * @route   GET /api/projects
 * @access  Public
 */
export const getProjects = async (req, res, next) => {
  try {
    const page = parseInt(req.query.page, 10) || 1;
    const limit = parseInt(req.query.limit, 10) || 12;
    const skip = (page - 1) * limit;

    const filter = {};

    // Public requests only see published projects
    if (!req.user) {
      filter.published = true;
    } else if (req.query.published !== undefined) {
      filter.published = req.query.published === 'true';
    }

    // Filter by category
    if (req.query.category) {
      filter.category = req.query.category;
    }

    // Filter by featured
    if (req.query.featured === 'true') {
      filter.featured = true;
    }

    // Sorting
    let sort = { createdAt: -1 };
    if (req.query.sort === 'oldest') {
      sort = { createdAt: 1 };
    }

    const [projects, total] = await Promise.all([
      Project.find(filter)
        .sort(sort)
        .skip(skip)
        .limit(limit),
      Project.countDocuments(filter)
    ]);

    res.json({
      success: true,
      data: projects,
      pagination: {
        page,
        limit,
        total,
        pages: Math.ceil(total / limit)
      }
    });
  } catch (error) {
    next(error);
  }
};

/**
 * @desc    Get single project by slug
 * @route   GET /api/projects/:slug
 * @access  Public
 */
export const getProject = async (req, res, next) => {
  try {
    const project = await Project.findOne({ slug: req.params.slug });

    if (!project) {
      return res.status(404).json({
        success: false,
        message: 'Project not found'
      });
    }

    res.json({
      success: true,
      data: project
    });
  } catch (error) {
    next(error);
  }
};

/**
 * @desc    Get featured projects
 * @route   GET /api/projects/featured
 * @access  Public
 */
export const getFeaturedProjects = async (req, res, next) => {
  try {
    const limit = parseInt(req.query.limit, 10) || 6;

    const projects = await Project.find({ featured: true, published: true })
      .sort({ createdAt: -1 })
      .limit(limit);

    res.json({
      success: true,
      data: projects
    });
  } catch (error) {
    next(error);
  }
};

/**
 * @desc    Create project
 * @route   POST /api/projects
 * @access  Private (Admin)
 */
export const createProject = async (req, res, next) => {
  try {
    const projectData = { ...req.body };

    // Parse JSON fields if they come as strings
    const jsonFields = ['furnitureSupplied'];
    for (const field of jsonFields) {
      if (typeof projectData[field] === 'string') {
        try {
          projectData[field] = JSON.parse(projectData[field]);
        } catch {
          // leave as-is
        }
      }
    }

    // Handle multiple image uploads
    if (req.files && req.files.length > 0) {
      const imagePromises = req.files.map((file, index) =>
        uploadToCloudinary(file.buffer, 'saptashrungi/projects').then(result => ({
          url: result.url,
          publicId: result.publicId,
          alt: projectData.title || '',
          isPrimary: index === 0
        }))
      );
      projectData.images = await Promise.all(imagePromises);
    }

    const project = await Project.create(projectData);

    res.status(201).json({
      success: true,
      data: project
    });
  } catch (error) {
    next(error);
  }
};

/**
 * @desc    Update project
 * @route   PUT /api/projects/:id
 * @access  Private (Admin)
 */
export const updateProject = async (req, res, next) => {
  try {
    let project = await Project.findById(req.params.id);

    if (!project) {
      return res.status(404).json({
        success: false,
        message: 'Project not found'
      });
    }

    const updateData = { ...req.body };

    // Parse JSON fields if they come as strings
    const jsonFields = ['furnitureSupplied', 'images'];
    for (const field of jsonFields) {
      if (typeof updateData[field] === 'string') {
        try {
          updateData[field] = JSON.parse(updateData[field]);
        } catch {
          // leave as-is
        }
      }
    }

    // Handle new image uploads
    if (req.files && req.files.length > 0) {
      const imagePromises = req.files.map(file =>
        uploadToCloudinary(file.buffer, 'saptashrungi/projects').then(result => ({
          url: result.url,
          publicId: result.publicId,
          alt: updateData.title || project.title || '',
          isPrimary: false
        }))
      );
      const newImages = await Promise.all(imagePromises);

      // Merge with existing images if not explicitly replaced
      if (updateData.images) {
        updateData.images = [...updateData.images, ...newImages];
      } else {
        updateData.images = [...(project.images || []), ...newImages];
      }
    }

    // Apply updates to document so pre-save hooks (slug generation) run
    Object.keys(updateData).forEach(key => {
      project[key] = updateData[key];
    });

    await project.save();

    res.json({
      success: true,
      data: project
    });
  } catch (error) {
    next(error);
  }
};

/**
 * @desc    Delete project
 * @route   DELETE /api/projects/:id
 * @access  Private (Admin)
 */
export const deleteProject = async (req, res, next) => {
  try {
    const project = await Project.findById(req.params.id);

    if (!project) {
      return res.status(404).json({
        success: false,
        message: 'Project not found'
      });
    }

    // Delete images from Cloudinary
    if (project.images && project.images.length > 0) {
      const deletePromises = project.images
        .filter(img => img.publicId)
        .map(img => deleteFromCloudinary(img.publicId));
      await Promise.all(deletePromises);
    }

    await Project.findByIdAndDelete(req.params.id);

    res.json({
      success: true,
      message: 'Project deleted successfully'
    });
  } catch (error) {
    next(error);
  }
};
