import Enquiry from '../models/Enquiry.js';
import { sendEnquiryNotification } from '../services/email.js';

/**
 * @desc    Create new enquiry
 * @route   POST /api/enquiries
 * @access  Public
 */
export const createEnquiry = async (req, res, next) => {
  try {
    const enquiryData = { ...req.body };

    // Parse products if sent as string
    if (typeof enquiryData.products === 'string') {
      try {
        enquiryData.products = JSON.parse(enquiryData.products);
      } catch {
        // leave as-is
      }
    }

    const enquiry = await Enquiry.create(enquiryData);

    // Send email notification (non-blocking)
    sendEnquiryNotification(enquiry)
      .then(sent => {
        if (sent) {
          Enquiry.findByIdAndUpdate(enquiry._id, { emailSent: true }).exec();
        }
      })
      .catch(err => console.error('Email notification error:', err));

    res.status(201).json({
      success: true,
      data: {
        enquiryReference: enquiry.enquiryReference,
        message: 'Thank you for your enquiry. We will get back to you shortly.'
      }
    });
  } catch (error) {
    next(error);
  }
};

/**
 * @desc    Get all enquiries with filters and pagination
 * @route   GET /api/enquiries
 * @access  Private (Admin)
 */
export const getEnquiries = async (req, res, next) => {
  try {
    const page = parseInt(req.query.page, 10) || 1;
    const limit = parseInt(req.query.limit, 10) || 20;
    const skip = (page - 1) * limit;

    const filter = {};

    // Filter by status
    if (req.query.status) {
      filter.status = req.query.status;
    }

    // Filter by date range
    if (req.query.startDate || req.query.endDate) {
      filter.createdAt = {};
      if (req.query.startDate) {
        filter.createdAt.$gte = new Date(req.query.startDate);
      }
      if (req.query.endDate) {
        const endDate = new Date(req.query.endDate);
        endDate.setHours(23, 59, 59, 999);
        filter.createdAt.$lte = endDate;
      }
    }

    // Search by reference, customer name, or email
    if (req.query.search) {
      filter.$or = [
        { enquiryReference: { $regex: req.query.search, $options: 'i' } },
        { customerName: { $regex: req.query.search, $options: 'i' } },
        { email: { $regex: req.query.search, $options: 'i' } },
        { companyName: { $regex: req.query.search, $options: 'i' } }
      ];
    }

    // Filter by source
    if (req.query.source) {
      filter.source = req.query.source;
    }

    // Sorting
    let sort = { createdAt: -1 };
    if (req.query.sort) {
      switch (req.query.sort) {
        case 'oldest': sort = { createdAt: 1 }; break;
        case 'newest': sort = { createdAt: -1 }; break;
        case 'status': sort = { status: 1, createdAt: -1 }; break;
        default: sort = { createdAt: -1 };
      }
    }

    const [enquiries, total] = await Promise.all([
      Enquiry.find(filter)
        .populate('products.product', 'name slug')
        .populate('internalNotes.addedBy', 'name')
        .sort(sort)
        .skip(skip)
        .limit(limit),
      Enquiry.countDocuments(filter)
    ]);

    res.json({
      success: true,
      data: enquiries,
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
 * @desc    Get single enquiry by ID
 * @route   GET /api/enquiries/:id
 * @access  Private (Admin)
 */
export const getEnquiry = async (req, res, next) => {
  try {
    const enquiry = await Enquiry.findById(req.params.id)
      .populate('products.product', 'name slug images')
      .populate('internalNotes.addedBy', 'name');

    if (!enquiry) {
      return res.status(404).json({
        success: false,
        message: 'Enquiry not found'
      });
    }

    res.json({
      success: true,
      data: enquiry
    });
  } catch (error) {
    next(error);
  }
};

/**
 * @desc    Update enquiry status
 * @route   PUT /api/enquiries/:id/status
 * @access  Private (Admin)
 */
export const updateEnquiryStatus = async (req, res, next) => {
  try {
    const { status } = req.body;

    const validStatuses = ['New', 'Contacted', 'Quotation Sent', 'Negotiation', 'Converted', 'Closed'];
    if (!status || !validStatuses.includes(status)) {
      return res.status(400).json({
        success: false,
        message: `Invalid status. Must be one of: ${validStatuses.join(', ')}`
      });
    }

    const enquiry = await Enquiry.findByIdAndUpdate(
      req.params.id,
      { status },
      { new: true, runValidators: true }
    )
      .populate('products.product', 'name slug')
      .populate('internalNotes.addedBy', 'name');

    if (!enquiry) {
      return res.status(404).json({
        success: false,
        message: 'Enquiry not found'
      });
    }

    res.json({
      success: true,
      data: enquiry
    });
  } catch (error) {
    next(error);
  }
};

/**
 * @desc    Add internal note to enquiry
 * @route   POST /api/enquiries/:id/notes
 * @access  Private (Admin)
 */
export const addInternalNote = async (req, res, next) => {
  try {
    const { note } = req.body;

    if (!note || note.trim().length === 0) {
      return res.status(400).json({
        success: false,
        message: 'Note content is required'
      });
    }

    const enquiry = await Enquiry.findById(req.params.id);

    if (!enquiry) {
      return res.status(404).json({
        success: false,
        message: 'Enquiry not found'
      });
    }

    enquiry.internalNotes.push({
      note: note.trim(),
      addedBy: req.user._id,
      addedAt: new Date()
    });

    await enquiry.save({ validateBeforeSave: false });

    const updatedEnquiry = await Enquiry.findById(req.params.id)
      .populate('products.product', 'name slug')
      .populate('internalNotes.addedBy', 'name');

    res.json({
      success: true,
      data: updatedEnquiry
    });
  } catch (error) {
    next(error);
  }
};

/**
 * @desc    Get enquiry statistics (counts by status)
 * @route   GET /api/enquiries/stats
 * @access  Private (Admin)
 */
export const getEnquiryStats = async (req, res, next) => {
  try {
    const [statusCounts, totalCount, todayCount, thisMonthCount] = await Promise.all([
      Enquiry.aggregate([
        { $group: { _id: '$status', count: { $sum: 1 } } }
      ]),
      Enquiry.countDocuments(),
      Enquiry.countDocuments({
        createdAt: { $gte: new Date(new Date().setHours(0, 0, 0, 0)) }
      }),
      Enquiry.countDocuments({
        createdAt: {
          $gte: new Date(new Date().getFullYear(), new Date().getMonth(), 1)
        }
      })
    ]);

    // Convert aggregation result to an object
    const byStatus = {};
    const allStatuses = ['New', 'Contacted', 'Quotation Sent', 'Negotiation', 'Converted', 'Closed'];
    for (const status of allStatuses) {
      const found = statusCounts.find(s => s._id === status);
      byStatus[status] = found ? found.count : 0;
    }

    res.json({
      success: true,
      data: {
        total: totalCount,
        today: todayCount,
        thisMonth: thisMonthCount,
        byStatus
      }
    });
  } catch (error) {
    next(error);
  }
};
