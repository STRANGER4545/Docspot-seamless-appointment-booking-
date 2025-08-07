// models/Doctor.js
const mongoose = require('mongoose');

const doctorSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  specialty: { type: String, required: true },
  availableTimes: [{ type: String }], // e.g., ["09:00", "10:00"]
  appointments: [{ type: mongoose.Schema.Types.ObjectId, ref: 'Appointment' }],
});

const Doctor = mongoose.model('Doctor', doctorSchema);
module.exports = Doctor;