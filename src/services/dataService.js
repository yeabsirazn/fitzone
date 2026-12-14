import { api } from './api';

export const memberService = {
  list: (params = '') => api.get(`/members${params}`),
  get: (id) => api.get(`/members/${id}`),
  create: (body) => api.post('/members', body),
  update: (id, body) => api.patch(`/members/${id}`, body),
  archive: (id) => api.delete(`/members/${id}`),
};

export const trainerService = {
  list: (params = '') => api.get(`/trainers${params}`),
  create: (body) => api.post('/trainers', body),
  update: (id, body) => api.patch(`/trainers/${id}`, body),
  archive: (id) => api.delete(`/trainers/${id}`),
};

export const programService = {
  list: (params = '') => api.get(`/programs${params}`),
  create: (body) => api.post('/programs', body),
  update: (id, body) => api.patch(`/programs/${id}`, body),
  archive: (id) => api.delete(`/programs/${id}`),
};

export const messageService = {
  submit: (body) => api.post('/messages', body),
  list: (params = '') => api.get(`/messages${params}`),
  updateStatus: (id, status) => api.patch(`/messages/${id}`, { status }),
  remove: (id) => api.delete(`/messages/${id}`),
};

export const settingsService = {
  get: () => api.get('/settings'),
  update: (body) => api.patch('/settings', body),
};

export const dashboardService = {
  stats: () => api.get('/dashboard/stats'),
  recentMembers: () => api.get('/dashboard/recent-members'),
  recentPayments: () => api.get('/dashboard/recent-payments'),
};

export const membershipPlanService = {
  list: () => api.get('/membership-plans'),
};
