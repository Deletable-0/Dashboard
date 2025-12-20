import api from './axios';

export const libraryAPI = {
  // Get all books
  getAllBooks: (params = {}) => api.get('/books/', { params }),
  
  // Get book by ID
  getBookById: (id) => api.get(`/books/${id}/`),
  
  // Create new book
  createBook: (data) => api.post('/books/', data),
  
  // Update book
  updateBook: (id, data) => api.put(`/books/${id}/`, data),
  
  // Delete book
  deleteBook: (id) => api.delete(`/books/${id}/`),
  
  // Get all loans
  getAllLoans: (params = {}) => api.get('/bookloans/', { params }),
  
  // Get loan by ID
  getLoanById: (id) => api.get(`/bookloans/${id}/`),
  
  // Create new loan
  createLoan: (data) => api.post('/bookloans/', data),
  
  // Update loan (for returning a book)
  updateLoan: (id, data) => api.put(`/bookloans/${id}/`, data),
  
  // Delete loan
  deleteLoan: (id) => api.delete(`/bookloans/${id}/`),
};