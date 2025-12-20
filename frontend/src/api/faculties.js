import api from './axios';

export const facultiesAPI = {
  getAll: () => api.get('/faculties/'),
  getById: (id) => api.get(`/faculties/${id}/`),
  create: (data) => api.post('/faculties/', data),
  update: (id, data) => api.put(`/faculties/${id}/`, data),
  delete: (id) => api.delete(`/faculties/${id}/`),
  getStats: (id) => api.get(`/faculties/${id}/stats/`), // This is the endpoint we defined in views.py
};