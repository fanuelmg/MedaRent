import { Response, NextFunction } from 'express';
import { bookingService } from '../services/booking.service';
import { AuthRequest } from '../middleware/auth';
import { BookingStatus } from '../types';

export const bookingController = {
  async create(req: AuthRequest, res: Response, next: NextFunction) {
    try {
      const booking = await bookingService.create(req.user!.userId, req.body);
      res.status(201).json({
        success: true,
        message: 'Booking request submitted.',
        data: booking,
      });
    } catch (error) {
      next(error);
    }
  },

  async getMyBookings(req: AuthRequest, res: Response, next: NextFunction) {
    try {
      const page = parseInt(req.query.page as string) || 1;
      const limit = parseInt(req.query.limit as string) || 20;
      const result = await bookingService.getContractorBookings(req.user!.userId, page, limit);
      res.status(200).json({
        success: true,
        message: 'Bookings retrieved.',
        data: result.bookings,
        pagination: {
          page,
          limit,
          total: result.total,
          totalPages: Math.ceil(result.total / limit),
        },
      });
    } catch (error) {
      next(error);
    }
  },

  async getOwnerBookings(req: AuthRequest, res: Response, next: NextFunction) {
    try {
      const page = parseInt(req.query.page as string) || 1;
      const limit = parseInt(req.query.limit as string) || 20;
      const result = await bookingService.getOwnerBookings(req.user!.userId, page, limit);
      res.status(200).json({
        success: true,
        message: 'Booking requests retrieved.',
        data: result.bookings,
        pagination: {
          page,
          limit,
          total: result.total,
          totalPages: Math.ceil(result.total / limit),
        },
      });
    } catch (error) {
      next(error);
    }
  },

  async getDetails(req: AuthRequest, res: Response, next: NextFunction) {
    try {
      const booking = await bookingService.getBookingDetails(req.params.id, req.user!.userId);
      res.status(200).json({
        success: true,
        message: 'Booking details retrieved.',
        data: booking,
      });
    } catch (error) {
      next(error);
    }
  },

  async updateStatus(req: AuthRequest, res: Response, next: NextFunction) {
    try {
      const booking = await bookingService.updateStatus(
        req.params.id,
        req.user!.userId,
        req.body.status as BookingStatus
      );
      res.status(200).json({
        success: true,
        message: `Booking ${req.body.status}.`,
        data: booking,
      });
    } catch (error) {
      next(error);
    }
  },
};
