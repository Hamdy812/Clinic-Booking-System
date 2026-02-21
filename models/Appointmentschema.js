const express=require('express')
const mongoose=require("mongoose")
const bcrypt=require('bcrypt')
const Appointmentschema=mongoose.Schema({
      doctor: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Doctor',
    required: true,
  },
     patient: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true,
  },

   date:{
    type:Date,
   required: true,

   },
    startTime: {
    type: String,
    required: true,
  },

  endTime: {
    type: String,
    required: true,
  },
  status:{
    type:String,
    enum: ['pending', 'confirmed', 'canceled'],
    default:'pending',
  },
  paymentstatus:{
    type:String,
    enum: ['paid', 'unpaid', 'failed'],
    default:'unpaid',
  },

},{timestamps:true});
const Appointmentmodel=mongoose.model('Appointment',Appointmentschema);
module.exports=Appointmentmodel;