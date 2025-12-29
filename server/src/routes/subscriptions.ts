import { Router } from 'express';
import { body } from 'express-validator';
import {
  getPlans,
  getCurrentSubscription,
  createCheckoutSession,
  handleWebhook,
  cancelSubscription,
  reactivateSubscription
} from '../controllers/subscriptionController';
import { protect } from '../middleware/auth';

const router = Router();

// Public routes
router.get('/plans', getPlans);

// Webhook (no auth, but verified by Stripe signature)
router.post('/webhook', handleWebhook);

// Protected routes
router.get('/current', protect, getCurrentSubscription);

router.post(
  '/checkout',
  protect,
  [body('planId').notEmpty().withMessage('Plan ID is required')],
  createCheckoutSession
);

router.post('/cancel', protect, cancelSubscription);
router.post('/reactivate', protect, reactivateSubscription);

export default router;
