import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import Card from '../components/Card';
import Table from '../components/Table';
import FilterBar from '../components/FilterBar';
import Modal from '../components/Modal';
import { FACULTIES, SEMESTERS } from '../utils/constants';
import { studentsAPI } from '../api/students';
import { Plus } from 'lucide-react';

const Students = () => {
  const [students, setStudents] = useState([]);
  const [loading, setLoading] = useState(false);
  const [filters, setFilters] = useState({
    faculty: '',
    semester: '',
  });
  const [searchQuery, setSearchQuery] = useState('');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [formData, setFormData] = useState({
    fullName: '',
    rollNumber: '',
    faculty: '',
    semester: '',
    email: '',
    phone: '',
    address: '',
  });

  // Fetch students
  const fetchStudents = async () => {
    setLoading(true);
    try {
      const params = {
        ...filters,
        search: searchQuery,
      };
      const response = await studentsAPI.getAll(params);
      setStudents(response.data);
    } catch (error) {
      console.error('Error fetching students:', error);
      // For demo purposes, use dummy data
      setStudents([
        {
          id: 1,
          fullName: 'John Doe',
          rollNumber: 'BIT001',
          faculty: 'BIT',
          semester: 3,
          email: 'john@example.com',
          phone: '1234567890',
          address: '123 Main St',
        },
        {
          id: 2,
          fullName: 'Jane Smith',
          rollNumber: 'BHM001',
          faculty: 'BHM',
          semester: 2,
          email: 'jane@example.com',
          phone: '9876543210',
          address: '456 Oak Ave',
        },
        {
          id: 3,
          fullName: 'Bob Johnson',
          rollNumber: 'CIV001',
          faculty: 'Civil',
          semester: 5,
          email: 'bob@example.com',
          phone: '5555555555',
          address: '789 Pine Rd',
        },
        {
          id: 4,
          fullName: 'Alice Williams',
          rollNumber: 'BBA001',
          faculty: 'BBA',
          semester: 4,
          email: 'alice@example.com',
          phone: '7777777777',
          address: '321 Elm St',
        },
      ]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchStudents();
  }, [filters, searchQuery]);

  const handleFilterChange = (name, value) => {
    setFilters(prev => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSearch = (query) => {
    setSearchQuery(query);
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await studentsAPI.create(formData);
      setIsModalOpen(false);
      setFormData({
        fullName: '',
        rollNumber: '',
        faculty: '',
        semester: '',
        email: '',
        phone: '',
        address: '',
      });
      fetchStudents();
    } catch (error) {
      console.error('Error adding student:', error);
    }
  };

  const columns = [
    {
      title: 'Roll Number',
      dataIndex: 'rollNumber',
    },
    {
      title: 'Full Name',
      dataIndex: 'fullName',
    },
    {
      title: 'Faculty',
      dataIndex: 'faculty',
    },
    {
      title: 'Semester',
      dataIndex: 'semester',
    },
    {
      title: 'Email',
      dataIndex: 'email',
    },
    {
      title: 'Phone',
      dataIndex: 'phone',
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

  const filterOptions = [
    {
      name: 'faculty',
      type: 'select',
      placeholder: 'Select Faculty',
      value: filters.faculty,
      options: FACULTIES,
    },
    {
      name: 'semester',
      type: 'select',
      placeholder: 'Select Semester',
      value: filters.semester,
      options: SEMESTERS,
    },
  ];

  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold">Students</h1>
        <button 
          className="btn btn-primary"
          onClick={() => setIsModalOpen(true)}
        >
          <Plus size={18} />
          Add Student
        </button>
      </div>

      <Card>
        <FilterBar 
          filters={filterOptions} 
          onFilterChange={handleFilterChange}
          onSearch={handleSearch}
          searchPlaceholder="Search by name or roll number"
        />
        <Table 
          columns={columns} 
          data={students} 
          loading={loading}
        />
      </Card>

      <Modal 
        isOpen={isModalOpen} 
        onClose={() => setIsModalOpen(false)}
        title="Add New Student"
        size="md"
      >
        <form onSubmit={handleSubmit}>
          <div className="form-control w-full mb-4">
            <label className="label">
              <span className="label-text">Full Name</span>
            </label>
            <input 
              type="text" 
              name="fullName"
              value={formData.fullName}
              onChange={handleInputChange}
              className="input input-bordered w-full" 
              required 
            />
          </div>
          <div className="form-control w-full mb-4">
            <label className="label">
              <span className="label-text">Roll Number</span>
            </label>
            <input 
              type="text" 
              name="rollNumber"
              value={formData.rollNumber}
              onChange={handleInputChange}
              className="input input-bordered w-full" 
              required 
            />
          </div>
          <div className="form-control w-full mb-4">
            <label className="label">
              <span className="label-text">Faculty</span>
            </label>
            <select 
              name="faculty"
              value={formData.faculty}
              onChange={handleInputChange}
              className="select select-bordered w-full" 
              required 
            >
              <option value="">Select Faculty</option>
              {FACULTIES.map(faculty => (
                <option key={faculty.id} value={faculty.id}>{faculty.name}</option>
              ))}
            </select>
          </div>
          <div className="form-control w-full mb-4">
            <label className="label">
              <span className="label-text">Semester</span>
            </label>
            <select 
              name="semester"
              value={formData.semester}
              onChange={handleInputChange}
              className="select select-bordered w-full" 
              required 
            >
              <option value="">Select Semester</option>
              {SEMESTERS.map(semester => (
                <option key={semester.id} value={semester.id}>{semester.name}</option>
              ))}
            </select>
          </div>
          <div className="form-control w-full mb-4">
            <label className="label">
              <span className="label-text">Email</span>
            </label>
            <input 
              type="email" 
              name="email"
              value={formData.email}
              onChange={handleInputChange}
              className="input input-bordered w-full" 
              required 
            />
          </div>
          <div className="form-control w-full mb-4">
            <label className="label">
              <span className="label-text">Phone</span>
            </label>
            <input 
              type="tel" 
              name="phone"
              value={formData.phone}
              onChange={handleInputChange}
              className="input input-bordered w-full" 
              required 
            />
          </div>
          <div className="form-control w-full mb-4">
            <label className="label">
              <span className="label-text">Address</span>
            </label>
            <textarea 
              name="address"
              value={formData.address}
              onChange={handleInputChange}
              className="textarea textarea-bordered w-full" 
              rows="3"
              required 
            />
          </div>
          <div className="flex justify-end gap-2">
            <button 
              type="button" 
              className="btn btn-ghost"
              onClick={() => setIsModalOpen(false)}
            >
              Cancel
            </button>
            <button type="submit" className="btn btn-primary">
              Add Student
            </button>
          </div>
        </form>
      </Modal>
    </div>
  );
};

export default Students;