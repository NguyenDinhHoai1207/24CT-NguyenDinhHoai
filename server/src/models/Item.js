import mongoose from 'mongoose';

const ItemSchema = new mongoose.Schema({
  title: { type: String, required: true },
  category: { type: String, default: 'General' }, // Development, Design, Marketing, Research, etc.
  status: { type: String, default: 'Pending' }, // 'Completed', 'In Progress', 'Pending', 'Cancelled'
  priority: { type: String, default: 'Medium' }, // 'Low', 'Medium', 'High', 'Urgent'
  value: { type: Number, default: 0 },
  assignee: { type: String, default: 'Admin' },
  dueDate: { type: String, default: '' },
  description: { type: String, default: '' }
}, {
  timestamps: true
});

export const Item = mongoose.model('Item', ItemSchema);