const mongoose = require('mongoose');

const MedicationSchema = new mongoose.Schema({
  name:      { type: String, required: true },
  generic:   { type: String },
  dose:      { type: String, required: true },
  route:     { type: String, enum: ['Oral','IV','Inhaled','Subcutaneous','Topical'], required: true },
  frequency: { type: String, required: true },
  time:      { type: String },
  status:    { type: String, enum: ['active','prn'], default: 'active' },
  notes:     { type: String }
});

const PatientSchema = new mongoose.Schema({
  patientId:  { type: String, unique: true, required: true },
  name:       { type: String, required: true },
  age:        { type: Number, required: true },
  gender:     { type: String, enum: ['Male','Female','Other'], required: true },
  ward:       { type: String, required: true },
  doctor:     { type: String, required: true },
  diagnosis:  { type: String, required: true },
  allergies:  [{ type: String }],
  vitals: {
    bp:   { type: String, default: '—' },
    hr:   { type: String, default: '—' },
    temp: { type: String, default: '—' },
    spo2: { type: String, default: '—' }
  },
  medications: [MedicationSchema],
  createdAt:   { type: Date, default: Date.now },
  updatedAt:   { type: Date, default: Date.now }
});

// Auto-generate patientId before saving
PatientSchema.pre('validate', async function(next) {
  if (!this.patientId) {
    const count = await mongoose.model('Patient').countDocuments();
    this.patientId = 'MS-' + String(count + 1).padStart(4, '0');
  }
  next();
});

module.exports = mongoose.model('Patient', PatientSchema);