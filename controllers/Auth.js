const asynHandler=require('express-async-handler')
const express=require('express')
const Usermodel=require('../models/Authschema')
const token=require('../middlewares/CreateToken')
const ApiError=require('../middlewares/Apierrors')
const bcrypt=require('bcrypt')
const crypto = require('crypto');
const jwt = require('jsonwebtoken');


//sign up
exports.signup=asynHandler(async(req,res,next)=>{
    const {name,email,password,role}=req.body
 const allowedRoles = ['doctor', 'patient','admin'];
  const finalRole = allowedRoles.includes(role) ? role : 'patient';

const user=await Usermodel.create({
    name,
    email,
    password,
    role:finalRole
})
    const jtoken=token(user._id);
     res.status(201).json({data:user,jtoken})
})


// login
exports.login=asynHandler(async(req,res,next)=>{
    const {email,password}=req.body
    if (!email || !password) {
    return next(new ApiError('Email and password are required', 400));
  }
    const user = await Usermodel.findOne({ email }).select('+password');

    if(!user||!await bcrypt.compare(password,user.password) ){
    return next(new ApiError('Invalid email or password', 401));  
  }
 const jtoken = token(user._id);
  user.password = undefined;

  res.status(200).json({
    status: 'success',
    jtoken,
    data: user,
  });
});



// protect operation of admin
exports.protect = asynHandler(async (req, res, next) => {
  let token;

  if (req.headers.authorization && req.headers.authorization.startsWith("Bearer")) {
    token = req.headers.authorization.split(" ")[1];
  }

  if (!token) {
    return next(new ApiError('You are not logged in, please log in first', 401));
  }

  const decoded = jwt.verify(token, process.env.JWT_SECRET_KEY);
  const current = await Usermodel.findById(decoded.userId);

  if (!current) {
    return next(new ApiError('The user belonging to this token no longer exists', 401));
  }

  //pass changed after token created
  let passchangedtimestamp;
  if (current.passwordChangedAt) {
    passchangedtimestamp = parseInt(current.passwordChangedAt.getTime() / 1000, 10);
  }

  if (passchangedtimestamp && passchangedtimestamp > decoded.iat) {
    return next(new ApiError('User changed password, please log in again', 401));
  }

  req.user = current;
  next();
});


//allowed people to use crud
exports.allowedTo=(...roles)=>asynHandler(async (req, res, next) => {
  if (!roles.includes(req.user.role)) {
    return next(new ApiError('You are not allwoed to access this', 403));

  }
   next();
});

// reset code
exports.forgetpassword = asynHandler(async (req, res, next) => {
    const user=await Usermodel.findOne({email:req.body.email})

    if(!user)return next(new ApiError("user not found"),404)

    
        // Generate reset code
        const resetcode = Math.floor(100000 + Math.random() * 900000).toString();
    
        // Hash the code
        const hashedresetcode = crypto
        .createHash('sha256')
        .update(resetcode)
        .digest('hex');

        user.passwordresetcode=hashedresetcode
        user.passwordresetcodeexpires=Date.now()+10*60*1000
        user.passwordresetverified=false;

        
  await user.save();
  // Email message
    const msg = `Hi ${user.name},
    Here are three easy ways to get back into your account.
    Use this code in the app to reset your password:
    ${resetcode}
    This code is valid for 10 minutes.
    `;

       try {
    await sendemail({
    email: user.email,
    subject: 'Your password reset code (valid for 10 min)',
    message: msg,
  });

  } catch (error) {
    user.passwordresetcode = undefined;
  user.passwordresetcodeexpires = undefined
  user.passwordresetverified = undefined;
  await user.save();
  return next(new ApiError("there is an error in sending email",500))
  }

  res
    .status(200)
    .json({ status: 'success', message: 'Reset code sent to email' });
});


//verify code
exports.verifyPassResetCode = asynHandler(async (req, res, next) => {
    const hashedresetcode = crypto
        .createHash('sha256')
        .update(req.body.resetcode)
        .digest('hex');

    const user=await Usermodel.findOne({
        passwordresetcode: hashedresetcode,
    passwordresetcodeexpires: { $gt: Date.now() },
    })

if (!user) {
    return next(new ApiError('Reset code invalid or expired'));
  }

  // 2) Reset code valid
  user.passwordresetverified = true;
  await user.save();

  res.status(200).json({
    status: 'Success',
  });
})


//change password
exports.changepassword=asynHandler(async (req, res, next) => {
 const user = await Usermodel.findOne({ email: req.body.email });
  if (!user) 
    return next(new ApiError(`There is no user with email ${req.body.email}`, 404) )
    
  if(!user.passwordresetverified) return next(new ApiError('reset code not verified', 400) )

    user.password=req.body.newPassword
    
    user.passwordresetcode = undefined;
  user.passwordresetcodeexpires = undefined
  user.passwordresetverified = undefined;

  await user.save();

  // 3) if everything is ok, generate token
  const token = createToken(user._id);
  res.status(200).json({ token });
})
