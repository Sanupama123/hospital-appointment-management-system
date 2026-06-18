const mongoose = require('mongoose');

const doctorSchema = new mongoose.Schema({
  name:            { type: String,  required: true },
  email:           { type: String,  required: true, unique: true },
  phone:           { type: String,  required: true },
  specialization:  { type: String,  required: true },
  experience:      { type: Number,  required: true },
  availableDays:   { type: [String],required: true },
  availableTime: {
    start: { type: String },
    end:   { type: String }
  },
  consultationFee: { type: Number,  required: true },
  profileImage:    { type: String,  default: '' },
  isActive:        { type: Boolean, default: true }
}, { timestamps: true });

module.exports = mongoose.model('Doctor', doctorSchema);