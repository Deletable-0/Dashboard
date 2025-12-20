import api from './axios';

export const attendanceAPI = {
  // Get all attendance records
  getAll: (params = {}) => api.get('/attendance/', { params }),
  
  // Get attendance by ID
  getById: (id) => api.get(`/attendance/${id}/`),
  
  // Create new attendance record
  create: (data) => api.post('/attendance/', data),
  
  // Update attendance record
  update: (id, data) => api.put(`/attendance/${id}/`, data),
  
  // Delete attendance record
  delete: (id) => api.delete(`/attendance/${id}/`),
  
  // Get attendance by date
  getByDate: (date) => api.get(`/attendance/?date=${date}`),
  
  // Get attendance by student
  getByStudent: (studentId) => api.get(`/attendance/?student=${studentId}`),
  
  // Search attendance
  search: (query) => api.get(`/attendance/?search=${query}`),
};