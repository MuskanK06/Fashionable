const { Schema, model } = require('mongoose');
const slot = new Schema({ weekday: { type: Number, min: 0, max: 6, required: true }, start: { type: String, required: true }, end: { type: String, required: true } }, { _id: false });
const s = new Schema({
  user: { type: Schema.Types.ObjectId, ref: 'User', required: true, unique: true },
  studio: { type: String, required: [true, 'Studio name is required'], trim: true, index: true },
  bio: { type: String, maxlength: 1500, default: '' },
  city: { type: String, required: true, trim: true, index: true },
  experienceYears: { type: Number, min: 0, max: 60, default: 0, index: true },
  specializations: { type: [String], default: [], index: true },
  contactEmail: String, contactPhone: String,
  portfolio: [String],
  availability: [slot],
  ratingAvg: { type: Number, default: 0, index: true },
  ratingCount: { type: Number, default: 0 },
  status: { type: String, enum: ['pending', 'approved', 'rejected'], default: 'pending', index: true }
}, { timestamps: true });
module.exports = model('DesignerProfile', s);
