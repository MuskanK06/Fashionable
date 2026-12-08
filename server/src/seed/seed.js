/* Seeds MongoDB with demo data. Usage: npm run seed   (add --dry to only validate, no database needed) */
require('dotenv').config();
const fs = require('fs'), path = require('path');
const mongoose = require('mongoose'), bcrypt = require('bcryptjs');
const M = require('../models');
const DRY = process.argv.includes('--dry');

let seedNo = 20260101;
const rnd = () => (seedNo = seedNo * 16807 % 2147483647) / 2147483647;
const pick = a => a[Math.floor(rnd() * a.length)];
const oid = () => new mongoose.Types.ObjectId();
const cap = s => s[0].toUpperCase() + s.slice(1);

// ---------- placeholder images (real portraits you add later replace these automatically) ----------
const PUB = path.join(__dirname, '../../../client/public/images');
function image(dir, name, svgFn) {
  const d = path.join(PUB, dir); fs.mkdirSync(d, { recursive: true });
  for (const ext of ['jpg', 'jpeg', 'png', 'webp']) if (fs.existsSync(path.join(d, `${name}.${ext}`))) return `/images/${dir}/${name}.${ext}`;
  fs.writeFileSync(path.join(d, `${name}.svg`), svgFn()); return `/images/${dir}/${name}.svg`;
}
function faceSvg(i, male) {
  const r = (() => { let x = i * 97 + 13; return () => (x = x * 16807 % 2147483647) / 2147483647; })();
  const skin = ['#f1c9a5', '#e0a97d', '#c68a5b', '#a8693f', '#8a5230'][~~(r() * 5)], hair = ['#1c1416', '#3a2418', '#5a3a22', '#0f0d12', '#7a4a2a'][~~(r() * 5)];
  const bg = ['#f3dfe6', '#e9dfd2', '#e0e6ee', '#efe3e8', '#e6dccf'][~~(r() * 5)], cloth = ['#7a1f3d', '#b5707f', '#2e2a2f', '#8c3a4f', '#5a2a3a'][~~(r() * 5)];
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100"><rect width="100" height="100" fill="${bg}"/><path d="M15 100q0-25 35-25t35 25z" fill="${cloth}"/><rect x="43" y="62" width="14" height="16" fill="${skin}"/>${male ? '' : `<path d="M26 50q-4 35 8 40h32q12-5 8-40z" fill="${hair}"/>`}<ellipse cx="50" cy="48" rx="19" ry="23" fill="${skin}"/><path d="M30 46q0-24 20-24t20 24q-6-12-20-12t-20 12z" fill="${hair}"/><circle cx="43" cy="49" r="2" fill="#222"/><circle cx="57" cy="49" r="2" fill="#222"/><path d="M43 59q7 5 14 0" stroke="#7a3a3a" stroke-width="2" fill="none"/></svg>`;
}
const SHAPE = { saree: 'M36 10h28l-4 80H40z', lehenga: 'M40 12h20l2 22H38zM38 34h24l26 56H12z', blouse: 'M30 20h40l6 18-14 6v22H38V44l-14-6z', gown: 'M38 12h24l4 30q-8 6-4 10l22 44H16l22-44q4-4-4-10z', suit: 'M34 12h32l8 20-8 6v52H34V38l-8-6z', kurti: 'M36 12h28l6 24-6 4 4 50H32l4-50-6-4z', western: 'M30 14h40l-6 24 16 52H20l16-52z' };
const PAL = [['#7a1f3d', '#f3dfe6'], ['#b5707f', '#f6ebe6'], ['#2e2a2f', '#e9dfd2'], ['#8c3a4f', '#efe3e8'], ['#5a6b4f', '#e6eadf'], ['#a67c2e', '#f4ecd8']];
const dressSvg = (cat, i) => { const p = PAL[i % PAL.length]; return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100"><rect width="100" height="100" fill="${p[1]}"/><path d="${SHAPE[cat]}" fill="${p[0]}" stroke="rgba(0,0,0,.2)"/></svg>`; };

// ---------- name pools ----------
const CATS = Object.keys(SHAPE);
const CITIES = ['Jaipur', 'Delhi', 'Mumbai', 'Jodhpur', 'Udaipur', 'Lucknow', 'Pune', 'Kolkata'];
const DF = 'Aanya Diya Meera Kavya Ishita Riya Naina Tara Sana Pooja Nisha Anvi Zoya Leela Mira Sneha Divya Ritu Kriti Pari Arjun Rohan Kabir Vikram Imran Dev Aarav Yash Neel Raghav'.split(' ');
const MALE = new Set(['Arjun', 'Rohan', 'Kabir', 'Vikram', 'Imran', 'Dev', 'Aarav', 'Yash', 'Neel', 'Raghav']);
const CF = 'Anika Bhavna Chitra Deepa Esha Farah Gauri Heena Isha Jaya Kiran Lata Mansi Neha Omi Prisha Qadira Rhea Simran Tanvi'.split(' ');
const LN = 'Sharma Verma Rathore Khan Mehta Joshi Gupta Shekhawat Kapoor Nair Singh Bose'.split(' ');
const ADJ = ['Royal', 'Floral', 'Embroidered', 'Silk', 'Classic', 'Velvet', 'Zari', 'Pastel', 'Handloom', 'Festive'];
const FAB = ['Silk', 'Georgette', 'Cotton', 'Chanderi', 'Velvet', 'Organza', 'Linen'];
const COL = ['Maroon', 'Rose pink', 'Ivory', 'Emerald', 'Mustard', 'Navy'];
const OCC = ['Wedding', 'Festival', 'Office', 'Birthday', 'Engagement', 'Sangeet'];
const PW = { admin: 'Admin@123', designer: 'Designer@123', customer: 'Customer@123' };
const H = Object.fromEntries(Object.entries(PW).map(([k, v]) => [k, bcrypt.hashSync(v, 10)]));
const pad = n => String(n).padStart(2, '0');
const MEAS = () => ({ bust: 32 + ~~(rnd() * 8), waist: 26 + ~~(rnd() * 8), hips: 34 + ~~(rnd() * 8), shoulder: 13 + ~~(rnd() * 3), sleeve: 20 + ~~(rnd() * 4), garmentLength: 38 + ~~(rnd() * 8) });

const D = Object.fromEntries(Object.keys(M).map(k => [k, []]));

// ---------- users ----------
const admin = { _id: oid(), name: 'FASHION Admin', email: 'admin@fashion.test', password: H.admin, role: 'admin', city: 'Jaipur' };
D.User.push(admin);
const designers = DF.map((f, i) => ({
  _id: oid(), name: `${f} ${LN[(i * 7) % 12]}`, email: `designer${pad(i + 1)}@fashion.test`, password: H.designer, role: 'designer',
  city: CITIES[i % 8], phone: `98${pad(i + 10)}${pad(i + 20)}${pad(i + 30)}`, avatar: image('designers', `designer-${pad(i + 1)}`, () => faceSvg(i + 1, MALE.has(f)))
}));
const customers = CF.map((f, i) => ({
  _id: oid(), name: `${f} ${LN[(i * 5) % 12]}`, email: `customer${pad(i + 1)}@fashion.test`, password: H.customer, role: 'customer',
  city: CITIES[(i * 3) % 8], phone: `97${pad(i + 10)}${pad(i + 40)}${pad(i + 50)}`, avatar: image('customers', `customer-${pad(i + 1)}`, () => faceSvg(i + 200, false))
}));
D.User.push(...designers, ...customers);

// ---------- listings and inspiration posts ----------
const listings = [];
for (let i = 0; i < 60; i++) {
  const c = CATS[i % 7], d = designers[i % 30];
  listings.push({ _id: oid(), designer: d._id, title: `${ADJ[i % 10]} ${cap(c)}`, category: c, fabric: pick(FAB), price: 1500 + ~~(rnd() * 24) * 500, customizable: rnd() > 0.2,
    description: `Handcrafted ${c} by ${d.name}. Can be adjusted to your measurements.`, images: [image('dresses', `dress-${pad(i + 1)}`, () => dressSvg(c, i))] });
}
D.DressListing.push(...listings);
const posts = [];
for (let i = 0; i < 30; i++) {
  const c = CATS[(i * 3) % 7], cu = customers[i % 20];
  posts.push({ _id: oid(), customer: cu._id, title: `${pick(COL)} ${c} for ${pick(OCC).toLowerCase()}`, category: c, fabric: pick(FAB), colour: pick(COL), occasion: pick(OCC), budget: 2000 + ~~(rnd() * 20) * 500,
    description: 'I saw this style and would love a designer to recreate it for me.', images: [image('inspirations', `inspo-${pad(i + 1)}`, () => dressSvg(c, i + 2))] });
}
D.InspirationPost.push(...posts);

// ---------- reviews and profiles ----------
const rating = {};
for (let i = 0; i < 20; i++) {
  const des = designers[i], r = 3 + ~~(rnd() * 3);
  D.Review.push({ _id: oid(), customer: customers[i]._id, designer: des._id, rating: r, comment: pick(['Perfect fitting and delivered on time.', 'Lovely stitching and very polite.', 'Good work, slight delay in delivery.']) });
  rating[des._id] = [r];
}
const WEEK = [1, 2, 3, 4, 5, 6].map(w => ({ weekday: w, start: '10:00', end: '17:00' }));
designers.forEach((d, i) => {
  const rs = rating[d._id] || [], mine = listings.filter(l => String(l.designer) === String(d._id));
  D.DesignerProfile.push({ _id: oid(), user: d._id, studio: `${d.name.split(' ')[1]} ${pick(['Atelier', 'Boutique', 'Couture', 'Studio'])}`, city: d.city,
    bio: `Designer in ${d.city} creating custom outfits with careful finishing.`, experienceYears: 2 + (i * 7) % 16, specializations: [CATS[i % 7], CATS[(i + 3) % 7]],
    contactEmail: d.email, contactPhone: d.phone, portfolio: mine.flatMap(l => l.images).slice(0, 4), availability: WEEK,
    ratingAvg: rs.length ? +(rs.reduce((a, b) => a + b, 0) / rs.length).toFixed(1) : 0, ratingCount: rs.length, status: i >= 28 ? 'pending' : 'approved' });
});
customers.forEach(c => D.CustomerProfile.push({ _id: oid(), user: c._id, bio: 'Loves custom tailoring.', preferredCategories: [pick(CATS), pick(CATS)], measurements: MEAS() }));

// ---------- requests, orders, bookings ----------
const reqs = [];
for (let i = 0; i < 12; i++) {
  const l = listings[i];
  reqs.push({ _id: oid(), direction: 'customer_to_designer', customer: customers[i]._id, designer: l.designer, dress: l._id, details: 'I like this design and want the same one.',
    modifications: pick(['Full sleeves please', 'Change colour to maroon', 'Add a back zip']), measurements: MEAS(), proposedPrice: l.price + pick([0, 500, 1000]), status: ['pending', 'accepted', 'accepted', 'rejected'][i % 4] });
}
for (let i = 0; i < 6; i++) {
  const p = posts[i];
  reqs.push({ _id: oid(), direction: 'designer_to_customer', customer: p.customer, designer: designers[(i + 10) % 30]._id, inspiration: p._id, details: 'I can recreate this look with quality fabric.', proposedPrice: 6000 + i * 500, status: ['pending', 'accepted', 'pending'][i % 3] });
}
D.DressRequest.push(...reqs);
reqs.filter(r => r.status === 'accepted').forEach((r, i) => {
  const st = M.Order.ORDER_STATUSES.slice(0, 6)[i % 6], hist = M.Order.ORDER_STATUSES.slice(0, M.Order.ORDER_STATUSES.indexOf(st) + 1);
  D.Order.push({ _id: oid(), request: r._id, customer: r.customer, designer: r.designer, description: r.details, agreedPrice: r.proposedPrice, measurements: r.measurements,
    expectedDelivery: new Date(Date.now() + (10 + i) * 864e5), status: st, history: hist.map(s => ({ status: s, at: new Date() })) });
});
for (let i = 0; i < 12; i++) {
  const t = ['10:00', '11:00', '14:00', '15:00'][i % 4], day = new Date(); day.setHours(0, 0, 0, 0); day.setDate(day.getDate() + 2 + i);
  D.Booking.push({ _id: oid(), customer: customers[i]._id, designer: designers[i]._id, date: day, startTime: t, endTime: `${pad(+t.slice(0, 2) + 1)}:00`,
    purpose: pick(['New outfit consultation', 'Measurements', 'Alteration', 'Bridal consultation']), notes: 'Please keep reference photos ready.', status: ['pending', 'confirmed', 'rejected'][i % 3] });
}

// ---------- conversations and notifications ----------
for (let i = 0; i < 6; i++) {
  const c = customers[i], d = designers[i], cid = oid(), t0 = Date.now() - 36e5 * (10 - i);
  const lines = [[c, 'Hello! I liked your dress. Can you make it for me?'], [d, 'Hi! Yes, I can. Please share your measurements.'], [c, 'Sure. I will add them in the request.'], [d, 'Great, I can deliver in about 10 days.']];
  lines.forEach(([s, text], j) => D.Message.push({ _id: oid(), conversation: cid, sender: s._id, text, readBy: j < 3 ? [c._id, d._id] : [d._id], createdAt: new Date(t0 + j * 6e4) }));
  D.Conversation.push({ _id: cid, participants: [c._id, d._id], key: [c._id, d._id].map(String).sort().join('_'), lastMessage: lines[3][1], lastMessageAt: new Date(t0 + 3 * 6e4) });
  D.Notification.push({ user: c._id, type: 'message', message: `New message from ${d.name}`, link: `/chat/${cid}` });
}
designers.slice(0, 8).forEach((d, i) => D.Notification.push({ user: d._id, type: 'request', message: 'You have a new custom dress request', link: '/designer/requests' }));

// ---------- run ----------
(async () => {
  if (DRY) {
    let bad = 0;
    for (const [name, docs] of Object.entries(D)) {
      docs.forEach(d => { const e = new M[name](d).validateSync(); if (e) { bad++; console.log(`INVALID ${name}:`, e.message); } });
      console.log(name.padEnd(16), docs.length);
    }
    console.log(bad ? `${bad} invalid documents` : 'Dry run OK: every document passes validation.'); process.exit(bad ? 1 : 0);
  }
  await mongoose.connect(process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/fashion');
  for (const name of Object.keys(D)) { await M[name].deleteMany({}); await M[name].syncIndexes(); }
  for (const [name, docs] of Object.entries(D)) { await M[name].insertMany(docs); console.log('Inserted', String(docs.length).padStart(3), name); }
  console.log('\nSeed complete. Logins are listed in Documentation/DEMO_CREDENTIALS.md');
  await mongoose.disconnect();
})().catch(e => { console.error('Seed failed:', e.message); process.exit(1); });
