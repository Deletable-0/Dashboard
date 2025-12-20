import React, { useState, useEffect } from 'react';
import Card from '../components/Card';
import Table from '../components/Table';
import FilterBar from '../components/FilterBar';
import { attendanceAPI } from '../api/attendance';
import { FACULTIES } from '../utils/constants';
import { PieChart, Pie, Cell, ResponsiveContainer, Legend, Tooltip } from 'recharts';
import { Calendar, Search } from 'lucide-react';

const Attendance = () => {
  // Initialize state as empty arrays. NO DEFAULT DATA.
  const [attendanceData, setAttendanceData] = useState([]);
  const [studentAttendance, setStudentAttendance] = useState([]);
  const [loading, setLoading] = useState(false);
  const [filters, setFilters] = useState({
    faculty: '',
    date: new Date().toISOString().split('T')[0], // Today's date in YYYY-MM-DD format
  });
  const [searchQuery, setSearchQuery] = useState('');
  const [activeTab, setActiveTab] = useState('daywise'); // 'daywise' or 'student'
  const [attendanceStats, setAttendanceStats] = useState({ present: 0, absent: 0 });

  // Fetch day-wise attendance data
  const fetchAttendanceData = async () => {
    setLoading(true);
    try {
      const response = await attendanceAPI.getAll(filters);
      const data = response.data.results || response.data;
      setAttendanceData(data);
      
      // Calculate stats for the pie chart
      const present = data.filter(record => record.is_present).length;
      const absent = data.filter(record => !record.is_present).length;
      setAttendanceStats({ present, absent });
    } catch (error) {
      console.error('Error fetching attendance data:', error);
      // On error, ensure state is an empty array
      setAttendanceData([]);
      setAttendanceStats({ present: 0, absent: 0 });
    } finally {
      setLoading(false);
    }
  };

  // Search for a specific student's attendance
  const searchStudentAttendance = async () => {
    if (!searchQuery.trim()) {
      setStudentAttendance([]);
      return;
    }
    
    setLoading(true);
    try {
      const response = await attendanceAPI.search(searchQuery);
      setStudentAttendance(response.data.results || response.data);
    } catch (error) {
      console.error('Error searching student attendance:', error);
      // On error, ensure state is an empty array
      setStudentAttendance([]);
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
    { title: 'Student', dataIndex: 'student_name' },
    { title: 'Roll Number', dataIndex: 'roll_number' },
    {
      title: 'Present/Absent',
      dataIndex: 'is_present',
      render: (isPresent) => (
        <span className={`badge ${isPresent ? 'badge-success' : 'badge-error'}`}>
          {isPresent ? 'Present' : 'Absent'}
        </span>
      ),
    },
    { title: 'Subject', dataIndex: 'subject' },
    { title: 'Date', dataIndex: 'date' },
  ];

  const studentColumns = [
    { title: 'Subject', dataIndex: 'subject' },
    { title: 'Date', dataIndex: 'date' },
    {
      title: 'Present/Absent',
      dataIndex: 'is_present',
      render: (isPresent) => (
        <span className={`badge ${isPresent ? 'badge-success' : 'badge-error'}`}>
          {isPresent ? 'Present' : 'Absent'}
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
              {attendanceData.length > 0 ? (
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
              ) : (
                <div className="flex items-center justify-center h-64">
                  <p className="text-center opacity-70">No attendance data available</p>
                </div>
              )}
            </Card>
          </div>
        </div>
      ) : (
        <Card>
          <div className="form-control w-full max-w-xs mb-4">
            <input
              type="text"
              placeholder="Search by roll number or name"
              className="input input-bordered w-full"
              onChange={(e) => handleSearch(e.target.value)}
            />
          </div>
          <Table
            columns={studentColumns}
            data={studentAttendance}
            loading={loading}
            emptyMessage="Enter a roll number or name to search"
          />
        </Card>
      )}
    </div>
  );
};

export default Attendance;