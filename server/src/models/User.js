const { Schema, model } = require('mongoose');
const bcrypt = require('bcryptjs');
const userSchema = new Schema({
  name: { type: String, required: [true, 'Name is required'], trim: true, minlength: 2, maxlength: 80 },
  email: { type: String, required: [true, 'Email is required'], unique: true, lowercase: true, trim: true, match: [/^\S+@\S+\.\S+$/, 'Invalid email'] },
  password: { type: String, required: true, minlength: 8, select: false },
  role: { type: String, enum: ['customer', 'designer', 'admin'], default: 'customer', index: true },
  avatar: { type: String, default: '' },
  city: { type: String, trim: true, index: true },
  phone: { type: String, trim: true },
  isActive: { type: Boolean, default: true }
}, { timestamps: true });
userSchema.pre('save', async function () {
  if (!this.isModified('password') || this.password.startsWith('$2')) return;
  this.password = await bcrypt.hash(this.password, 12);
});
userSchema.methods.matchesPassword = function (plain) { return bcrypt.compare(plain, this.password); };
module.exports = model('User', userSchema);
