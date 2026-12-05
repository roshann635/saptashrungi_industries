import mongoose from 'mongoose';

const siteSettingsSchema = new mongoose.Schema({
  companyName: { type: String, default: 'Saptashrungi Furniture' },
  tagline: { type: String, default: 'M/S Saptashrungi Industries' },
  phone: { type: String, default: '+91 9673827073' },
  whatsapp: { type: String, default: '919673827073' },
  email: { type: String, default: 'industries.saptashrungi@gmail.com' },
  
  factoryAddress: {
    line1: { type: String, default: 'Plot No. L-18/2, In front of Canpack India Ltd' },
    line2: { type: String, default: 'Waluj MIDC' },
    city: { type: String, default: 'Aurangabad' },
    state: { type: String, default: 'Maharashtra' },
    pincode: { type: String, default: '431136' },
    mapUrl: String,
    mapEmbed: String
  },
  
  branchAddress: {
    line1: { type: String, default: 'Tapasvi Plaza, Mumbai Road' },
    line2: { type: String, default: 'Near Star Bazar, Akurdi' },
    city: { type: String, default: 'Pune' },
    state: { type: String, default: 'Maharashtra' },
    pincode: String,
    mapUrl: String,
    mapEmbed: String
  },
  
  socialMedia: {
    facebook: String,
    instagram: String,
    linkedin: String,
    youtube: String,
    twitter: String
  },
  
  businessHours: {
    weekdays: { type: String, default: 'Mon - Sat: 9:00 AM - 7:00 PM' },
    weekends: { type: String, default: 'Sunday: Closed' }
  },
  
  seo: {
    title: { type: String, default: 'Saptashrungi Furniture - Premium Furniture Manufacturer in Maharashtra' },
    description: { type: String, default: 'Discover thoughtfully designed furniture solutions for homes, offices, educational institutions and commercial spaces from Saptashrungi Industries.' },
    keywords: [String]
  },
  
  logo: {
    url: String,
    publicId: String
  },
  
  favicon: {
    url: String,
    publicId: String
  },
  
  heroBanners: [{
    image: { url: String, publicId: String },
    heading: String,
    subheading: String,
    ctaText: String,
    ctaLink: String,
    isActive: { type: Boolean, default: true }
  }],
  
  aboutContent: {
    introduction: String,
    philosophy: String,
    vision: String,
    mission: String,
    images: [{ url: String, publicId: String }]
  },
  
  manufacturingContent: {
    description: String,
    steps: [{
      title: String,
      description: String,
      image: { url: String, publicId: String }
    }]
  },
  
  analytics: {
    googleAnalyticsId: String,
    googleTagManagerId: String
  },
  
  newsletter: {
    enabled: { type: Boolean, default: false }
  }
}, {
  timestamps: true
});

// Ensure only one settings document
siteSettingsSchema.statics.getSettings = async function () {
  let settings = await this.findOne();
  if (!settings) {
    settings = await this.create({});
  }
  return settings;
};

export default mongoose.model('SiteSettings', siteSettingsSchema);
