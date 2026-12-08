const { Schema, model } = require('mongoose');
module.exports = model('Message', new Schema({
  conversation: { type: Schema.Types.ObjectId, ref: 'Conversation', required: true, index: true },
  sender: { type: Schema.Types.ObjectId, ref: 'User', required: true },
  text: { type: String, required: true, trim: true, maxlength: 2000 },
  readBy: [{ type: Schema.Types.ObjectId, ref: 'User' }]
}, { timestamps: true }).index({ conversation: 1, createdAt: 1 }));
