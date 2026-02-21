const express = require('express');
const router = express.Router();
const { protect } = require('../controllers/Auth');
const {
    bookAppointment,
    getMyAppointments,
    updateAppointmentStatus,
    cancelAppointment
} = require('../controllers/Appointment');

router.post('/book', protect, bookAppointment);

router.get('/my', protect, getMyAppointments);

router.patch('/update/:appointmentId', protect, updateAppointmentStatus);

router.patch('/cancel/:appointmentId', protect, cancelAppointment);

module.exports = router;
