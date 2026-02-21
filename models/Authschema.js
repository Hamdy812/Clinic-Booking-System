const express=require('express')
const mongoose=require("mongoose")
const bcrypt=require('bcrypt')
const userschmea=mongoose.Schema({
    name:{
        type:String,
        required:[true,'name must be declared'],
        minlength:4,
        maxlength:50,
    },
     email:{
        type:String,
        required:[true,'email must be provided'],
        minlength:11,
        maxlength:100,
         unique:[true,'email must defiend once']

    },
    phone:String,
    password:{
        type:String,
         required:[true,'password Required'],
       minlength:[6,"too short password"],

    },
    role:{
        type: String,
       enum:['doctor','admin',"patient"],
       default:'patient',
    },
     passwordchangedAt:{type:Date,},
    passwordresetcode:{type:String,},
    passwordresetcodeexpires:{type:Date,},
    passwordresetverified:{type:Boolean,},
},{timestamps:true});

userschmea.pre('save', async function () {
    if (!this.isModified('password')) return;

    const salt = await bcrypt.genSalt(10);
    this.password = await bcrypt.hash(this.password, salt);
});



const usermodel=mongoose.model('user',userschmea);
module.exports=usermodel;