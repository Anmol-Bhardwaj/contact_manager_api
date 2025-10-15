// models/contact.js
const mongoose = require('mongoose');

const contactSchema = new mongoose.Schema({
  firstName: { type: String, required: true },
  middleName: { type: String },
  lastName: { type: String, required: true },
  emailAddress: { type: String, required: true },
  phoneNumber: { type: String },
  addressLine1: { type: String },
  addressLine2: { type: String },
  province: { type: String },
  postcode: { type: String },
  country: { type: String }
}, {
  timestamps: true
});

module.exports = mongoose.model('Contact', contactSchema);
