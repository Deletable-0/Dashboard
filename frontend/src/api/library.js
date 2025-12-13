import api from './axios';

export const libraryAPI = {
  // Get all books
  getAllBooks: (params = {}) => api.get('/library/books', { params }),
  
  // Get book by ID
  getBookById: (id) => api.get(`/library/books/${id}`),
  
  // Create new book
  createBook: (data) => api.post('/library/books', data),
  
  // Update book
  updateBook: (id, data) => api.put(`/library/books/${id}`, data),
  
  // Delete book
  deleteBook: (id) => api.delete(`/library/books/${id}`),
  
  // Get all loans
  getAllLoans: (params = {}) => api.get('/library/loans', { params }),
  
  // Get loan by ID
  getLoanById: (id) => api.get(`/library/loans/${id}`),
  
  // Create new loan
  createLoan: (data) => api.post('/library/loans', data),
  
  // Update loan (return book)
  updateLoan: (id, data) => api.put(`/library/loans/${id}`, data),
  
  // Delete loan
  deleteLoan: (id) => api.delete(`/library/loans/${id}`),
  
  // Get library statistics
  getStats: () => api.get('/library/stats'),
  
  // Get library usage trends
  getUsageTrends: (params = {}) => api.get('/library/trends', { params }),
};