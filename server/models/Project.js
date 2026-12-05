import mongoose from 'mongoose';

const projectSchema = new mongoose.Schema({
  title: {
    type: String,
    required: [true, 'Project title is required'],
    trim: true,
    maxlength: 200
  },
  slug: {
    type: String,
    unique: true,
    lowercase: true
  },
  description: {
    type: String,
    maxlength: 5000
  },
  shortDescription: {
    type: String,
    maxlength: 300
  },
  category: {
    type: String,
    enum: ['Office Interiors', 'Educational Institutions', 'Auditorium Projects', 'Residential Projects', 'Commercial Spaces', 'Healthcare', 'Hospitality'],
    required: true
  },
  location: {
    type: String,
    trim: true
  },
  images: [{
    url: { type: String, required: true },
    publicId: String,
    alt: String,
    isPrimary: { type: Boolean, default: false }
  }],
  furnitureSupplied: [String],
  completionDate: String,
  clientName: String,
  published: {
    type: Boolean,
    default: true
  },
  featured: {
    type: Boolean,
    default: false
  },
  seoTitle: String,
  seoDescription: String
}, {
  timestamps: true
});

projectSchema.pre('save', function (next) {
  if (this.isModified('title')) {
    this.slug = this.title
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/(^-|-$)/g, '');
  }
  next();
});

projectSchema.index({ slug: 1 });
projectSchema.index({ category: 1 });
projectSchema.index({ featured: 1 });

export default mongoose.model('Project', projectSchema);
