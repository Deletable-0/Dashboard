import React, { useState, useEffect } from 'react';
import StatsWidget from '../components/StatsWidget';
import DashboardCharts from '../charts/DashboardCharts';
import { useDashboardSocket } from '../hooks/useDashboardSocket';
import { Users, UserCheck, BookOpen, Calendar } from 'lucide-react';
import { dashboardAPI } from '../api/dashboard'; // Import the API service

const Dashboard = () => {
  // Initialize state with empty/null values. NO DEFAULT DATA.
  const [stats, setStats] = useState({
    total_students: 0,
    total_teachers: 0,
    total_books: 0,
    attendance_today: 0,
  });
  const [facultyDistribution, setFacultyDistribution] = useState([]);
  const [libraryStats, setLibraryStats] = useState({ total: 0, available: 0, issued: 0 });
  const [loading, setLoading] = useState(true);

  // Fetch initial data from the API
  const fetchDashboardData = async () => {
    setLoading(true);
    try {
      const response = await dashboardAPI.getStats();
      const data = response.data;
      setStats({
        totalStudents: data.total_students,
        totalTeachers: data.total_teachers,
        totalBooks: data.total_books,
        attendanceToday: data.attendance_today,
      });
      setFacultyDistribution(data.faculty_distribution || []);
      setLibraryStats(data.library_stats || { total: 0, available: 0, issued: 0 });
    } catch (error) {
      console.error("Failed to fetch dashboard data:", error);
      // Keep state as is (empty) if fetch fails
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchDashboardData();
  }, []);

  // --- WebSocket for Real-time Updates ---
  const { dashboardData } = useDashboardSocket();

  useEffect(() => {
    if (dashboardData) {
      // When a WebSocket message arrives, update the state directly
      setStats({
        totalStudents: dashboardData.total_students,
        totalTeachers: dashboardData.total_teachers,
        totalBooks: dashboardData.total_books,
        attendanceToday: dashboardData.attendance_today,
      });
      setFacultyDistribution(dashboardData.faculty_distribution || []);
      setLibraryStats(dashboardData.library_stats || { total: 0, available: 0, issued: 0 });
    }
  }, [dashboardData]);

  if (loading) {
    return (
      <div className="flex justify-center items-center h-64">
        <div className="loading loading-spinner loading-lg"></div>
      </div>
    );
  }

  return (
    <div>
      <h1 className="text-2xl font-bold mb-6">Dashboard</h1>
      
      {/* Stats Widgets */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        <StatsWidget 
          title="Total Students" 
          value={stats.totalStudents} 
          icon={<Users size={24} />}
          color="primary"
        />
        <StatsWidget 
          title="Total Teachers" 
          value={stats.totalTeachers} 
          icon={<UserCheck size={24} />}
          color="secondary"
        />
        <StatsWidget 
          title="Total Books" 
          value={stats.totalBooks} 
          icon={<BookOpen size={24} />}
          color="accent"
        />
        <StatsWidget 
          title="Attendance Today" 
          value={`${stats.attendanceToday}%`} 
          icon={<Calendar size={24} />}
          color="info"
        />
      </div>

      {/* Charts */}
      <DashboardCharts 
        facultyData={facultyDistribution} 
        libraryData={libraryStats} 
      />
    </div>
  );
};

export default Dashboard;