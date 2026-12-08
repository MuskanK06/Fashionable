const { Schema, model } = require('mongoose');
module.exports = model('Conversation', new Schema({
  participants: { type: [{ type: Schema.Types.ObjectId, ref: 'User' }], validate: [a => a.length === 2, 'Exactly two participants'], index: true },
  key: { type: String, required: true, unique: true },
  lastMessage: String,
  lastMessageAt: { type: Date, default: Date.now, index: true }
}, { timestamps: true }));
