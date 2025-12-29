import { Request, Response } from 'express';
import Stripe from 'stripe';
import { User } from '../models/User';
import { AuthRequest } from '../types';
import { subscriptionPlans, getPlanById } from '../config/subscription-plans';

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY || '', {
  apiVersion: '2023-10-16'
});

export const getPlans = async (req: Request, res: Response): Promise<void> => {
  try {
    res.status(200).json({
      success: true,
      data: subscriptionPlans
    });
  } catch (error) {
    console.error('GetPlans error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error'
    });
  }
};

export const getCurrentSubscription = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const user = await User.findById(req.user?.id);
    
    if (!user) {
      res.status(404).json({
        success: false,
        message: 'User not found'
      });
      return;
    }
    
    const plan = getPlanById(user.subscription.plan);
    
    res.status(200).json({
      success: true,
      data: {
        subscription: user.subscription,
        plan
      }
    });
  } catch (error) {
    console.error('GetCurrentSubscription error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error'
    });
  }
};

export const createCheckoutSession = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const { planId } = req.body;
    
    const plan = getPlanById(planId);
    if (!plan || plan.id === 'free') {
      res.status(400).json({
        success: false,
        message: 'Invalid plan selected'
      });
      return;
    }
    
    const user = await User.findById(req.user?.id);
    if (!user) {
      res.status(404).json({
        success: false,
        message: 'User not found'
      });
      return;
    }
    
    // Create or get Stripe customer
    let customerId = user.subscription.stripeCustomerId;
    
    if (!customerId) {
      const customer = await stripe.customers.create({
        email: user.email,
        name: user.name,
        metadata: {
          userId: user._id.toString()
        }
      });
      customerId = customer.id;
      user.subscription.stripeCustomerId = customerId;
      await user.save();
    }
    
    // Create checkout session
    const session = await stripe.checkout.sessions.create({
      customer: customerId,
      payment_method_types: ['card'],
      line_items: [
        {
          price_data: {
            currency: 'usd',
            product_data: {
              name: plan.name,
              description: plan.features.join(', ')
            },
            unit_amount: Math.round(plan.price * 100),
            recurring: {
              interval: plan.interval
            }
          },
          quantity: 1
        }
      ],
      mode: 'subscription',
      success_url: `${process.env.CLIENT_URL}/subscription/success?session_id={CHECKOUT_SESSION_ID}`,
      cancel_url: `${process.env.CLIENT_URL}/subscription/cancel`,
      metadata: {
        userId: user._id.toString(),
        planId: plan.id
      }
    });
    
    res.status(200).json({
      success: true,
      data: {
        sessionId: session.id,
        url: session.url
      }
    });
  } catch (error) {
    console.error('CreateCheckoutSession error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error'
    });
  }
};

export const handleWebhook = async (req: Request, res: Response): Promise<void> => {
  const sig = req.headers['stripe-signature'] as string;
  
  try {
    const event = stripe.webhooks.constructEvent(
      req.body,
      sig,
      process.env.STRIPE_WEBHOOK_SECRET || ''
    );
    
    switch (event.type) {
      case 'checkout.session.completed': {
        const session = event.data.object as Stripe.Checkout.Session;
        await handleCheckoutComplete(session);
        break;
      }
      
      case 'customer.subscription.updated': {
        const subscription = event.data.object as Stripe.Subscription;
        await handleSubscriptionUpdate(subscription);
        break;
      }
      
      case 'customer.subscription.deleted': {
        const subscription = event.data.object as Stripe.Subscription;
        await handleSubscriptionCancelled(subscription);
        break;
      }
      
      case 'invoice.payment_failed': {
        const invoice = event.data.object as Stripe.Invoice;
        await handlePaymentFailed(invoice);
        break;
      }
    }
    
    res.status(200).json({ received: true });
  } catch (error) {
    console.error('Webhook error:', error);
    res.status(400).json({
      success: false,
      message: 'Webhook error'
    });
  }
};

async function handleCheckoutComplete(session: Stripe.Checkout.Session): Promise<void> {
  const userId = session.metadata?.userId;
  const planId = session.metadata?.planId;
  
  if (!userId || !planId) return;
  
  const user = await User.findById(userId);
  if (!user) return;
  
  const plan = getPlanById(planId);
  if (!plan) return;
  
  user.subscription.plan = planId as any;
  user.subscription.status = 'active';
  user.subscription.startDate = new Date();
  user.subscription.stripeSubscriptionId = session.subscription as string;
  
  // Set end date based on plan interval
  const endDate = new Date();
  if (plan.interval === 'month') {
    endDate.setMonth(endDate.getMonth() + 1);
  } else {
    endDate.setFullYear(endDate.getFullYear() + 1);
  }
  user.subscription.endDate = endDate;
  
  await user.save();
}

async function handleSubscriptionUpdate(subscription: Stripe.Subscription): Promise<void> {
  const user = await User.findOne({
    'subscription.stripeSubscriptionId': subscription.id
  });
  
  if (!user) return;
  
  if (subscription.status === 'active') {
    user.subscription.status = 'active';
    user.subscription.endDate = new Date(subscription.current_period_end * 1000);
  } else if (subscription.status === 'past_due') {
    user.subscription.status = 'inactive';
  }
  
  await user.save();
}

async function handleSubscriptionCancelled(subscription: Stripe.Subscription): Promise<void> {
  const user = await User.findOne({
    'subscription.stripeSubscriptionId': subscription.id
  });
  
  if (!user) return;
  
  user.subscription.status = 'cancelled';
  user.subscription.plan = 'free';
  
  await user.save();
}

async function handlePaymentFailed(invoice: Stripe.Invoice): Promise<void> {
  const customerId = invoice.customer as string;
  
  const user = await User.findOne({
    'subscription.stripeCustomerId': customerId
  });
  
  if (!user) return;
  
  user.subscription.status = 'inactive';
  await user.save();
}

export const cancelSubscription = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const user = await User.findById(req.user?.id);
    
    if (!user) {
      res.status(404).json({
        success: false,
        message: 'User not found'
      });
      return;
    }
    
    if (!user.subscription.stripeSubscriptionId) {
      res.status(400).json({
        success: false,
        message: 'No active subscription found'
      });
      return;
    }
    
    // Cancel at period end
    await stripe.subscriptions.update(user.subscription.stripeSubscriptionId, {
      cancel_at_period_end: true
    });
    
    res.status(200).json({
      success: true,
      message: 'Subscription will be cancelled at the end of the billing period'
    });
  } catch (error) {
    console.error('CancelSubscription error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error'
    });
  }
};

export const reactivateSubscription = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const user = await User.findById(req.user?.id);
    
    if (!user) {
      res.status(404).json({
        success: false,
        message: 'User not found'
      });
      return;
    }
    
    if (!user.subscription.stripeSubscriptionId) {
      res.status(400).json({
        success: false,
        message: 'No subscription found'
      });
      return;
    }
    
    await stripe.subscriptions.update(user.subscription.stripeSubscriptionId, {
      cancel_at_period_end: false
    });
    
    user.subscription.status = 'active';
    await user.save();
    
    res.status(200).json({
      success: true,
      message: 'Subscription reactivated'
    });
  } catch (error) {
    console.error('ReactivateSubscription error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error'
    });
  }
};
