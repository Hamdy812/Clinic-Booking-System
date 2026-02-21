const express=require('express')
const mongoose=require("mongoose")
const bcrypt=require('bcrypt')
const Doctorschema=mongoose.Schema({
    user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true,
    unique: true,
  },
    department:{
        type:String,
        required:[true,'department name must be provided'],
        minlength:5,
        maxlength:100,
         unique:[true,'department name must defiend once']
    },
    clinicname:{
        type:String,
         required: true,
    },
    clinicaddress:{
        type:String,
         required: true,
    },
   price: {
    type: Number,
    required: true,
  },
  duration:{
    type: Number,
    required: true,
  },
  rating:{
 type: Number,
    default: 0,
  },

  ratingsQuantity: {
    type: Number,
    default: 0,
  },
  isApproved:{
    type:Boolean,
    default:false,
  }


    
},{timestamps:true});

const doctormodel=mongoose.model('doctor',Doctorschema);
module.exports=doctormodel;