import mongoose from 'mongoose';

const itemSchema = new mongoose.Schema({
  title: {
    type: String,
    required: [true, 'Item title is required'],
    trim: true,
    maxlength: 120
  },
  description: {
    type: String,
    trim: true,
    maxlength: 1500,
    default: ''
  },
  type: {
    type: String,
    required: true,
    enum: ['LOST', 'FOUND']
  },
  category: {
    type: String,
    trim: true,
    default: 'Other'
  },
  location: {
    type: String,
    trim: true,
    default: ''
  },
  eventDate: {
    type: Date,
    default: null
  },
  status: {
    type: String,
    enum: ['OPEN', 'CLAIMED', 'RESOLVED', 'CLOSED'],
    default: 'OPEN'
  }
}, { timestamps: true });

export default mongoose.model('Item', itemSchema);
