const { check } = require('express-validator');
const validatorMiddleware = require('../middlewares/validatorMiddleware');

exports.loginvalidator=[
    check('email')
    .notEmpty().withMessage('email is requierd')
    .isEmail().withMessage('Invalid email format'),
    check('password')
    .notEmpty().withMessage('password is requierd')
    .isLength({ min: 6 }).withMessage('Password must be at least 6 chars'),

  validatorMiddleware,
];
