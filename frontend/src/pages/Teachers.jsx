import React, { useState, useEffect } from 'react';
import Card from '../components/Card';
import Table from '../components/Table';
import FilterBar from '../components/FilterBar';
import Modal from '../components/Modal';
import { FACULTIES, SUBJECTS } from '../utils/constants';
import { teachersAPI } from '../api/teachers';
import { Plus } from 'lucide-react';

const Teachers = () => {
  const [teachers, setTeachers] = useState([]);
  const [loading, setLoading] = useState(false);
  const [filters, setFilters] = useState({
    faculty: '',
    subject: '',
  });
  const [searchQuery, setSearchQuery] = useState('');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [formData, setFormData] = useState({
    fullName: '',
    employeeId: '',
    faculty: '',
    subjects: [],
    email: '',
    phone: '',
  });

  // Fetch teachers
  const fetchTeachers = async () => {
    setLoading(true);
    try {
      const params = {
        ...filters,
        search: searchQuery,
      };
      const response = await teachersAPI.getAll(params);
      setTeachers(response.data);
    } catch (error) {
      console.error('Error fetching teachers:', error);
      // For demo purposes, use dummy data
      setTeachers([
        {
          id: 1,
          fullName: 'Dr. Robert Smith',
          employeeId: 'EMP001',
          faculty: 'BIT',
          subjects: ['Data Structures', 'Database Management'],
          email: 'robert@example.com',
          phone: '1234567890',
        },
        {
          id: 2,
          fullName: 'Prof. Emily Johnson',
          employeeId: 'EMP002',
          faculty: 'BHM',
          subjects: ['Hospitality Management'],
          email: 'emily@example.com',
          phone: '9876543210',
        },
        {
          id: 3,
          fullName: 'Dr. Michael Wilson',
          employeeId: 'EMP003',
          faculty: 'Civil',
          subjects: ['Structural Analysis', 'Transportation Engineering'],
          email: 'michael@example.com',
          phone: '5555555555',
        },
        {
          id: 4,
          fullName: 'Prof. Sarah Davis',
          employeeId: 'EMP004',
          faculty: 'BBA',
          subjects: ['Business Management', 'Marketing'],
          email: 'sarah@example.com',
          phone: '7777777777',
        },
      ]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchTeachers();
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

  const handleSubjectsChange = (e) => {
    const selectedOptions = Array.from(e.target.selectedOptions, option => option.value);
    setFormData(prev => ({
      ...prev,
      subjects: selectedOptions,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await teachersAPI.create(formData);
      setIsModalOpen(false);
      setFormData({
        fullName: '',
        employeeId: '',
        faculty: '',
        subjects: [],
        email: '',
        phone: '',
      });
      fetchTeachers();
    } catch (error) {
      console.error('Error adding teacher:', error);
    }
  };

  const columns = [
    {
      title: 'Employee ID',
      dataIndex: 'employeeId',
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
      title: 'Subjects',
      dataIndex: 'subjects',
      render: (subjects) => subjects.join(', '),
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
      name: 'subject',
      type: 'select',
      placeholder: 'Select Subject',
      value: filters.subject,
      options: SUBJECTS.map(subject => ({ id: subject, name: subject })),
    },
  ];

  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold">Teachers</h1>
        <button 
          className="btn btn-primary"
          onClick={() => setIsModalOpen(true)}
        >
          <Plus size={18} />
          Add Teacher
        </button>
      </div>

      <Card>
        <FilterBar 
          filters={filterOptions} 
          onFilterChange={handleFilterChange}
          onSearch={handleSearch}
          searchPlaceholder="Search by name or employee ID"
        />
        <Table 
          columns={columns} 
          data={teachers} 
          loading={loading}
        />
      </Card>

      <Modal 
        isOpen={isModalOpen} 
        onClose={() => setIsModalOpen(false)}
        title="Add New Teacher"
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
              <span className="label-text">Employee ID</span>
            </label>
            <input 
              type="text" 
              name="employeeId"
              value={formData.employeeId}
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
              <span className="label-text">Subjects Taught</span>
            </label>
            <select 
              name="subjects"
              value={formData.subjects}
              onChange={handleSubjectsChange}
              className="select select-bordered w-full" 
              multiple
              required 
            >
              {SUBJECTS.map(subject => (
                <option key={subject} value={subject}>{subject}</option>
              ))}
            </select>
            <label className="label">
              <span className="label-text-alt">Hold Ctrl/Cmd to select multiple</span>
            </label>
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
          <div className="flex justify-end gap-2">
            <button 
              type="button" 
              className="btn btn-ghost"
              onClick={() => setIsModalOpen(false)}
            >
              Cancel
            </button>
            <button type="submit" className="btn btn-primary">
              Add Teacher
            </button>
          </div>
        </form>
      </Modal>
    </div>
  );
};

export default Teachers;