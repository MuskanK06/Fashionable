const { Schema, model } = require('mongoose');
const R = Schema.Types.ObjectId;
const s = new Schema({
  customer: { type: R, ref: 'User', required: true, index: true },
  designer: { type: R, ref: 'User', required: true, index: true },
  date: { type: Date, required: true },
  startTime: { type: String, required: true, match: /^\d{2}:\d{2}$/ },
  endTime: { type: String, required: true, match: /^\d{2}:\d{2}$/ },
  purpose: { type: String, required: true, enum: ['New outfit consultation', 'Measurements', 'Alteration', 'Bridal consultation'] },
  notes: { type: String, maxlength: 1000 },
  status: { type: String, enum: ['pending', 'confirmed', 'rejected', 'cancelled'], default: 'pending', index: true }
}, { timestamps: true });
// Two confirmed bookings can never share the same designer, date and start time.
s.index({ designer: 1, date: 1, startTime: 1 }, { unique: true, partialFilterExpression: { status: 'confirmed' } });
module.exports = model('Booking', s);
