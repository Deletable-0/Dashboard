import api from './axios';

export const studentsAPI = {
  // Get all students
  getAll: (params = {}) => api.get('/students/', { params }),
  
  // Get student by ID
  getById: (id) => api.get(`/students/${id}/`),
  
  // Create new student
  create: (data) => api.post('/students/', data),
  
  // Update student
  update: (id, data) => api.put(`/students/${id}/`, data),
  
  // Delete student
  delete: (id) => api.delete(`/students/${id}/`),
  
  // Get students by faculty
  getByFaculty: (facultyId) => api.get(`/students/?faculty=${facultyId}`),
  
  // Search students
  search: (query) => api.get(`/students/?search=${query}`),
};