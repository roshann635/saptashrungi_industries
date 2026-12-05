import Product from '../models/Product.js';
import Category from '../models/Category.js';
import { uploadToCloudinary, deleteFromCloudinary } from '../services/cloudinary.js';

/**
 * @desc    Get products with pagination, filtering, sorting
 * @route   GET /api/products
 * @access  Public
 */
export const getProducts = async (req, res, next) => {
  try {
    const page = parseInt(req.query.page, 10) || 1;
    const limit = parseInt(req.query.limit, 10) || 12;
    const skip = (page - 1) * limit;

    const filter = {};

    // Public requests only see published products
    if (!req.user) {
      filter.published = true;
    } else if (req.query.published !== undefined) {
      filter.published = req.query.published === 'true';
    }

    // Filter by category (by ID or slug)
    if (req.query.category) {
      // Try to find category by slug first
      const category = await Category.findOne({ slug: req.query.category });
      if (category) {
        filter.category = category._id;
      } else {
        // Assume it's an ObjectId
        filter.category = req.query.category;
      }
    }

    // Filter by featured
    if (req.query.featured === 'true') {
      filter.featured = true;
    }

    // Filter by materials
    if (req.query.materials) {
      const materialsArr = req.query.materials.split(',').map(m => m.trim());
      filter.materials = { $in: materialsArr };
    }

    // Search by name/tags
    if (req.query.search) {
      filter.$or = [
        { name: { $regex: req.query.search, $options: 'i' } },
        { tags: { $regex: req.query.search, $options: 'i' } }
      ];
    }

    // Sorting
    let sort = { createdAt: -1 };
    if (req.query.sort) {
      switch (req.query.sort) {
        case 'name_asc': sort = { name: 1 }; break;
        case 'name_desc': sort = { name: -1 }; break;
        case 'oldest': sort = { createdAt: 1 }; break;
        case 'newest': sort = { createdAt: -1 }; break;
        case 'popular': sort = { viewCount: -1 }; break;
        default: sort = { createdAt: -1 };
      }
    }

    const [products, total] = await Promise.all([
      Product.find(filter)
        .populate('category', 'name slug')
        .sort(sort)
        .skip(skip)
        .limit(limit),
      Product.countDocuments(filter)
    ]);

    res.json({
      success: true,
      data: products,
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
 * @desc    Get single product by slug
 * @route   GET /api/products/:slug
 * @access  Public
 */
export const getProduct = async (req, res, next) => {
  try {
    const product = await Product.findOne({ slug: req.params.slug })
      .populate('category', 'name slug');

    if (!product) {
      return res.status(404).json({
        success: false,
        message: 'Product not found'
      });
    }

    // Increment view count (fire-and-forget)
    Product.findByIdAndUpdate(product._id, { $inc: { viewCount: 1 } }).exec();

    res.json({
      success: true,
      data: product
    });
  } catch (error) {
    next(error);
  }
};

/**
 * @desc    Get featured products
 * @route   GET /api/products/featured
 * @access  Public
 */
export const getFeaturedProducts = async (req, res, next) => {
  try {
    const limit = parseInt(req.query.limit, 10) || 8;

    const products = await Product.find({ featured: true, published: true })
      .populate('category', 'name slug')
      .sort({ createdAt: -1 })
      .limit(limit);

    res.json({
      success: true,
      data: products
    });
  } catch (error) {
    next(error);
  }
};

/**
 * @desc    Search products (text search)
 * @route   GET /api/products/search
 * @access  Public
 */
export const searchProducts = async (req, res, next) => {
  try {
    const { q } = req.query;

    if (!q || q.trim().length === 0) {
      return res.status(400).json({
        success: false,
        message: 'Search query is required'
      });
    }

    const page = parseInt(req.query.page, 10) || 1;
    const limit = parseInt(req.query.limit, 10) || 12;
    const skip = (page - 1) * limit;

    const filter = {
      published: true,
      $text: { $search: q }
    };

    const [products, total] = await Promise.all([
      Product.find(filter, { score: { $meta: 'textScore' } })
        .populate('category', 'name slug')
        .sort({ score: { $meta: 'textScore' } })
        .skip(skip)
        .limit(limit),
      Product.countDocuments(filter)
    ]);

    res.json({
      success: true,
      data: products,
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
 * @desc    Create product
 * @route   POST /api/products
 * @access  Private (Admin)
 */
export const createProduct = async (req, res, next) => {
  try {
    const productData = { ...req.body };

    // Parse JSON fields if they come as strings (from multipart form data)
    const jsonFields = ['specifications', 'dimensions', 'materials', 'finishes', 'colors', 'customizationOptions', 'applications', 'tags'];
    for (const field of jsonFields) {
      if (typeof productData[field] === 'string') {
        try {
          productData[field] = JSON.parse(productData[field]);
        } catch {
          // leave as-is if not valid JSON
        }
      }
    }

    // Handle multiple image uploads
    if (req.files && req.files.length > 0) {
      const imagePromises = req.files.map((file, index) =>
        uploadToCloudinary(file.buffer, 'saptashrungi/products').then(result => ({
          url: result.url,
          publicId: result.publicId,
          alt: productData.name || '',
          isPrimary: index === 0
        }))
      );
      productData.images = await Promise.all(imagePromises);
    }

    // Verify category exists
    const category = await Category.findById(productData.category);
    if (!category) {
      return res.status(400).json({
        success: false,
        message: 'Invalid category'
      });
    }

    const product = await Product.create(productData);

    // Update category product count
    await Category.findByIdAndUpdate(productData.category, { $inc: { productCount: 1 } });

    const populatedProduct = await Product.findById(product._id).populate('category', 'name slug');

    res.status(201).json({
      success: true,
      data: populatedProduct
    });
  } catch (error) {
    next(error);
  }
};

/**
 * @desc    Update product
 * @route   PUT /api/products/:id
 * @access  Private (Admin)
 */
export const updateProduct = async (req, res, next) => {
  try {
    let product = await Product.findById(req.params.id);

    if (!product) {
      return res.status(404).json({
        success: false,
        message: 'Product not found'
      });
    }

    const updateData = { ...req.body };

    // Parse JSON fields if they come as strings
    const jsonFields = ['specifications', 'dimensions', 'materials', 'finishes', 'colors', 'customizationOptions', 'applications', 'tags', 'images'];
    for (const field of jsonFields) {
      if (typeof updateData[field] === 'string') {
        try {
          updateData[field] = JSON.parse(updateData[field]);
        } catch {
          // leave as-is if not valid JSON
        }
      }
    }

    // If category is changing, update product counts
    const oldCategoryId = product.category.toString();
    if (updateData.category && updateData.category !== oldCategoryId) {
      const newCategory = await Category.findById(updateData.category);
      if (!newCategory) {
        return res.status(400).json({
          success: false,
          message: 'Invalid category'
        });
      }
      await Promise.all([
        Category.findByIdAndUpdate(oldCategoryId, { $inc: { productCount: -1 } }),
        Category.findByIdAndUpdate(updateData.category, { $inc: { productCount: 1 } })
      ]);
    }

    // Apply updates to the document so pre-save hooks (slug generation) run
    Object.keys(updateData).forEach(key => {
      product[key] = updateData[key];
    });

    await product.save();

    product = await Product.findById(product._id).populate('category', 'name slug');

    res.json({
      success: true,
      data: product
    });
  } catch (error) {
    next(error);
  }
};

/**
 * @desc    Delete product
 * @route   DELETE /api/products/:id
 * @access  Private (Admin)
 */
export const deleteProduct = async (req, res, next) => {
  try {
    const product = await Product.findById(req.params.id);

    if (!product) {
      return res.status(404).json({
        success: false,
        message: 'Product not found'
      });
    }

    // Delete images from Cloudinary
    if (product.images && product.images.length > 0) {
      const deletePromises = product.images
        .filter(img => img.publicId)
        .map(img => deleteFromCloudinary(img.publicId));
      await Promise.all(deletePromises);
    }

    // Update category product count
    await Category.findByIdAndUpdate(product.category, { $inc: { productCount: -1 } });

    await Product.findByIdAndDelete(req.params.id);

    res.json({
      success: true,
      message: 'Product deleted successfully'
    });
  } catch (error) {
    next(error);
  }
};

/**
 * @desc    Upload product images
 * @route   POST /api/products/:id/images
 * @access  Private (Admin)
 */
export const uploadProductImages = async (req, res, next) => {
  try {
    const product = await Product.findById(req.params.id);

    if (!product) {
      return res.status(404).json({
        success: false,
        message: 'Product not found'
      });
    }

    if (!req.files || req.files.length === 0) {
      return res.status(400).json({
        success: false,
        message: 'Please upload at least one image'
      });
    }

    const imagePromises = req.files.map(file =>
      uploadToCloudinary(file.buffer, 'saptashrungi/products').then(result => ({
        url: result.url,
        publicId: result.publicId,
        alt: product.name || '',
        isPrimary: false
      }))
    );

    const newImages = await Promise.all(imagePromises);

    // If product has no images, set first new image as primary
    if (!product.images || product.images.length === 0) {
      newImages[0].isPrimary = true;
    }

    product.images = [...(product.images || []), ...newImages];
    await product.save({ validateBeforeSave: false });

    res.json({
      success: true,
      data: product.images
    });
  } catch (error) {
    next(error);
  }
};
