import { userModel } from '../models/user.model';
import { machineryModel } from '../models/machinery.model';
import { bookingModel } from '../models/booking.model';
import { AppError } from '../middleware/errorHandler';

export const adminService = {
  async getDashboardStats() {
    const [usersByRole, machineryCount, bookingsByStatus, bookingCount] = await Promise.all([
      userModel.countByRole(),
      machineryModel.countAll(),
      bookingModel.countByStatus(),
      bookingModel.countAll(),
    ]);

    const categoryCounts = await machineryModel.countByCategory();

    return {
      users: usersByRole,
      totalMachinery: machineryCount,
      totalBookings: bookingCount,
      bookingsByStatus,
      machineryByCategory: categoryCounts,
    };
  },

  async getAllUsers(page: number = 1, limit: number = 20) {
    return userModel.findAll(page, limit);
  },

  async toggleUserStatus(userId: string) {
    const user = await userModel.findById(userId);
    if (!user) {
      throw new AppError('User not found.', 404);
    }

    return userModel.updateStatus(userId, !user.is_active);
  },

  async getAllMachinery(page: number = 1, limit: number = 20) {
    return machineryModel.findAllAdmin(page, limit);
  },

  async deleteMachinery(machineryId: string) {
    const machinery = await machineryModel.findById(machineryId);
    if (!machinery) {
      throw new AppError('Machinery not found.', 404);
    }

    return machineryModel.delete(machineryId);
  },

  async getAllBookings(page: number = 1, limit: number = 20) {
    return bookingModel.findAll(page, limit);
  },
};
