const { Schema, model } = require('mongoose');
const R = Schema.Types.ObjectId;
module.exports = model('DressRequest', new Schema({
  direction: { type: String, enum: ['customer_to_designer', 'designer_to_customer'], required: true },
  customer: { type: R, ref: 'User', required: true, index: true },
  designer: { type: R, ref: 'User', required: true, index: true },
  dress: { type: R, ref: 'DressListing' },
  inspiration: { type: R, ref: 'InspirationPost' },
  details: { type: String, required: true, maxlength: 2000 },
  modifications: { type: String, maxlength: 2000 },
  referenceImages: [String],
  measurements: { bust: Number, waist: Number, hips: Number, shoulder: Number, sleeve: Number, garmentLength: Number },
  proposedPrice: { type: Number, min: 0 },
  status: { type: String, enum: ['pending', 'accepted', 'rejected', 'cancelled'], default: 'pending', index: true },
  responseNote: String
}, { timestamps: true }));
