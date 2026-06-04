const mongoose = require('mongoose');
const Schema = new mongoose.Schema({
  name: String,
  email: { type: String, required: true, unique: true },
  password: String,
  role: { type: String, default: 'user' },
  createdAt: { type: Date, default: Date.now }
});
module.exports = mongoose.model('User', Schema);
