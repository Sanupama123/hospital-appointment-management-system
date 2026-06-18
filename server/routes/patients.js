const express = require('express');
const router = express.Router();

router.get('/', async (req, res) => {
  try {
    const mongoose = require('mongoose');
    const Patient = mongoose.model('Patient');
    const patients = await Patient.find({ isActive: true });
    res.json(patients);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

router.post('/', async (req, res) => {
  try {
    const mongoose = require('mongoose');
    const Patient = mongoose.model('Patient');
    const patient = new Patient(req.body);
    await patient.save();
    res.status(201).json({ message: 'Patient added ✅', patient });
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

router.put('/:id', async (req, res) => {
  try {
    const mongoose = require('mongoose');
    const Patient = mongoose.model('Patient');
    const patient = await Patient.findByIdAndUpdate(req.params.id, req.body, { new: true });
    res.json({ message: 'Patient updated ✅', patient });
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

module.exports = router;