const express=require('express')
const mongoose=require("mongoose")
const bcrypt=require('bcrypt')
const Patientschema=mongoose.Schema({
    user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true,
    unique: true,
  },
  phone:{
    type:Number,
    required:['phone number is required']
  },
   age:{
    type:Number,
    required:['age  is required']

  },
   gender:{
    type:String,
    required:[' gender is required']
  },
  address:{
    type:String,
    required:[' address is required']
  },
    
},{timestamps:true});

const Patientmodel=mongoose.model('patient',Patientschema);
module.exports=Patientmodel;