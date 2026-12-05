import mongoose from 'mongoose';

const enquiryProductSchema = new mongoose.Schema({
  product: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Product'
  },
  productName: String,
  quantity: {
    type: Number,
    default: 1,
    min: 1
  },
  dimensions: String,
  material: String,
  finish: String,
  customization: String,
  notes: String
}, { _id: false });

const enquirySchema = new mongoose.Schema({
  enquiryReference: {
    type: String,
    unique: true,
    required: true
  },
  customerName: {
    type: String,
    required: [true, 'Name is required'],
    trim: true,
    maxlength: 100
  },
  companyName: {
    type: String,
    trim: true,
    maxlength: 200
  },
  email: {
    type: String,
    required: [true, 'Email is required'],
    lowercase: true,
    trim: true,
    match: [/^\S+@\S+\.\S+$/, 'Please provide a valid email']
  },
  phone: {
    type: String,
    required: [true, 'Phone number is required'],
    trim: true
  },
  city: {
    type: String,
    trim: true
  },
  state: {
    type: String,
    trim: true
  },
  products: [enquiryProductSchema],
  projectType: {
    type: String,
    enum: ['Residential', 'Corporate Office', 'Educational', 'Healthcare', 'Hospitality', 'Commercial', 'Other'],
  },
  requirements: {
    type: String,
    maxlength: 5000
  },
  timeline: String,
  attachments: [{
    url: String,
    publicId: String,
    fileName: String,
    fileType: String
  }],
  status: {
    type: String,
    enum: ['New', 'Contacted', 'Quotation Sent', 'Negotiation', 'Converted', 'Closed'],
    default: 'New'
  },
  internalNotes: [{
    note: String,
    addedBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User'
    },
    addedAt: {
      type: Date,
      default: Date.now
    }
  }],
  source: {
    type: String,
    enum: ['Website', 'WhatsApp', 'Phone', 'Email', 'Walk-in', 'Other'],
    default: 'Website'
  },
  emailSent: {
    type: Boolean,
    default: false
  }
}, {
  timestamps: true
});

// Generate unique enquiry reference
enquirySchema.pre('validate', async function (next) {
  if (!this.enquiryReference) {
    const date = new Date();
    const prefix = 'SF';
    const year = date.getFullYear().toString().slice(-2);
    const month = String(date.getMonth() + 1).padStart(2, '0');
    const count = await mongoose.model('Enquiry').countDocuments() + 1;
    this.enquiryReference = `${prefix}${year}${month}-${String(count).padStart(4, '0')}`;
  }
  next();
});

enquirySchema.index({ enquiryReference: 1 });
enquirySchema.index({ status: 1 });
enquirySchema.index({ createdAt: -1 });

export default mongoose.model('Enquiry', enquirySchema);
