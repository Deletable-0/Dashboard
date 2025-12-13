import React, { useState, useEffect } from 'react';
import Card from '../components/Card';
import Table from '../components/Table';
import FilterBar from '../components/FilterBar';
import { attendanceAPI } from '../api/attendance';
import { FACULTIES } from '../utils/constants';
import { PieChart, Pie, Cell, ResponsiveContainer, Legend, Tooltip } from 'recharts';
import { Calendar, Search } from 'lucide-react';

const Attendance = () => {
  const [attendanceData, setAttendanceData] = useState([]);
  const [studentAttendance, setStudentAttendance] = useState([]);
  const [loading, setLoading] = useState(false);
  const [filters, setFilters] = useState({
    faculty: '',
    date: new Date().toISOString().split('T')[0], // Today's date in YYYY-MM-DD format
  });
  const [searchQuery, setSearchQuery] = useState('');
  const [activeTab, setActiveTab] = useState('daywise'); // 'daywise' or 'student'
  const [attendanceStats, setAttendanceStats] = useState({
    present: 0,
    absent: 0,
  });

  // Fetch attendance data
  const fetchAttendanceData = async () => {
    setLoading(true);
    try {
      const response = await attendanceAPI.getAll(filters);
      setAttendanceData(response.data);
      
      // Calculate stats
      const present = response.data.filter(record => record.status === 'Present').length;
      const absent = response.data.filter(record => record.status === 'Absent').length;
      setAttendanceStats({ present, absent });
    } catch (error) {
      console.error('Error fetching attendance data:', error);
      // For demo purposes, use dummy data
      const dummyData = [
        { id: 1, studentName: 'John Doe', rollNumber: 'BIT001', status: 'Present', subject: 'Data Structures', date: filters.date },
        { id: 2, studentName: 'Jane Smith', rollNumber: 'BHM001', status: 'Present', subject: 'Hospitality Management', date: filters.date },
        { id: 3, studentName: 'Bob Johnson', rollNumber: 'CIV001', status: 'Absent', subject: 'Structural Analysis', date: filters.date },
        { id: 4, studentName: 'Alice Williams', rollNumber: 'BBA001', status: 'Present', subject: 'Business Management', date: filters.date },
        { id: 5, studentName: 'Charlie Brown', rollNumber: 'BIT002', status: 'Absent', subject: 'Database Management', date: filters.date },
      ];
      setAttendanceData(dummyData);
      
      const present = dummyData.filter(record => record.status === 'Present').length;
      const absent = dummyData.filter(record => record.status === 'Absent').length;
      setAttendanceStats({ present, absent });
    } finally {
      setLoading(false);
    }
  };

  // Search student attendance
  const searchStudentAttendance = async () => {
    if (!searchQuery.trim()) return;
    
    setLoading(true);
    try {
      const response = await attendanceAPI.search(searchQuery);
      setStudentAttendance(response.data);
    } catch (error) {
      console.error('Error searching student attendance:', error);
      // For demo purposes, use dummy data
      setStudentAttendance([
        { id: 1, subject: 'Data Structures', date: '2023-05-01', status: 'Present' },
        { id: 2, subject: 'Database Management', date: '2023-05-02', status: 'Present' },
        { id: 3, subject: 'Web Development', date: '2023-05-03', status: 'Absent' },
        { id: 4, subject: 'Software Engineering', date: '2023-05-04', status: 'Present' },
        { id: 5, subject: 'Mobile Application Development', date: '2023-05-05', status: 'Present' },
      ]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (activeTab === 'daywise') {
      fetchAttendanceData();
    }
  }, [filters, activeTab]);

  useEffect(() => {
    if (activeTab === 'student' && searchQuery) {
      searchStudentAttendance();
    }
  }, [searchQuery, activeTab]);

  const handleFilterChange = (name, value) => {
    setFilters(prev => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSearch = (query) => {
    setSearchQuery(query);
  };

  const handleTabChange = (tab) => {
    setActiveTab(tab);
  };

  const daywiseColumns = [
    {
      title: 'Student',
      dataIndex: 'studentName',
    },
    {
      title: 'Roll Number',
      dataIndex: 'rollNumber',
    },
    {
      title: 'Present/Absent',
      dataIndex: 'status',
      render: (status) => (
        <span className={`badge ${status === 'Present' ? 'badge-success' : 'badge-error'}`}>
          {status}
        </span>
      ),
    },
    {
      title: 'Subject',
      dataIndex: 'subject',
    },
    {
      title: 'Date',
      dataIndex: 'date',
    },
  ];

  const studentColumns = [
    {
      title: 'Subject',
      dataIndex: 'subject',
    },
    {
      title: 'Date',
      dataIndex: 'date',
    },
    {
      title: 'Present/Absent',
      dataIndex: 'status',
      render: (status) => (
        <span className={`badge ${status === 'Present' ? 'badge-success' : 'badge-error'}`}>
          {status}
        </span>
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
      name: 'date',
      type: 'date',
      value: filters.date,
    },
  ];

  const pieData = [
    { name: 'Present', value: attendanceStats.present, color: '#10b981' },
    { name: 'Absent', value: attendanceStats.absent, color: '#ef4444' },
  ];

  return (
    <div>
      <h1 className="text-2xl font-bold mb-6">Attendance</h1>

      {/* Tabs */}
      <div className="tabs tabs-boxed mb-6">
        <a 
          className={`tab ${activeTab === 'daywise' ? 'tab-active' : ''}`}
          onClick={() => handleTabChange('daywise')}
        >
          <Calendar size={18} className="mr-2" />
          Day-wise Attendance
        </a>
        <a 
          className={`tab ${activeTab === 'student' ? 'tab-active' : ''}`}
          onClick={() => handleTabChange('student')}
        >
          <Search size={18} className="mr-2" />
          Search Student
        </a>
      </div>

      {activeTab === 'daywise' ? (
        <div>
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-6">
            <div className="lg:col-span-2">
              <Card>
                <FilterBar 
                  filters={filterOptions} 
                  onFilterChange={handleFilterChange}
                />
                <Table 
                  columns={daywiseColumns} 
                  data={attendanceData} 
                  loading={loading}
                />
              </Card>
            </div>
            <div>
              <Card title="Present vs Absent">
                <ResponsiveContainer width="100%" height={300}>
                  <PieChart>
                    <Pie
                      data={pieData}
                      cx="50%"
                      cy="50%"
                      labelLine={false}
                      label={({ name, percent }) => `${name}: ${(percent * 100).toFixed(0)}%`}
                      outerRadius={80}
                      fill="#8884d8"
                      dataKey="value"
                    >
                      {pieData.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.color} />
                      ))}
                    </Pie>
                    <Tooltip />
                    <Legend />
                  </PieChart>
                </ResponsiveContainer>
              </Card>
            </div>
          </div>
        </div>
      ) : (
        <div>
          <Card>
            <div className="form-control w-full max-w-xs mb-4">
              <input 
                type="text" 
                placeholder="Search by roll number or name" 
                className="input input-bordered w-full" 
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>
            <Table 
              columns={studentColumns} 
              data={studentAttendance} 
              loading={loading}
              emptyMessage="Enter a roll number or name to search"
            />
          </Card>
        </div>
      )}
    </div>
  );
};

export default Attendance;