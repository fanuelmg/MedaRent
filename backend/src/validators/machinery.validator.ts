import { body, query } from 'express-validator';
import { MachineryCategory } from '../types';

const categories = Object.values(MachineryCategory);

export const createMachineryValidator = [
  body('title')
    .trim()
    .notEmpty()
    .withMessage('Title is required.')
    .isLength({ min: 3, max: 200 })
    .withMessage('Title must be between 3 and 200 characters.'),
  body('category')
    .notEmpty()
    .withMessage('Category is required.')
    .isIn(categories)
    .withMessage(`Category must be one of: ${categories.join(', ')}.`),
  body('city')
    .trim()
    .notEmpty()
    .withMessage('City is required.')
    .isLength({ min: 2, max: 100 })
    .withMessage('City must be between 2 and 100 characters.'),
  body('daily_rental_price')
    .notEmpty()
    .withMessage('Daily rental price is required.')
    .isFloat({ min: 0 })
    .withMessage('Daily rental price must be a positive number.'),
  body('description')
    .trim()
    .notEmpty()
    .withMessage('Description is required.')
    .isLength({ min: 10, max: 2000 })
    .withMessage('Description must be between 10 and 2000 characters.'),
];

export const updateMachineryValidator = [
  body('title')
    .optional()
    .trim()
    .isLength({ min: 3, max: 200 })
    .withMessage('Title must be between 3 and 200 characters.'),
  body('category')
    .optional()
    .isIn(categories)
    .withMessage(`Category must be one of: ${categories.join(', ')}.`),
  body('city')
    .optional()
    .trim()
    .isLength({ min: 2, max: 100 })
    .withMessage('City must be between 2 and 100 characters.'),
  body('daily_rental_price')
    .optional()
    .isFloat({ min: 0 })
    .withMessage('Daily rental price must be a positive number.'),
  body('description')
    .optional()
    .trim()
    .isLength({ min: 10, max: 2000 })
    .withMessage('Description must be between 10 and 2000 characters.'),
  body('availability_status')
    .optional()
    .isBoolean()
    .withMessage('Availability status must be a boolean.'),
];

export const searchMachineryValidator = [
  query('search').optional().trim(),
  query('category')
    .optional()
    .isIn(categories)
    .withMessage(`Category must be one of: ${categories.join(', ')}.`),
  query('city').optional().trim(),
  query('min_price')
    .optional()
    .isFloat({ min: 0 })
    .withMessage('Min price must be a positive number.'),
  query('max_price')
    .optional()
    .isFloat({ min: 0 })
    .withMessage('Max price must be a positive number.'),
  query('page')
    .optional()
    .isInt({ min: 1 })
    .withMessage('Page must be a positive integer.'),
  query('limit')
    .optional()
    .isInt({ min: 1, max: 50 })
    .withMessage('Limit must be between 1 and 50.'),
];
