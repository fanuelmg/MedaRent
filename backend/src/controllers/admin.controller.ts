import { Response, NextFunction } from 'express';
import { adminService } from '../services/admin.service';
import { AuthRequest } from '../middleware/auth';

export const adminController = {
  async getDashboard(req: AuthRequest, res: Response, next: NextFunction) {
    try {
      const stats = await adminService.getDashboardStats();
      res.status(200).json({
        success: true,
        message: 'Dashboard statistics retrieved.',
        data: stats,
      });
    } catch (error) {
      next(error);
    }
  },

  async getUsers(req: AuthRequest, res: Response, next: NextFunction) {
    try {
      const page = parseInt(req.query.page as string) || 1;
      const limit = parseInt(req.query.limit as string) || 20;
      const result = await adminService.getAllUsers(page, limit);
      res.status(200).json({
        success: true,
        message: 'Users retrieved.',
        data: result.users,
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

  async toggleUserStatus(req: AuthRequest, res: Response, next: NextFunction) {
    try {
      const user = await adminService.toggleUserStatus(req.params.id);
      res.status(200).json({
        success: true,
        message: `User ${user?.is_active ? 'activated' : 'deactivated'}.`,
        data: user,
      });
    } catch (error) {
      next(error);
    }
  },

  async getMachinery(req: AuthRequest, res: Response, next: NextFunction) {
    try {
      const page = parseInt(req.query.page as string) || 1;
      const limit = parseInt(req.query.limit as string) || 20;
      const result = await adminService.getAllMachinery(page, limit);
      res.status(200).json({
        success: true,
        message: 'Machinery retrieved.',
        data: result.machinery,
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

  async deleteMachinery(req: AuthRequest, res: Response, next: NextFunction) {
    try {
      await adminService.deleteMachinery(req.params.id);
      res.status(200).json({
        success: true,
        message: 'Machinery deleted.',
      });
    } catch (error) {
      next(error);
    }
  },

  async getBookings(req: AuthRequest, res: Response, next: NextFunction) {
    try {
      const page = parseInt(req.query.page as string) || 1;
      const limit = parseInt(req.query.limit as string) || 20;
      const result = await adminService.getAllBookings(page, limit);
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
};
