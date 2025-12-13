import api from './axios';

export const teachersAPI = {
  // Get all teachers
  getAll: (params = {}) => api.get('/teachers', { params }),
  
  // Get teacher by ID
  getById: (id) => api.get(`/teachers/${id}`),
  
  // Create new teacher
  create: (data) => api.post('/teachers', data),
  
  // Update teacher
  update: (id, data) => api.put(`/teachers/${id}`, data),
  
  // Delete teacher
  delete: (id) => api.delete(`/teachers/${id}`),
  
  // Get teachers by faculty
  getByFaculty: (facultyId) => api.get(`/teachers/faculty/${facultyId}`),
  
  // Search teachers
  search: (query) => api.get(`/teachers/search?q=${query}`),
};