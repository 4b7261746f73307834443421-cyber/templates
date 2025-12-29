import { ISubscriptionPlan } from '../types';

export const subscriptionPlans: ISubscriptionPlan[] = [
  {
    id: 'free',
    name: 'Free',
    price: 0,
    interval: 'month',
    features: [
      '1 Template Deployment',
      'Basic Customization',
      'Oxsasa Subdomain',
      'Community Support'
    ],
    maxTemplates: 1,
    customDomain: false,
    stripePriceId: ''
  },
  {
    id: 'monthly',
    name: 'Monthly Pro',
    price: 9.99,
    interval: 'month',
    features: [
      '5 Template Deployments',
      'Full Customization',
      'Custom Domain Support',
      'Priority Support',
      'Analytics Dashboard',
      'Remove Oxsasa Branding'
    ],
    maxTemplates: 5,
    customDomain: true,
    stripePriceId: 'price_monthly_pro'
  },
  {
    id: 'annual',
    name: 'Annual Pro',
    price: 99.99,
    interval: 'year',
    features: [
      '10 Template Deployments',
      'Full Customization',
      'Custom Domain Support',
      'Priority Support',
      'Analytics Dashboard',
      'Remove Oxsasa Branding',
      '2 Months Free'
    ],
    maxTemplates: 10,
    customDomain: true,
    stripePriceId: 'price_annual_pro'
  },
  {
    id: 'yearly',
    name: 'Yearly Business',
    price: 199.99,
    interval: 'year',
    features: [
      'Unlimited Template Deployments',
      'Full Customization',
      'Custom Domain Support',
      'Dedicated Support',
      'Advanced Analytics',
      'Remove Oxsasa Branding',
      'White Label Option',
      'API Access'
    ],
    maxTemplates: -1, // Unlimited
    customDomain: true,
    stripePriceId: 'price_yearly_business'
  }
];

export const getPlanById = (planId: string): ISubscriptionPlan | undefined => {
  return subscriptionPlans.find(plan => plan.id === planId);
};

export const getMaxTemplates = (planId: string): number => {
  const plan = getPlanById(planId);
  return plan?.maxTemplates ?? 1;
};
