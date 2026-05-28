import { machineryModel } from '../models/machinery.model';
import { MachinerySearchQuery } from '../types';
import { AppError } from '../middleware/errorHandler';

export const machineryService = {
  async create(ownerId: string, data: {
    title: string;
    category: string;
    city: string;
    daily_rental_price: number;
    description: string;
  }) {
    const machinery = await machineryModel.create({
      owner_id: ownerId,
      ...data,
    });
    return machinery;
  },

  async getById(id: string) {
    const machinery = await machineryModel.findByIdWithOwner(id);
    if (!machinery) {
      throw new AppError('Machinery not found.', 404);
    }

    const images = await machineryModel.getImages(id);
    return { ...machinery, images };
  },

  async getByOwner(ownerId: string, page: number = 1, limit: number = 20) {
    return machineryModel.findByOwner(ownerId, page, limit);
  },

  async search(query: MachinerySearchQuery) {
    return machineryModel.search(query);
  },

  async update(id: string, ownerId: string, data: Record<string, unknown>) {
    const machinery = await machineryModel.findById(id);
    if (!machinery) {
      throw new AppError('Machinery not found.', 404);
    }

    if (machinery.owner_id !== ownerId) {
      throw new AppError('You can only update your own listings.', 403);
    }

    return machineryModel.update(id, data);
  },

  async delete(id: string, ownerId: string) {
    const machinery = await machineryModel.findById(id);
    if (!machinery) {
      throw new AppError('Machinery not found.', 404);
    }

    if (machinery.owner_id !== ownerId) {
      throw new AppError('You can only delete your own listings.', 403);
    }

    return machineryModel.delete(id);
  },

  async uploadImages(id: string, ownerId: string, files: Express.Multer.File[]) {
    const machinery = await machineryModel.findById(id);
    if (!machinery) {
      throw new AppError('Machinery not found.', 404);
    }

    if (machinery.owner_id !== ownerId) {
      throw new AppError('You can only upload images to your own listings.', 403);
    }

    const existingImages = await machineryModel.getImages(id);
    const images = [];

    for (let i = 0; i < files.length; i++) {
      const isPrimary = existingImages.length === 0 && i === 0;
      const image = await machineryModel.addImage(
        id,
        `/uploads/${files[i].filename}`,
        isPrimary
      );
      images.push(image);
    }

    return images;
  },

  async deleteImage(imageId: string, ownerId: string) {
    const image = await machineryModel.getImages(imageId);
    if (!image) {
      throw new AppError('Image not found.', 404);
    }

    return machineryModel.deleteImage(imageId);
  },
};
