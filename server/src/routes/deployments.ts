import { Router } from 'express';
import { body } from 'express-validator';
import {
  getUserDeployments,
  getDeploymentById,
  createDeployment,
  updateDeployment,
  deleteDeployment,
  setCustomDomain,
  previewDeployment
} from '../controllers/deploymentController';
import { protect, checkSubscription } from '../middleware/auth';

const router = Router();

// All routes require authentication
router.use(protect);

router.get('/', getUserDeployments);
router.get('/:id', getDeploymentById);

router.post(
  '/',
  checkSubscription,
  [
    body('templateId').notEmpty().withMessage('Template ID is required'),
    body('projectName')
      .notEmpty()
      .withMessage('Project name is required')
      .matches(/^[a-z0-9-]+$/)
      .withMessage('Project name can only contain lowercase letters, numbers, and hyphens')
  ],
  createDeployment
);

router.put(
  '/:id',
  checkSubscription,
  [body('customConfig').isObject().withMessage('Custom config must be an object')],
  updateDeployment
);

router.delete('/:id', deleteDeployment);

router.post(
  '/:id/domain',
  checkSubscription,
  [
    body('customDomain')
      .notEmpty()
      .withMessage('Custom domain is required')
      .matches(/^[a-z0-9]+([\-\.]{1}[a-z0-9]+)*\.[a-z]{2,}$/)
      .withMessage('Please enter a valid domain')
  ],
  setCustomDomain
);

router.post(
  '/preview',
  [
    body('templateId').notEmpty().withMessage('Template ID is required'),
    body('customConfig').optional().isObject()
  ],
  previewDeployment
);

export default router;
