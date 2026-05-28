import { bookingModel } from '../models/booking.model';
import { machineryModel } from '../models/machinery.model';
import { BookingStatus } from '../types';
import { AppError } from '../middleware/errorHandler';

export const bookingService = {
  async create(contractorId: string, data: {
    machinery_id: string;
    start_date: string;
    end_date: string;
    message?: string;
  }) {
    const machinery = await machineryModel.findById(data.machinery_id);
    if (!machinery) {
      throw new AppError('Machinery not found.', 404);
    }

    if (!machinery.availability_status) {
      throw new AppError('Machinery is not currently available.', 400);
    }

    if (machinery.owner_id === contractorId) {
      throw new AppError('You cannot book your own machinery.', 400);
    }

    const startDate = new Date(data.start_date);
    const endDate = new Date(data.end_date);

    if (startDate >= endDate) {
      throw new AppError('End date must be after start date.', 400);
    }

    if (startDate < new Date()) {
      throw new AppError('Start date cannot be in the past.', 400);
    }

    const hasOverlap = await bookingModel.hasOverlap(
      data.machinery_id,
      data.start_date,
      data.end_date
    );

    if (hasOverlap) {
      throw new AppError('Machinery is already booked for the selected dates.', 409);
    }

    const days = Math.ceil((endDate.getTime() - startDate.getTime()) / (1000 * 60 * 60 * 24));
    const totalPrice = days * machinery.daily_rental_price;

    return bookingModel.create({
      machinery_id: data.machinery_id,
      contractor_id: contractorId,
      owner_id: machinery.owner_id,
      start_date: data.start_date,
      end_date: data.end_date,
      message: data.message,
      total_price: totalPrice,
    });
  },

  async getContractorBookings(contractorId: string, page: number = 1, limit: number = 20) {
    return bookingModel.findByContractor(contractorId, page, limit);
  },

  async getOwnerBookings(ownerId: string, page: number = 1, limit: number = 20) {
    return bookingModel.findByOwner(ownerId, page, limit);
  },

  async getBookingDetails(bookingId: string, userId: string) {
    const booking = await bookingModel.findByIdWithDetails(bookingId);
    if (!booking) {
      throw new AppError('Booking not found.', 404);
    }

    if (booking.contractor_id !== userId && booking.owner_id !== userId) {
      throw new AppError('You do not have access to this booking.', 403);
    }

    return booking;
  },

  async updateStatus(bookingId: string, ownerId: string, status: BookingStatus) {
    const booking = await bookingModel.findById(bookingId);
    if (!booking) {
      throw new AppError('Booking not found.', 404);
    }

    if (booking.owner_id !== ownerId) {
      throw new AppError('Only the machinery owner can update booking status.', 403);
    }

    if (booking.status === BookingStatus.REJECTED || booking.status === BookingStatus.COMPLETED) {
      throw new AppError(`Cannot update a ${booking.status} booking.`, 400);
    }

    if (status === BookingStatus.COMPLETED && booking.status !== BookingStatus.ACCEPTED) {
      throw new AppError('Only accepted bookings can be marked as completed.', 400);
    }

    return bookingModel.updateStatus(bookingId, status);
  },
};
