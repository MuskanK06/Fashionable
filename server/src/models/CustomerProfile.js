const { Schema, model } = require('mongoose');
const n = { type: Number, min: 0, max: 200 };
module.exports = model('CustomerProfile', new Schema({
  user: { type: Schema.Types.ObjectId, ref: 'User', required: true, unique: true },
  bio: { type: String, maxlength: 1000, default: '' },
  preferredCategories: [String],
  measurements: { bust: n, waist: n, hips: n, shoulder: n, sleeve: n, garmentLength: n }
}, { timestamps: true }));
