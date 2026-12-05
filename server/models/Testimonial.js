import mongoose from 'mongoose';

const testimonialSchema = new mongoose.Schema({
  customerName: {
    type: String,
    required: [true, 'Customer name is required'],
    trim: true,
    maxlength: 100
  },
  company: String,
  designation: String,
  content: {
    type: String,
    required: [true, 'Testimonial content is required'],
    maxlength: 1000
  },
  rating: {
    type: Number,
    min: 1,
    max: 5
  },
  image: {
    url: String,
    publicId: String
  },
  published: {
    type: Boolean,
    default: false
  },
  displayOrder: {
    type: Number,
    default: 0
  }
}, {
  timestamps: true
});

export default mongoose.model('Testimonial', testimonialSchema);
