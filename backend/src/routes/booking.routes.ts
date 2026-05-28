import { Router } from 'express';
import { bookingController } from '../controllers/booking.controller';
import { createBookingValidator, updateBookingStatusValidator } from '../validators/booking.validator';
import { validate } from '../validators/validate';
import { authenticate, authorize } from '../middleware/auth';
import { UserRole } from '../types';

const router = Router();

// Contractor routes
router.post(
  '/',
  authenticate,
  authorize(UserRole.CONTRACTOR),
  createBookingValidator,
  validate,
  bookingController.create
);

router.get(
  '/my-bookings',
  authenticate,
  authorize(UserRole.CONTRACTOR),
  bookingController.getMyBookings
);

// Owner routes
router.get(
  '/owner/requests',
  authenticate,
  authorize(UserRole.OWNER),
  bookingController.getOwnerBookings
);

router.patch(
  '/:id/status',
  authenticate,
  authorize(UserRole.OWNER),
  updateBookingStatusValidator,
  validate,
  bookingController.updateStatus
);

// Shared routes
router.get(
  '/:id',
  authenticate,
  authorize(UserRole.CONTRACTOR, UserRole.OWNER),
  bookingController.getDetails
);

export default router;
