import { Request } from 'express';

export interface IUser {
  _id: string;
  email: string;
  password: string;
  name: string;
  role: 'user' | 'admin';
  subscription: {
    plan: 'free' | 'monthly' | 'annual' | 'yearly';
    status: 'active' | 'inactive' | 'cancelled';
    startDate?: Date;
    endDate?: Date;
    stripeCustomerId?: string;
    stripeSubscriptionId?: string;
  };
  deployedTemplates: IDeployedTemplate[];
  createdAt: Date;
  updatedAt: Date;
}

export interface ITemplate {
  _id: string;
  templateId: string;
  name: string;
  description: string;
  category: string;
  tags: string[];
  version: string;
  thumbnail: string;
  previewUrl: string;
  features: string[];
  pages: { name: string; file: string }[];
  configSchema: Record<string, any>;
  defaultConfig: Record<string, any>;
  isActive: boolean;
  createdAt: Date;
  updatedAt: Date;
}

export interface IDeployedTemplate {
  _id: string;
  userId: string;
  templateId: string;
  customConfig: Record<string, any>;
  deploymentUrl: string;
  customDomain?: string;
  githubRepo: string;
  status: 'pending' | 'deployed' | 'failed' | 'updating';
  lastDeployedAt?: Date;
  createdAt: Date;
  updatedAt: Date;
}

export interface ISubscriptionPlan {
  id: string;
  name: string;
  price: number;
  interval: 'month' | 'year';
  features: string[];
  maxTemplates: number;
  customDomain: boolean;
  stripePriceId: string;
}

export interface AuthRequest extends Request {
  user?: {
    id: string;
    email: string;
    role: string;
  };
}

export interface TemplateConfig {
  site: {
    title: string;
    description: string;
    keywords: string;
    favicon: string;
  };
  branding: {
    logo: {
      url: string;
      alt: string;
      width: number;
      height: number;
    };
    company_name: string;
    tagline: string;
  };
  colors: {
    primary: string;
    secondary: string;
    accent: string;
    background: string;
    text: string;
    heading: string;
    link: string;
    link_hover: string;
  };
  typography: {
    heading_font: string;
    body_font: string;
    base_size: string;
  };
  contact: {
    email: string;
    phone: string;
    address: {
      street: string;
      city: string;
      state: string;
      zip: string;
      country: string;
    };
  };
  social: {
    facebook: string;
    twitter: string;
    instagram: string;
    linkedin: string;
    youtube: string;
  };
  hero: {
    title: string;
    subtitle: string;
    background_image: string;
    cta_text: string;
    cta_link: string;
  };
  footer: {
    copyright: string;
    powered_by: string;
  };
  [key: string]: any;
}
