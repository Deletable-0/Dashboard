import api from './axios';

export const facultiesAPI = {
  // Get all faculties
  getAll: () => api.get('/faculties'),
  
  // Get faculty by ID
  getById: (id) => api.get(`/faculties/${id}`),
  
  // Create new faculty
  create: (data) => api.post('/faculties', data),
  
  // Update faculty
  update: (id, data) => api.put(`/faculties/${id}`, data),
  
  // Delete faculty
  delete: (id) => api.delete(`/faculties/${id}`),
  
  // Get faculty statistics
  getStats: (id) => api.get(`/faculties/${id}/stats`),
  
  // Get faculty attendance
  getAttendance: (id, params = {}) => api.get(`/faculties/${id}/attendance`, { params }),
  
  // Get faculty library usage
  getLibraryUsage: (id) => api.get(`/faculties/${id}/library`),
};