import { body } from 'express-validator';
import { UserRole } from '../types';

export const registerValidator = [
  body('full_name')
    .trim()
    .notEmpty()
    .withMessage('Full name is required.')
    .isLength({ min: 2, max: 100 })
    .withMessage('Full name must be between 2 and 100 characters.'),
  body('phone_number')
    .trim()
    .notEmpty()
    .withMessage('Phone number is required.')
    .matches(/^\+?[0-9]{9,15}$/)
    .withMessage('Please provide a valid phone number.'),
  body('email')
    .trim()
    .notEmpty()
    .withMessage('Email is required.')
    .isEmail()
    .withMessage('Please provide a valid email.')
    .normalizeEmail(),
  body('password')
    .notEmpty()
    .withMessage('Password is required.')
    .isLength({ min: 8 })
    .withMessage('Password must be at least 8 characters.'),
  body('role')
    .notEmpty()
    .withMessage('Role is required.')
    .isIn([UserRole.CONTRACTOR, UserRole.OWNER])
    .withMessage('Role must be either contractor or owner.'),
];

export const loginValidator = [
  body('email')
    .trim()
    .notEmpty()
    .withMessage('Email is required.')
    .isEmail()
    .withMessage('Please provide a valid email.')
    .normalizeEmail(),
  body('password').notEmpty().withMessage('Password is required.'),
];
