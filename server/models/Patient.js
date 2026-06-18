const mongoose = require('mongoose');

const patientSchema = new mongoose.Schema({
  name:          { type: String, required: true },
  email:         { type: String, required: true, unique: true },
  phone:         { type: String, required: true },
  age:           { type: Number, required: true },
  gender:        { type: String, enum: ['Male', 'Female', 'Other'], required: true },
  address:       { type: String },
  bloodGroup:    { type: String },
  medicalHistory:{ type: [String], default: [] },
  isActive:      { type: Boolean, default: true }
}, { timestamps: true });

module.exports = mongoose.model('Patient', patientSchema);