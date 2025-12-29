export interface User {
  id: string;
  email: string;
  name: string;
  role: 'user' | 'admin';
  subscription: {
    plan: 'free' | 'monthly' | 'annual' | 'yearly';
    status: 'active' | 'inactive' | 'cancelled';
    startDate?: string;
    endDate?: string;
  };
}

export interface Template {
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
  defaultConfig: TemplateConfig;
  isActive: boolean;
  createdAt: string;
  updatedAt: string;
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

export interface Deployment {
  _id: string;
  userId: string;
  templateId: Template;
  projectName: string;
  customConfig: TemplateConfig;
  deploymentUrl: string;
  customDomain?: string;
  githubRepo: string;
  status: 'pending' | 'deployed' | 'failed' | 'updating';
  lastDeployedAt?: string;
  deploymentLogs: string[];
  createdAt: string;
  updatedAt: string;
}

export interface SubscriptionPlan {
  id: string;
  name: string;
  price: number;
  interval: 'month' | 'year';
  features: string[];
  maxTemplates: number;
  customDomain: boolean;
  stripePriceId: string;
}

export interface ApiResponse<T> {
  success: boolean;
  data?: T;
  message?: string;
}

export interface PaginatedResponse<T> {
  success: boolean;
  data: {
    templates: T[];
    pagination: {
      page: number;
      limit: number;
      total: number;
      pages: number;
    };
  };
}
