const asynHandler=require('express-async-handler')
const express=require('express')
const Doctormodel=require('../models/Doctorschema')
const token=require('../middlewares/CreateToken')
const ApiError=require('../middlewares/Apierrors')

// create new doctor
exports.createDoctorProfile = asynHandler(async (req, res, next) => {
    if (!req.user || req.user.role !== 'doctor') {
        return next(new ApiError('Only doctor can create a profile', 403));
    }


    const exsist = await Doctormodel.findOne({ user: req.user._id });
    if (exsist) {
        return next(new ApiError('There is a profile already for this doctor', 400));
    }

    const newdoctor = await Doctormodel.create({
        user: req.user._id,
        department: req.body.department,
        clinicname: req.body.clinicname,
        clinicaddress: req.body.clinicaddress,
        price: req.body.price,
        duration: req.body.duration,
        rating: req.body.rating,
        ratingsQuantity: req.body.ratingsQuantity,
        isApproved: req.body.isApproved
    });

    res.status(201).json({
        status: 'success',
        data: newdoctor
    });
});


// get my profile
exports.getMyDoctorProfile =asynHandler(async(req,res,next)=>{
const doctor = await Doctormodel.findOne({ user: req.user._id })
    .populate('user', 'name email');
    if(!doctor){
    return next(new ApiError('No doctor found',404))
}

    res.status(200).json({
        status:'success',
        data:doctor 
    })

})

// update my profile
exports.updateDoctorProfile=asynHandler(async(req,res,next)=>{
const doctor = await Doctormodel.findOneAndUpdate({ user: req.user._id },req.body,{new:true,runValidators: true})

 if(!doctor){
    return new ApiError('no doctor found',404)
    }

    res.status(200).json({
        status:'success',
        data:doctor 
    })
})


// delete my profile
exports.deleteDoctorProfile=asynHandler(async(req,res,next)=>{
const doctor = await Doctormodel.findOneAndDelete({ user: req.user._id })

 if(!doctor){
    return new ApiError('no doctor found',404)
    }

    res.status(200).json({
        status:'success',
        data:doctor 
    })
})