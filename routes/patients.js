const express = require('express');
const Patient = require('../models/Patient');
const router  = express.Router();

// ── MIDDLEWARE ──


// ── GET /api/patients ── list all patients (summary)
router.get('/',  async (req, res) => {
  try {
    const patients = await Patient.find({}, 'patientId name age gender ward doctor createdAt');
    res.json(patients);
  } catch (e) {
    res.status(500).json({ error: e.message });
  }
});

// ── GET /api/patients/:id ── full patient by patientId (QR lookup)
router.get('/:id',  async (req, res) => {
  try {
    const p = await Patient.findOne({ patientId: req.params.id });
    if (!p) return res.status(404).json({ error: 'Patient not found' });
    res.json(p);
  } catch (e) {
    res.status(500).json({ error: e.message });
  }
});

// ── POST /api/patients ── create new patient
router.post('/',  async (req, res) => {
  try {
    const patient = new Patient(req.body);
    await patient.save();
    res.status(201).json({ patientId: patient.patientId, _id: patient._id });
  } catch (e) {
    res.status(400).json({ error: e.message });
  }
});

// ── PUT /api/patients/:id ── update patient
router.put('/:id',  async (req, res) => {
  try {
    req.body.updatedAt = new Date();
    const p = await Patient.findOneAndUpdate(
      { patientId: req.params.id },
      req.body,
      { new: true, runValidators: true }
    );
    if (!p) return res.status(404).json({ error: 'Patient not found' });
    res.json(p);
  } catch (e) {
    res.status(400).json({ error: e.message });
  }
});

// ── DELETE /api/patients/:id ──
router.delete('/:id',  async (req, res) => {
  try {
    const p = await Patient.findOneAndDelete({ patientId: req.params.id });
    if (!p) return res.status(404).json({ error: 'Patient not found' });
    res.json({ message: 'Patient deleted' });
  } catch (e) {
    res.status(500).json({ error: e.message });
  }
});

module.exports = router;
