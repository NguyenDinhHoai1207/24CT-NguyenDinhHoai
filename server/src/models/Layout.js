import mongoose from 'mongoose';

const BlockSchema = new mongoose.Schema({
  id: { type: String, required: true },
  type: { type: String, required: true },
  title: { type: String, default: '' },
  subtitle: { type: String, default: '' },
  content: { type: String, default: '' },
  tagline: { type: String, default: '' },
  buttonText: { type: String, default: '' },
  buttonLink: { type: String, default: '#' },
  secondaryButtonText: { type: String, default: '' },
  secondaryButtonLink: { type: String, default: '#' },
  imageUrl: { type: String, default: '' },
  bgColor: { type: String, default: '#ffffff' },
  textColor: { type: String, default: '#0f172a' },
  accentColor: { type: String, default: '#6366f1' },
  align: { type: String, default: 'center' },
  paddingY: { type: String, default: 'py-16' },
  items: { type: Array, default: [] },
  customClasses: { type: String, default: '' }
}, { _id: false });

const LayoutSchema = new mongoose.Schema({
  title: { type: String, default: 'Trang Web Của Tôi' },
  slug: { type: String, default: 'default', unique: true },
  theme: {
    fontFamily: { type: String, default: 'Inter' },
    primaryColor: { type: String, default: '#6366f1' },
    secondaryColor: { type: String, default: '#3b82f6' },
    bgColor: { type: String, default: '#f8fafc' },
    darkMode: { type: Boolean, default: false }
  },
  blocks: [BlockSchema]
}, {
  timestamps: true
});

export const Layout = mongoose.model('Layout', LayoutSchema);
