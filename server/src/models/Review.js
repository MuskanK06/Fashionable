const { Schema, model } = require('mongoose');
module.exports = model('Review', new Schema({
  customer: { type: Schema.Types.ObjectId, ref: 'User', required: true },
  designer: { type: Schema.Types.ObjectId, ref: 'User', required: true, index: true },
  rating: { type: Number, required: true, min: 1, max: 5 },
  comment: { type: String, maxlength: 1000 }
}, { timestamps: true }).index({ customer: 1, designer: 1 }, { unique: true }));
