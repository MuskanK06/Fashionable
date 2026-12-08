const jwt = require('jsonwebtoken');
const { User, DesignerProfile, CustomerProfile } = require('../models');
const asyncHandler = require('../utils/asyncHandler');

const sign = id => jwt.sign({ id }, process.env.JWT_SECRET, { expiresIn: process.env.JWT_EXPIRES_IN || '7d' });
const publicUser = u => ({ id: u._id, name: u.name, email: u.email, role: u.role, avatar: u.avatar, city: u.city, phone: u.phone });

exports.register = asyncHandler(async (req, res) => {
  const { name, email, password, role, city, phone, studio } = req.body;
  if (!['customer', 'designer'].includes(role)) return res.status(400).json({ message: 'Role must be customer or designer.' });
  if (!password || password.length < 8) return res.status(400).json({ message: 'Password must be at least 8 characters.' });
  if (role === 'designer' && (!studio || !city)) return res.status(400).json({ message: 'Designers must provide a studio name and city.' });
  const user = await User.create({ name, email, password, role, city, phone });
  if (role === 'designer') await DesignerProfile.create({ user: user._id, studio, city, contactEmail: email, contactPhone: phone });
  else await CustomerProfile.create({ user: user._id });
  res.status(201).json({ token: sign(user._id), user: publicUser(user), profileStatus: role === 'designer' ? 'pending' : undefined });
});

exports.login = asyncHandler(async (req, res) => {
  const { email, password } = req.body;
  if (!email || !password) return res.status(400).json({ message: 'Email and password are required.' });
  const user = await User.findOne({ email: String(email).toLowerCase() }).select('+password');
  if (!user || !(await user.matchesPassword(password))) return res.status(401).json({ message: 'Incorrect email or password.' });
  if (!user.isActive) return res.status(403).json({ message: 'This account has been disabled.' });
  let profileStatus;
  if (user.role === 'designer') profileStatus = (await DesignerProfile.findOne({ user: user._id }))?.status;
  res.json({ token: sign(user._id), user: publicUser(user), profileStatus });
});

exports.me = asyncHandler(async (req, res) => res.json({ user: publicUser(req.user) }));

exports.updateMe = asyncHandler(async (req, res) => {
  for (const k of ['name', 'city', 'phone']) if (req.body[k] !== undefined) req.user[k] = req.body[k];
  await req.user.save();
  res.json({ user: publicUser(req.user) });
});
