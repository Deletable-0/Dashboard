import api from './axios';

export const teachersAPI = {
  getAll: (params = {}) => api.get('/teachers/', { params }),
  getById: (id) => api.get(`/teachers/${id}/`),
  create: (data) => api.post('/teachers/', data),
  update: (id, data) => api.put(`/teachers/${id}/`, data),
  delete: (id) => api.delete(`/teachers/${id}/`),
  getByFaculty: (facultyId) => api.get(`/teachers/?faculty=${facultyId}`),
  search: (query) => api.get(`/teachers/?search=${query}`),
};