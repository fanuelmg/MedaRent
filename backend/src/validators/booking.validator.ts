import { body } from 'express-validator';

export const createBookingValidator = [
  body('machinery_id')
    .notEmpty()
    .withMessage('Machinery ID is required.')
    .isUUID()
    .withMessage('Invalid machinery ID.'),
  body('start_date')
    .notEmpty()
    .withMessage('Start date is required.')
    .isISO8601()
    .withMessage('Start date must be a valid date.'),
  body('end_date')
    .notEmpty()
    .withMessage('End date is required.')
    .isISO8601()
    .withMessage('End date must be a valid date.'),
  body('message')
    .optional()
    .trim()
    .isLength({ max: 1000 })
    .withMessage('Message must be at most 1000 characters.'),
];

export const updateBookingStatusValidator = [
  body('status')
    .notEmpty()
    .withMessage('Status is required.')
    .isIn(['accepted', 'rejected', 'completed'])
    .withMessage('Status must be accepted, rejected, or completed.'),
];
