import api from './axios';

export const attendanceAPI = {
  // Get all attendance records
  getAll: (params = {}) => api.get('/attendance', { params }),
  
  // Get attendance by ID
  getById: (id) => api.get(`/attendance/${id}`),
  
  // Create new attendance record
  create: (data) => api.post('/attendance', data),
  
  // Update attendance record
  update: (id, data) => api.put(`/attendance/${id}`, data),
  
  // Delete attendance record
  delete: (id) => api.delete(`/attendance/${id}`),
  
  // Get attendance by date
  getByDate: (date) => api.get(`/attendance/date/${date}`),
  
  // Get attendance by student
  getByStudent: (studentId) => api.get(`/attendance/student/${studentId}`),
  
  // Get attendance by faculty
  getByFaculty: (facultyId, params = {}) => api.get(`/attendance/faculty/${facultyId}`, { params }),
  
  // Get daily attendance statistics
  getDailyStats: (params = {}) => api.get('/attendance/stats/daily', { params }),
  
  // Get faculty-wise attendance statistics
  getFacultyStats: (params = {}) => api.get('/attendance/stats/faculty', { params }),
};