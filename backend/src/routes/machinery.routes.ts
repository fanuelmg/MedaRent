import { Router } from 'express';
import { machineryController } from '../controllers/machinery.controller';
import { createMachineryValidator, updateMachineryValidator, searchMachineryValidator } from '../validators/machinery.validator';
import { validate } from '../validators/validate';
import { authenticate, authorize } from '../middleware/auth';
import { upload } from '../middleware/upload';
import { UserRole } from '../types';

const router = Router();

// Public routes
router.get('/search', searchMachineryValidator, validate, machineryController.search);
router.get('/:id', machineryController.getById);

// Owner routes
router.post(
  '/',
  authenticate,
  authorize(UserRole.OWNER),
  createMachineryValidator,
  validate,
  machineryController.create
);

router.get(
  '/owner/my-listings',
  authenticate,
  authorize(UserRole.OWNER),
  machineryController.getMyListings
);

router.put(
  '/:id',
  authenticate,
  authorize(UserRole.OWNER),
  updateMachineryValidator,
  validate,
  machineryController.update
);

router.delete(
  '/:id',
  authenticate,
  authorize(UserRole.OWNER),
  machineryController.delete
);

router.post(
  '/:id/images',
  authenticate,
  authorize(UserRole.OWNER),
  upload.array('images', 5),
  machineryController.uploadImages
);

router.delete(
  '/:id/images/:imageId',
  authenticate,
  authorize(UserRole.OWNER),
  machineryController.deleteImage
);

export default router;
