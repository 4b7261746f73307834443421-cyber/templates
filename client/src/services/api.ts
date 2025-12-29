import axios from 'axios';

const api = axios.create({
  baseURL: '/api',
  headers: {
    'Content-Type': 'application/json',
  },
});

// Add auth token to requests
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// Handle auth errors
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      localStorage.removeItem('token');
      window.location.href = '/login';
    }
    return Promise.reject(error);
  }
);

export default api;

// Auth API
export const authApi = {
  register: (data: { email: string; password: string; name: string }) =>
    api.post('/auth/register', data),
  login: (data: { email: string; password: string }) =>
    api.post('/auth/login', data),
  getMe: () => api.get('/auth/me'),
  updateProfile: (data: { name?: string; email?: string }) =>
    api.put('/auth/profile', data),
  changePassword: (data: { currentPassword: string; newPassword: string }) =>
    api.put('/auth/password', data),
};

// Templates API
export const templatesApi = {
  getAll: (params?: { category?: string; search?: string; page?: number; limit?: number }) =>
    api.get('/templates', { params }),
  getById: (id: string) => api.get(`/templates/${id}`),
  getConfig: (id: string) => api.get(`/templates/${id}/config`),
  getCategories: () => api.get('/templates/categories'),
  preview: (id: string) => api.get(`/templates/${id}/preview`),
};

// Deployments API
export const deploymentsApi = {
  getAll: () => api.get('/deployments'),
  getById: (id: string) => api.get(`/deployments/${id}`),
  create: (data: { templateId: string; projectName: string; customConfig?: any }) =>
    api.post('/deployments', data),
  update: (id: string, data: { customConfig: any }) =>
    api.put(`/deployments/${id}`, data),
  delete: (id: string) => api.delete(`/deployments/${id}`),
  setDomain: (id: string, customDomain: string) =>
    api.post(`/deployments/${id}/domain`, { customDomain }),
  preview: (data: { templateId: string; customConfig?: any }) =>
    api.post('/deployments/preview', data),
};

// Subscriptions API
export const subscriptionsApi = {
  getPlans: () => api.get('/subscriptions/plans'),
  getCurrent: () => api.get('/subscriptions/current'),
  createCheckout: (planId: string) =>
    api.post('/subscriptions/checkout', { planId }),
  cancel: () => api.post('/subscriptions/cancel'),
  reactivate: () => api.post('/subscriptions/reactivate'),
};
