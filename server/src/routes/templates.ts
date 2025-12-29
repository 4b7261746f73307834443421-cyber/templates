import { Router } from 'express';
import {
  getAllTemplates,
  getTemplateById,
  getTemplateConfig,
  getCategories,
  previewTemplate,
  createTemplate,
  updateTemplate,
  deleteTemplate,
  syncTemplates
} from '../controllers/templateController';
import { protect, authorize } from '../middleware/auth';

const router = Router();

// Public routes
router.get('/', getAllTemplates);
router.get('/categories', getCategories);
router.get('/:id', getTemplateById);
router.get('/:id/config', getTemplateConfig);
router.get('/:id/preview', previewTemplate);

// Admin routes
router.post('/', protect, authorize('admin'), createTemplate);
router.put('/:id', protect, authorize('admin'), updateTemplate);
router.delete('/:id', protect, authorize('admin'), deleteTemplate);
router.post('/sync', protect, authorize('admin'), syncTemplates);

export default router;
