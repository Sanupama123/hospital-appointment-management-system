const express = require('express');
const router = express.Router();

router.get('/', async (req, res) => {
  try {
    const mongoose = require('mongoose');
    const Doctor = mongoose.model('Doctor');
    const doctors = await Doctor.find({ isActive: true });
    res.json(doctors);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

router.post('/', async (req, res) => {
  try {
    const mongoose = require('mongoose');
    const Doctor = mongoose.model('Doctor');
    const doctor = new Doctor(req.body);
    await doctor.save();
    res.status(201).json({ message: 'Doctor added ✅', doctor });
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

router.put('/:id', async (req, res) => {
  try {
    const mongoose = require('mongoose');
    const Doctor = mongoose.model('Doctor');
    const doctor = await Doctor.findByIdAndUpdate(req.params.id, req.body, { new: true });
    res.json({ message: 'Doctor updated ✅', doctor });
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

router.delete('/:id', async (req, res) => {
  try {
    const mongoose = require('mongoose');
    const Doctor = mongoose.model('Doctor');
    await Doctor.findByIdAndUpdate(req.params.id, { isActive: false });
    res.json({ message: 'Doctor removed ✅' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;