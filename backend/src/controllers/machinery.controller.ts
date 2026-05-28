import { Response, NextFunction } from 'express';
import { machineryService } from '../services/machinery.service';
import { AuthRequest } from '../middleware/auth';
import { MachinerySearchQuery } from '../types';

export const machineryController = {
  async create(req: AuthRequest, res: Response, next: NextFunction) {
    try {
      const machinery = await machineryService.create(req.user!.userId, req.body);
      res.status(201).json({
        success: true,
        message: 'Machinery listing created.',
        data: machinery,
      });
    } catch (error) {
      next(error);
    }
  },

  async getById(req: AuthRequest, res: Response, next: NextFunction) {
    try {
      const machinery = await machineryService.getById(req.params.id);
      res.status(200).json({
        success: true,
        message: 'Machinery details retrieved.',
        data: machinery,
      });
    } catch (error) {
      next(error);
    }
  },

  async getMyListings(req: AuthRequest, res: Response, next: NextFunction) {
    try {
      const page = parseInt(req.query.page as string) || 1;
      const limit = parseInt(req.query.limit as string) || 20;
      const result = await machineryService.getByOwner(req.user!.userId, page, limit);
      res.status(200).json({
        success: true,
        message: 'Listings retrieved.',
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

  async search(req: AuthRequest, res: Response, next: NextFunction) {
    try {
      const query: MachinerySearchQuery = {
        search: req.query.search as string,
        category: req.query.category as MachinerySearchQuery['category'],
        city: req.query.city as string,
        min_price: req.query.min_price ? parseFloat(req.query.min_price as string) : undefined,
        max_price: req.query.max_price ? parseFloat(req.query.max_price as string) : undefined,
        page: parseInt(req.query.page as string) || 1,
        limit: parseInt(req.query.limit as string) || 12,
      };

      const result = await machineryService.search(query);
      res.status(200).json({
        success: true,
        message: 'Search results.',
        data: result.machinery,
        pagination: {
          page: query.page!,
          limit: query.limit!,
          total: result.total,
          totalPages: Math.ceil(result.total / query.limit!),
        },
      });
    } catch (error) {
      next(error);
    }
  },

  async update(req: AuthRequest, res: Response, next: NextFunction) {
    try {
      const machinery = await machineryService.update(
        req.params.id,
        req.user!.userId,
        req.body
      );
      res.status(200).json({
        success: true,
        message: 'Machinery updated.',
        data: machinery,
      });
    } catch (error) {
      next(error);
    }
  },

  async delete(req: AuthRequest, res: Response, next: NextFunction) {
    try {
      await machineryService.delete(req.params.id, req.user!.userId);
      res.status(200).json({
        success: true,
        message: 'Machinery deleted.',
      });
    } catch (error) {
      next(error);
    }
  },

  async uploadImages(req: AuthRequest, res: Response, next: NextFunction) {
    try {
      const files = req.files as Express.Multer.File[];
      if (!files || files.length === 0) {
        res.status(400).json({
          success: false,
          message: 'No images uploaded.',
        });
        return;
      }

      const images = await machineryService.uploadImages(
        req.params.id,
        req.user!.userId,
        files
      );
      res.status(201).json({
        success: true,
        message: 'Images uploaded.',
        data: images,
      });
    } catch (error) {
      next(error);
    }
  },

  async deleteImage(req: AuthRequest, res: Response, next: NextFunction) {
    try {
      await machineryService.deleteImage(req.params.imageId, req.user!.userId);
      res.status(200).json({
        success: true,
        message: 'Image deleted.',
      });
    } catch (error) {
      next(error);
    }
  },
};
