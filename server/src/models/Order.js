const { Schema, model } = require('mongoose');
const R = Schema.Types.ObjectId;
const STATUSES = ['Request Received', 'Accepted', 'Measurement Confirmation', 'In Progress', 'Ready', 'Delivered', 'Cancelled'];
const o = model('Order', new Schema({
  request: { type: R, ref: 'DressRequest', required: true, unique: true },
  customer: { type: R, ref: 'User', required: true, index: true },
  designer: { type: R, ref: 'User', required: true, index: true },
  description: { type: String, required: true },
  referenceImages: [String],
  measurements: { bust: Number, waist: Number, hips: Number, shoulder: Number, sleeve: Number, garmentLength: Number },
  agreedPrice: { type: Number, required: true, min: 0 },
  expectedDelivery: Date,
  status: { type: String, enum: STATUSES, default: 'Request Received', index: true },
  history: [{ _id: false, status: { type: String, enum: STATUSES }, at: { type: Date, default: Date.now } }]
}, { timestamps: true }));
o.ORDER_STATUSES = STATUSES;
module.exports = o;
