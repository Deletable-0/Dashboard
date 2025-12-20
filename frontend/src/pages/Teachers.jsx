import React, { useState, useEffect } from 'react';
import Card from '../components/Card';
import Table from '../components/Table';
import FilterBar from '../components/FilterBar';
import Modal from '../components/Modal';
import { FACULTIES, SUBJECTS } from '../utils/constants';
import { teachersAPI } from '../api/teachers';
import { Plus } from 'lucide-react';

const Teachers = () => {
  // Initialize state as empty array. NO DEFAULT DATA.
  const [teachers, setTeachers] = useState([]);
  const [loading, setLoading] = useState(false);
  const [filters, setFilters] = useState({
    faculty: '',
    subject: '',
  });
  const [searchQuery, setSearchQuery] = useState('');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [formData, setFormData] = useState({
    user: {
      username: '',
      first_name: '',
      last_name: '',
      email: '',
    },
    employee_id: '',
    faculty: '',
    subjects: [],
    phone: '',
  });

  // Fetch teachers from API
  const fetchTeachers = async () => {
    setLoading(true);
    try {
      const params = {
        ...filters,
        search: searchQuery,
      };
      const response = await teachersAPI.getAll(params);
      // DRF ViewSets often wrap results in a 'results' key for pagination
      setTeachers(response.data.results || response.data);
    } catch (error) {
      console.error('Error fetching teachers:', error);
      // On error, ensure state is an empty array
      setTeachers([]);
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
    if (name.includes('.')) {
      const [parent, child] = name.split('.');
      setFormData(prev => ({
        ...prev,
        [parent]: {
          ...prev[parent],
          [child]: value,
        },
      }));
    } else {
      setFormData(prev => ({
        ...prev,
        [name]: value,
      }));
    }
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
      // Reset form to initial empty state
      setFormData({
        user: { username: '', first_name: '', last_name: '', email: '' },
        employee_id: '',
        faculty: '',
        subjects: [],
        phone: '',
      });
      // Re-fetch data to update the table
      fetchTeachers();
    } catch (error) {
      console.error('Error adding teacher:', error);
    }
  };

  const columns = [
    { title: 'Employee ID', dataIndex: 'employee_id' },
    {
      title: 'Full Name',
      dataIndex: 'user',
      render: (user) => `${user.first_name} ${user.last_name}`,
    },
    { title: 'Faculty', dataIndex: 'faculty_name' },
    {
      title: 'Subjects',
      dataIndex: 'subjects',
      render: (subjects) => subjects.join(', '),
    },
    { title: 'Email', dataIndex: 'user', render: (user) => user.email },
    { title: 'Phone', dataIndex: 'phone' },
    {
      title: 'Actions',
      dataIndex: 'id',
      render: (id) => (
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
        <button className="btn btn-primary" onClick={() => setIsModalOpen(true)}>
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
        <Table columns={columns} data={teachers} loading={loading} />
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
              <span className="label-text">Username</span>
            </label>
            <input
              type="text"
              name="user.username"
              value={formData.user.username}
              onChange={handleInputChange}
              className="input input-bordered w-full"
              required
            />
          </div>
          <div className="form-control w-full mb-4">
            <label className="label">
              <span className="label-text">First Name</span>
            </label>
            <input
              type="text"
              name="user.first_name"
              value={formData.user.first_name}
              onChange={handleInputChange}
              className="input input-bordered w-full"
              required
            />
          </div>
          <div className="form-control w-full mb-4">
            <label className="label">
              <span className="label-text">Last Name</span>
            </label>
            <input
              type="text"
              name="user.last_name"
              value={formData.user.last_name}
              onChange={handleInputChange}
              className="input input-bordered w-full"
              required
            />
          </div>
          <div className="form-control w-full mb-4">
            <label className="label">
              <span className="label-text">Email</span>
            </label>
            <input
              type="email"
              name="user.email"
              value={formData.user.email}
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
              name="employee_id"
              value={formData.employee_id}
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
              <span className="label-text">Phone</span>
            </label>
            <input
              type="tel"
              name="phone"
              value={formData.phone}
              onChange={handleInputChange}
              className="input input-bordered w-full"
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