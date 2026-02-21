const express = require('express');
const router = express.Router();
const doctorController = require('../controllers/Doctor');
const { protect } = require('../controllers/Auth');

router.post('/create', protect, doctorController.createDoctorProfile);
router.get('/me', protect, doctorController.getMyDoctorProfile);
router.patch('/update', protect, doctorController.updateDoctorProfile);
router.delete('/delete', protect, doctorController.deleteDoctorProfile);

module.exports = router;
