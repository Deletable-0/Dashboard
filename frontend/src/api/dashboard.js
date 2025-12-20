import api from './axios';

export const dashboardAPI = {
  // Get dashboard statistics
  getStats: () => api.get('/dashboard/'),
  
  // Get attendance trends
  getAttendanceTrends: (params = {}) => api.get('/dashboard/attendance-trends/', { params }),
  
  // Get library usage trends
  getLibraryTrends: (params = {}) => api.get('/dashboard/library-trends/', { params }),
};