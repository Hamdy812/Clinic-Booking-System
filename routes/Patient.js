const express = require('express');
const patientController = require('../controllers/Patient');
const { protect } = require('../controllers/Auth');
const router = express.Router();

router.post('/create-patient' ,protect,patientController.createpatient)

module.exports=router
