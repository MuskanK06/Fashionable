const { Schema, model } = require('mongoose');
module.exports = model('DressListing', new Schema({
  designer: { type: Schema.Types.ObjectId, ref: 'User', required: true, index: true },
  title: { type: String, required: true, trim: true, maxlength: 120 },
  description: { type: String, maxlength: 2000, default: '' },
  category: { type: String, required: true, enum: ['saree', 'lehenga', 'blouse', 'gown', 'suit', 'kurti', 'western'], index: true },
  fabric: { type: String, trim: true },
  price: { type: Number, required: true, min: 0 },
  images: { type: [String], validate: [a => a.length > 0, 'At least one image is required'] },
  customizable: { type: Boolean, default: true },
  isActive: { type: Boolean, default: true }
}, { timestamps: true }).index({ title: 'text', description: 'text' }));
