// backend/controllers/appointmentController.js
const asyncHandler = require('express-async-handler');
const Appointment = require('../models/Appointment');
const Doctor = require('../models/Doctor');

// @desc    Book a new appointment
// @route   POST /api/appointments
// @access  Private (User)
const bookAppointment = asyncHandler(async (req, res) => {
  const { doctorId, date, time } = req.body;
  const patientId = req.user._id;

  const doctor = await Doctor.findById(doctorId);
  if (!doctor) {
    res.status(404);
    throw new Error('Doctor not found');
  }

  // Check if the time slot is available
  // This is a basic check; a more robust system is needed
  // ...

  const appointment = await Appointment.create({
    patient: patientId,
    doctor: doctorId,
    date,
    time,
  });

  if (appointment) {
    // Add the appointment to the doctor's record
    doctor.appointments.push(appointment._id);
    await doctor.save();
    res.status(201).json(appointment);
  } else {
    res.status(400);
    throw new Error('Invalid appointment data');
  }
});

// @desc    Get user's appointments
// @route   GET /api/appointments/myappointments
// @access  Private (User)
const getMyAppointments = asyncHandler(async (req, res) => {
  const appointments = await Appointment.find({ patient: req.user._id })
    .populate({
      path: 'doctor',
      populate: {
        path: 'userId',
        select: 'name email',
      },
    });
  res.json(appointments);
});

module.exports = { bookAppointment, getMyAppointments };