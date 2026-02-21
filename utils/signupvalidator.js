const { check } = require('express-validator');
const validatorMiddleware = require('../middlewares/validatorMiddleware');

exports.signupvalidator=[
    check('name')
    .notEmpty().withMessage('name is requierd')
    .isLength({ min: 4}).withMessage('Name must be at least 4 chars'),

    check('email')
    .notEmpty().withMessage('email is requierd')
    .isEmail().withMessage('Invalid email format'),

    check('password')
    .notEmpty().withMessage('password is requierd')
    .isLength({ min: 6 }).withMessage('Password must be at least 6 chars'),

    check('role')
    .notEmpty().withMessage('role is requierd')
     .optional(),
    
  validatorMiddleware,
];
