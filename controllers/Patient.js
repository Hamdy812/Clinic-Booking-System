const asynHandler = require('express-async-handler');
const Patient = require('../models/Patientschema');
const User = require('../models/Authschema'); 
const ApiError = require('../middlewares/Apierrors');

exports.createpatient = asynHandler(async (req, res, next) => {

    const { user, phone, age, gender, address } = req.body;

    const existingUser = await User.findById(user);
    if (!existingUser) {
        return next(new ApiError('User not found', 404));
    }

    if (existingUser.role !== 'patient') {
        return next(new ApiError('Only patients can create this account', 403));
    }
    const existingPatient = await Patient.findOne({ user });
    if (existingPatient) {
        return next(new ApiError('This patient already exists', 400));
    }
    const patient = await Patient.create({
        user,
        phone,
        age,
        gender,
        address
    });

    res.status(201).json({
        status: 'success',
        data: patient
    });
});