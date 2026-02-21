const asyncHandler = require('express-async-handler');
const Appointment = require('../models/Appointmentschema');
const ApiError = require('../middlewares/Apierrors')

// doctor view
// get my appointment
exports.getMyAppointments=asyncHandler(async(req,res,next)=>{
        if (!req.user) return next(new ApiError('User not found', 401));

        let appointment
        if(req.user.role=='patient'){
            appointment=await Appointment.findOne({patient: req.user._id })
             .populate('doctor', 'department clinicname clinicaddress');
        }else if(req.user.role=='doctor'){
            appointment=await Appointment.findOne({doctor: req.user._id })
                        .populate('patient', 'name email phone');

        }else{
            return next(new ApiError('Appointment not found', 404));

        }
        res.status(200).json({
             status: 'success',
        data: appointments
        })
})

//update appointment
exports.updateAppointmentStatus=asyncHandler(async(req,res,next)=>{
    if (!req.user || req.user.role !== 'Doctor') {
        return next(new ApiError('Only doctor can update appointment status', 403));
    }
     const { appointmentId } = req.params;
    const { status } = req.body;
     const appointment = await Appointment.findOne({ _id: appointmentId, doctor: req.user._id });
    if (!appointment) return next(new ApiError('Appointment not found', 404));

    appointment.status = status;
    await appointment.save();

    res.status(200).json({
        status: 'success',
        data: appointment
    });
})

// paitent view
// create appointemnt
exports.bookAppointment =asyncHandler(async(req,res,next)=>{
     if (!req.user || req.user.role !== 'patient') {
        return next(new ApiError('Only patients can book appointments', 403));
    }
        const { doctorId, date, startTime,endTime,status,paymentstatus } = req.body;
    const appointment=await Appointment.create({
         patient: req.user._id,
        doctor: doctorId,
        date,
        startTime,
        endTime,
        status,
        paymentstatus
    })
      res.status(201).json({
        status: 'success',
        data: appointment
    });
})

// cancel appointment

exports.cancelAppointment  =asyncHandler(async(req,res,next)=>{
     if (!req.user || req.user.role !== 'Patient') {
        return next(new ApiError('Only patients can book appointments', 403));
    }
    const { appointmentId } = req.params;
    const appointment = await Appointment.findOne({ _id: appointmentId, patient: req.user._id });

        if (!appointment) return next(new ApiError('Appointment not found', 404));

    appointment.status = 'cancelled';
    await appointment.save();

    res.status(200).json({
        status: 'success',
        data: appointment
    });


})