const express = require('express');
const router = express.Router();

router.get('/', async (req, res) => {
  try {
    const mongoose = require('mongoose');
    const Appointment = mongoose.model('Appointment');
    const appointments = await Appointment.find()
      .populate('patient', 'name email phone')
      .populate('doctor', 'name specialization');
    res.json(appointments);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

router.post('/', async (req, res) => {
  try {
    const mongoose = require('mongoose');
    const Appointment = mongoose.model('Appointment');
    const appointment = new Appointment(req.body);
    await appointment.save();
    res.status(201).json({ message: 'Appointment booked ✅', appointment });
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

router.put('/:id', async (req, res) => {
  try {
    const mongoose = require('mongoose');
    const Appointment = mongoose.model('Appointment');
    const appointment = await Appointment.findByIdAndUpdate(req.params.id, req.body, { new: true });
    res.json({ message: 'Appointment updated ✅', appointment });
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

router.delete('/:id', async (req, res) => {
  try {
    const mongoose = require('mongoose');
    const Appointment = mongoose.model('Appointment');
    await Appointment.findByIdAndUpdate(req.params.id, { status: 'Cancelled' });
    res.json({ message: 'Appointment cancelled ✅' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;