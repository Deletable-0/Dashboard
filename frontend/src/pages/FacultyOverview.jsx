import React, { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import Card from '../components/Card';
import Table from '../components/Table';
import AttendanceLineChart from '../charts/AttendanceLineChart';
import LibraryBarChart from '../charts/LibraryBarChart';
import { facultiesAPI } from '../api/faculties';
import { Trophy, TrendingUp, TrendingDown } from 'lucide-react';

const FacultyOverview = () => {
  const { id } = useParams();
  const [faculty, setFaculty] = useState(null);
  const [loading, setLoading] = useState(false);
  const [attendanceData, setAttendanceData] = useState([]);
  const [libraryData, setLibraryData] = useState([]);
  const [toppers, setToppers] = useState([]);

  // Fetch faculty data
  const fetchFacultyData = async () => {
    setLoading(true);
    try {
      const response = await facultiesAPI.getById(id);
      setFaculty(response.data);
    } catch (error) {
      console.error('Error fetching faculty data:', error);
      // For demo purposes, use dummy data
      const facultyData = {
        id: id,
        name: id === 'bit' ? 'BIT (Bachelor in Information Technology)' : 
              id === 'bhm' ? 'BHM (Bachelor in Hotel Management)' :
              id === 'civil' ? 'Civil Engineering' :
              id === 'bba' ? 'BBA (Bachelor of Business Administration)' : 'Unknown Faculty',
        totalStudents: 350,
        totalTeachers: 25,
        studentTrend: 'up',
        teacherTrend: 'stable',
      };
      setFaculty(facultyData);
    } finally {
      setLoading(false);
    }
  };

  // Fetch attendance data
  const fetchAttendanceData = async () => {
    try {
      const response = await facultiesAPI.getAttendance(id);
      setAttendanceData(response.data);
    } catch (error) {
      console.error('Error fetching attendance data:', error);
      // For demo purposes, use dummy data
      setAttendanceData([
        { date: 'Mon', present: 120, absent: 30 },
        { date: 'Tue', present: 135, absent: 25 },
        { date: 'Wed', present: 125, absent: 35 },
        { date: 'Thu', present: 140, absent: 20 },
        { date: 'Fri', present: 130, absent: 30 },
      ]);
    }
  };

  // Fetch library data
  const fetchLibraryData = async () => {
    try {
      const response = await facultiesAPI.getLibraryUsage(id);
      setLibraryData(response.data);
    } catch (error) {
      console.error('Error fetching library data:', error);
      // For demo purposes, use dummy data
      setLibraryData([
        { month: 'Jan', issued: 65, returned: 45 },
        { month: 'Feb', issued: 78, returned: 52 },
        { month: 'Mar', issued: 90, returned: 70 },
        { month: 'Apr', issued: 81, returned: 65 },
        { month: 'May', issued: 56, returned: 48 },
        { month: 'Jun', issued: 75, returned: 60 },
      ]);
    }
  };

  // Fetch toppers
  const fetchToppers = async () => {
    try {
      const response = await facultiesAPI.getStats(id);
      setToppers(response.data.toppers || []);
    } catch (error) {
      console.error('Error fetching toppers:', error);
      // For demo purposes, use dummy data
      setToppers([
        { rank: 1, name: 'Alice Johnson', rollNumber: 'BIT001', gpa: 3.9 },
        { rank: 2, name: 'Bob Smith', rollNumber: 'BIT002', gpa: 3.8 },
        { rank: 3, name: 'Charlie Brown', rollNumber: 'BIT003', gpa: 3.7 },
        { rank: 4, name: 'Diana Prince', rollNumber: 'BIT004', gpa: 3.6 },
        { rank: 5, name: 'Eve Adams', rollNumber: 'BIT005', gpa: 3.5 },
      ]);
    }
  };

  useEffect(() => {
    fetchFacultyData();
    fetchAttendanceData();
    fetchLibraryData();
    fetchToppers();
  }, [id]);

  const toppersColumns = [
    {
      title: 'Rank',
      dataIndex: 'rank',
      render: (rank) => (
        <div className="flex items-center gap-2">
          {rank <= 3 && <Trophy size={16} className={rank === 1 ? 'text-warning' : rank === 2 ? 'text-gray-400' : 'text-orange-600'} />}
          {rank}
        </div>
      ),
    },
    {
      title: 'Name',
      dataIndex: 'name',
    },
    {
      title: 'Roll Number',
      dataIndex: 'rollNumber',
    },
    {
      title: 'GPA',
      dataIndex: 'gpa',
    },
  ];

  if (loading) {
    return (
      <div className="flex justify-center items-center h-64">
        <div className="loading loading-spinner loading-lg"></div>
      </div>
    );
  }

  if (!faculty) {
    return (
      <div className="alert alert-error">
        <div>
          <h3 className="font-bold">Faculty not found</h3>
          <div className="text-xs">The faculty you're looking for doesn't exist.</div>
        </div>
      </div>
    );
  }

  return (
    <div>
      <h1 className="text-2xl font-bold mb-6">{faculty.name}</h1>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        <Card className="stat">
          <div className="stat-figure text-primary">
            <div className="avatar placeholder">
              <div className="bg-primary text-primary-content rounded-full w-12">
                <span className="text-xl">S</span>
              </div>
            </div>
          </div>
          <div className="stat-title">Total Students</div>
          <div className="stat-value text-primary">{faculty.totalStudents}</div>
          <div className="stat-desc flex items-center gap-1">
            {faculty.studentTrend === 'up' ? (
              <>
                <TrendingUp size={16} className="text-success" />
                <span className="text-success">12% more than last year</span>
              </>
            ) : faculty.studentTrend === 'down' ? (
              <>
                <TrendingDown size={16} className="text-error" />
                <span className="text-error">5% less than last year</span>
              </>
            ) : (
              <>
                <span className="text-neutral">Same as last year</span>
              </>
            )}
          </div>
        </Card>

        <Card className="stat">
          <div className="stat-figure text-secondary">
            <div className="avatar placeholder">
              <div className="bg-secondary text-secondary-content rounded-full w-12">
                <span className="text-xl">T</span>
              </div>
            </div>
          </div>
          <div className="stat-title">Total Teachers</div>
          <div className="stat-value text-secondary">{faculty.totalTeachers}</div>
          <div className="stat-desc flex items-center gap-1">
            {faculty.teacherTrend === 'up' ? (
              <>
                <TrendingUp size={16} className="text-success" />
                <span className="text-success">2 new teachers this year</span>
              </>
            ) : faculty.teacherTrend === 'down' ? (
              <>
                <TrendingDown size={16} className="text-error" />
                <span className="text-error">1 teacher left this year</span>
              </>
            ) : (
              <>
                <span className="text-neutral">No change this year</span>
              </>
            )}
          </div>
        </Card>

        <Card className="stat">
          <div className="stat-figure text-accent">
            <div className="avatar placeholder">
              <div className="bg-accent text-accent-content rounded-full w-12">
                <span className="text-xl">A</span>
              </div>
            </div>
          </div>
          <div className="stat-title">Avg Attendance</div>
          <div className="stat-value text-accent">87%</div>
          <div className="stat-desc flex items-center gap-1">
            <TrendingUp size={16} className="text-success" />
            <span className="text-success">3% increase from last month</span>
          </div>
        </Card>

        <Card className="stat">
          <div className="stat-figure text-info">
            <div className="avatar placeholder">
              <div className="bg-info text-info-content rounded-full w-12">
                <span className="text-xl">L</span>
              </div>
            </div>
          </div>
          <div className="stat-title">Library Usage</div>
          <div className="stat-value text-info">72%</div>
          <div className="stat-desc flex items-center gap-1">
            <TrendingDown size={16} className="text-error" />
            <span className="text-error">5% decrease from last month</span>
          </div>
        </Card>
      </div>

      {/* Charts and Tables */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
        <AttendanceLineChart data={attendanceData} title="Recent Attendance Trend" />
        <LibraryBarChart data={libraryData} title="Library Usage (Issued vs Returned)" />
      </div>

      {/* Toppers Table */}
      <Card title="Top Performers">
        <Table 
          columns={toppersColumns} 
          data={toppers} 
          emptyMessage="No toppers data available"
        />
      </Card>
    </div>
  );
};

export default FacultyOverview;