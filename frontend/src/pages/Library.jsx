import React, { useState, useEffect } from 'react';
import Card from '../components/Card';
import Table from '../components/Table';
import Modal from '../components/Modal';
import StatsWidget from '../components/StatsWidget';
import { libraryAPI } from '../api/library';
import { Plus, BookOpen, Archive, Clock } from 'lucide-react';

const Library = () => {
  const [books, setBooks] = useState([]);
  const [loans, setLoans] = useState([]);
  const [stats, setStats] = useState({
    totalBooks: 0,
    availableBooks: 0,
    issuedBooks: 0,
    dueSoon: 0,
  });
  const [loading, setLoading] = useState(false);
  const [isBookModalOpen, setIsBookModalOpen] = useState(false);
  const [isLoanModalOpen, setIsLoanModalOpen] = useState(false);
  const [bookFormData, setBookFormData] = useState({
    title: '',
    author: '',
    isbn: '',
    totalCopies: '',
  });
  const [loanFormData, setLoanFormData] = useState({
    studentId: '',
    bookId: '',
    dueDate: '',
  });

  // Fetch books
  const fetchBooks = async () => {
    setLoading(true);
    try {
      const response = await libraryAPI.getAllBooks();
      setBooks(response.data);
    } catch (error) {
      console.error('Error fetching books:', error);
      // For demo purposes, use dummy data
      setBooks([
        { id: 1, title: 'Data Structures and Algorithms', author: 'John Doe', totalCopies: 10, available: 7, issued: 3 },
        { id: 2, title: 'Database Management Systems', author: 'Jane Smith', totalCopies: 8, available: 5, issued: 3 },
        { id: 3, title: 'Web Development Fundamentals', author: 'Bob Johnson', totalCopies: 12, available: 10, issued: 2 },
        { id: 4, title: 'Structural Analysis', author: 'Michael Wilson', totalCopies: 6, available: 2, issued: 4 },
        { id: 5, title: 'Business Management', author: 'Sarah Davis', totalCopies: 9, available: 6, issued: 3 },
      ]);
    } finally {
      setLoading(false);
    }
  };

  // Fetch loans
  const fetchLoans = async () => {
    setLoading(true);
    try {
      const response = await libraryAPI.getAllLoans();
      setLoans(response.data);
    } catch (error) {
      console.error('Error fetching loans:', error);
      // For demo purposes, use dummy data
      setLoans([
        { id: 1, studentName: 'John Doe', bookTitle: 'Data Structures and Algorithms', issuedAt: '2023-05-01', returnedAt: null, dueDate: '2023-05-15' },
        { id: 2, studentName: 'Jane Smith', bookTitle: 'Database Management Systems', issuedAt: '2023-05-03', returnedAt: null, dueDate: '2023-05-17' },
        { id: 3, studentName: 'Bob Johnson', bookTitle: 'Web Development Fundamentals', issuedAt: '2023-04-15', returnedAt: '2023-05-01', dueDate: '2023-04-29' },
        { id: 4, studentName: 'Alice Williams', bookTitle: 'Structural Analysis', issuedAt: '2023-05-05', returnedAt: null, dueDate: '2023-05-19' },
        { id: 5, studentName: 'Charlie Brown', bookTitle: 'Business Management', issuedAt: '2023-04-20', returnedAt: '2023-05-05', dueDate: '2023-05-04' },
      ]);
    } finally {
      setLoading(false);
    }
  };

  // Fetch library stats
  const fetchStats = async () => {
    try {
      const response = await libraryAPI.getStats();
      setStats(response.data);
    } catch (error) {
      console.error('Error fetching library stats:', error);
      // For demo purposes, use dummy data
      setStats({
        totalBooks: 2450,
        availableBooks: 1800,
        issuedBooks: 650,
        dueSoon: 45,
      });
    }
  };

  useEffect(() => {
    fetchBooks();
    fetchLoans();
    fetchStats();
  }, []);

  const handleBookInputChange = (e) => {
    const { name, value } = e.target;
    setBookFormData(prev => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleLoanInputChange = (e) => {
    const { name, value } = e.target;
    setLoanFormData(prev => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleAddBook = async (e) => {
    e.preventDefault();
    try {
      await libraryAPI.createBook(bookFormData);
      setIsBookModalOpen(false);
      setBookFormData({
        title: '',
        author: '',
        isbn: '',
        totalCopies: '',
      });
      fetchBooks();
      fetchStats();
    } catch (error) {
      console.error('Error adding book:', error);
    }
  };

  const handleAddLoan = async (e) => {
    e.preventDefault();
    try {
      await libraryAPI.createLoan(loanFormData);
      setIsLoanModalOpen(false);
      setLoanFormData({
        studentId: '',
        bookId: '',
        dueDate: '',
      });
      fetchLoans();
      fetchStats();
    } catch (error) {
      console.error('Error adding loan:', error);
    }
  };

  const handleReturnBook = async (loanId) => {
    try {
      await libraryAPI.updateLoan(loanId, { returnedAt: new Date().toISOString().split('T')[0] });
      fetchLoans();
      fetchStats();
    } catch (error) {
      console.error('Error returning book:', error);
    }
  };

  const booksColumns = [
    {
      title: 'Title',
      dataIndex: 'title',
    },
    {
      title: 'Author',
      dataIndex: 'author',
    },
    {
      title: 'Total Copies',
      dataIndex: 'totalCopies',
    },
    {
      title: 'Available',
      dataIndex: 'available',
    },
    {
      title: 'Issued',
      dataIndex: 'issued',
    },
    {
      title: 'Actions',
      dataIndex: 'id',
      render: (id, record) => (
        <div className="flex gap-2">
          <button className="btn btn-xs btn-primary">Edit</button>
          <button className="btn btn-xs btn-error">Delete</button>
        </div>
      ),
    },
  ];

  const loansColumns = [
    {
      title: 'Student Name',
      dataIndex: 'studentName',
    },
    {
      title: 'Book Title',
      dataIndex: 'bookTitle',
    },
    {
      title: 'Issued At',
      dataIndex: 'issuedAt',
    },
    {
      title: 'Due Date',
      dataIndex: 'dueDate',
      render: (dueDate) => {
        const today = new Date();
        const due = new Date(dueDate);
        const diffTime = due - today;
        const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
        
        let badgeClass = 'badge-success';
        if (diffDays < 0) {
          badgeClass = 'badge-error';
        } else if (diffDays <= 3) {
          badgeClass = 'badge-warning';
        }
        
        return (
          <span className={`badge ${badgeClass}`}>
            {dueDate}
            {diffDays < 0 && ' (Overdue)'}
            {diffDays >= 0 && diffDays <= 3 && ` (${diffDays} days left)`}
          </span>
        );
      },
    },
    {
      title: 'Status',
      dataIndex: 'returnedAt',
      render: (returnedAt, record) => (
        returnedAt ? (
          <span className="badge badge-success">Returned</span>
        ) : (
          <button 
            className="btn btn-xs btn-primary"
            onClick={() => handleReturnBook(record.id)}
          >
            Return
          </button>
        )
      ),
    },
  ];

  return (
    <div>
      <h1 className="text-2xl font-bold mb-6">Library</h1>

      {/* Stats Widgets */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        <StatsWidget 
          title="Total Books" 
          value={stats.totalBooks} 
          icon={<BookOpen size={24} />}
          color="primary"
        />
        <StatsWidget 
          title="Available" 
          value={stats.availableBooks} 
          icon={<Archive size={24} />}
          color="success"
        />
        <StatsWidget 
          title="Issued" 
          value={stats.issuedBooks} 
          icon={<BookOpen size={24} />}
          color="warning"
        />
        <StatsWidget 
          title="Return Due" 
          value={stats.dueSoon} 
          icon={<Clock size={24} />}
          color="error"
        />
      </div>

      {/* Books Table */}
      <Card 
        title="Books" 
        actions={
          <button 
            className="btn btn-primary btn-sm"
            onClick={() => setIsBookModalOpen(true)}
          >
            <Plus size={16} />
            Add Book
          </button>
        }
      >
        <Table 
          columns={booksColumns} 
          data={books} 
          loading={loading}
        />
      </Card>

      {/* Book Loans Table */}
      <Card 
        title="Book Loans" 
        actions={
          <button 
            className="btn btn-primary btn-sm"
            onClick={() => setIsLoanModalOpen(true)}
          >
            <Plus size={16} />
            Add Loan
          </button>
        }
        className="mt-6"
      >
        <Table 
          columns={loansColumns} 
          data={loans} 
          loading={loading}
        />
      </Card>

      {/* Add Book Modal */}
      <Modal 
        isOpen={isBookModalOpen} 
        onClose={() => setIsBookModalOpen(false)}
        title="Add New Book"
        size="md"
      >
        <form onSubmit={handleAddBook}>
          <div className="form-control w-full mb-4">
            <label className="label">
              <span className="label-text">Title</span>
            </label>
            <input 
              type="text" 
              name="title"
              value={bookFormData.title}
              onChange={handleBookInputChange}
              className="input input-bordered w-full" 
              required 
            />
          </div>
          <div className="form-control w-full mb-4">
            <label className="label">
              <span className="label-text">Author</span>
            </label>
            <input 
              type="text" 
              name="author"
              value={bookFormData.author}
              onChange={handleBookInputChange}
              className="input input-bordered w-full" 
              required 
            />
          </div>
          <div className="form-control w-full mb-4">
            <label className="label">
              <span className="label-text">ISBN</span>
            </label>
            <input 
              type="text" 
              name="isbn"
              value={bookFormData.isbn}
              onChange={handleBookInputChange}
              className="input input-bordered w-full" 
              required 
            />
          </div>
          <div className="form-control w-full mb-4">
            <label className="label">
              <span className="label-text">Total Copies</span>
            </label>
            <input 
              type="number" 
              name="totalCopies"
              value={bookFormData.totalCopies}
              onChange={handleBookInputChange}
              className="input input-bordered w-full" 
              min="1"
              required 
            />
          </div>
          <div className="flex justify-end gap-2">
            <button 
              type="button" 
              className="btn btn-ghost"
              onClick={() => setIsBookModalOpen(false)}
            >
              Cancel
            </button>
            <button type="submit" className="btn btn-primary">
              Add Book
            </button>
          </div>
        </form>
      </Modal>

      {/* Add Loan Modal */}
      <Modal 
        isOpen={isLoanModalOpen} 
        onClose={() => setIsLoanModalOpen(false)}
        title="Add New Loan"
        size="md"
      >
        <form onSubmit={handleAddLoan}>
          <div className="form-control w-full mb-4">
            <label className="label">
              <span className="label-text">Student ID</span>
            </label>
            <input 
              type="text" 
              name="studentId"
              value={loanFormData.studentId}
              onChange={handleLoanInputChange}
              className="input input-bordered w-full" 
              placeholder="e.g., BIT001"
              required 
            />
          </div>
          <div className="form-control w-full mb-4">
            <label className="label">
              <span className="label-text">Book</span>
            </label>
            <select 
              name="bookId"
              value={loanFormData.bookId}
              onChange={handleLoanInputChange}
              className="select select-bordered w-full" 
              required 
            >
              <option value="">Select Book</option>
              {books.map(book => (
                <option key={book.id} value={book.id}>
                  {book.title} ({book.available} available)
                </option>
              ))}
            </select>
          </div>
          <div className="form-control w-full mb-4">
            <label className="label">
              <span className="label-text">Due Date</span>
            </label>
            <input 
              type="date" 
              name="dueDate"
              value={loanFormData.dueDate}
              onChange={handleLoanInputChange}
              className="input input-bordered w-full" 
              min={new Date().toISOString().split('T')[0]} // Today or future date
              required 
            />
          </div>
          <div className="flex justify-end gap-2">
            <button 
              type="button" 
              className="btn btn-ghost"
              onClick={() => setIsLoanModalOpen(false)}
            >
              Cancel
            </button>
            <button type="submit" className="btn btn-primary">
              Add Loan
            </button>
          </div>
        </form>
      </Modal>
    </div>
  );
};

export default Library;