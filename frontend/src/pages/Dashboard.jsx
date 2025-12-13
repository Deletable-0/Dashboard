// src/pages/Dashboard.jsx

import React, { useState, useEffect } from 'react';
import StatsWidget from '../components/StatsWidget';
import DashboardCharts from '../charts/DashboardCharts';
// --- FIX IS HERE ---
import { useDashboardSocket } from '../hooks/useDashboardSocket';
import { Users, UserCheck, BookOpen, Calendar } from 'lucide-react';



const Dashboard = () => {
  const [stats, setStats] = useState({
    totalStudents: 980,
    totalTeachers: 85,
    totalBooks: 2450,
    attendanceToday: 87,
  });

  const { attendanceUpdates, libraryUpdates } = useDashboardSocket();

  useEffect(() => {

    if (attendanceUpdates.length > 0) {
      console.log('Attendance updates:', attendanceUpdates);
    }
    if (libraryUpdates.length > 0) {
      console.log('Library updates:', libraryUpdates);
    }
  }, [attendanceUpdates, libraryUpdates]);

  return (
    <div>
      <h1 className="text-2xl font-bold mb-6">Dashboard</h1>
      
      {/* Stats Widgets */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        <StatsWidget 
          title="Total Students" 
          value={stats.totalStudents} 
          icon={<Users size={24} />}
          trend="up"
          trendValue="5% from last month"
          color="primary"
        />
        <StatsWidget 
          title="Total Teachers" 
          value={stats.totalTeachers} 
          icon={<UserCheck size={24} />}
          trend="up"
          trendValue="2% from last month"
          color="secondary"
        />
        <StatsWidget 
          title="Total Books" 
          value={stats.totalBooks} 
          icon={<BookOpen size={24} />}
          trend="up"
          trendValue="8% from last month"
          color="accent"
        />
        <StatsWidget 
          title="Attendance Today" 
          value={`${stats.attendanceToday}%`} 
          icon={<Calendar size={24} />}
          trend="down"
          trendValue="3% from yesterday"
          color="info"
        />
      </div>

      {/* Charts */}
      <DashboardCharts />

      {/* Real-time Updates */}
      <div className="mt-6 grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-base-100 rounded-lg shadow-lg p-4">
          <h3 className="text-lg font-semibold mb-4">Recent Attendance Updates</h3>
          <div className="space-y-2 max-h-64 overflow-y-auto">
            {attendanceUpdates.length > 0 ? (
              attendanceUpdates.map((update) => (
                <div key={update.id} className="p-2 bg-base-200 rounded">
                  <div className="flex justify-between">
                    <span className="font-medium">{update.studentId}</span>
                    <span className={`badge ${update.status === 'Present' ? 'badge-success' : 'badge-error'}`}>
                      {update.status}
                    </span>
                  </div>
                  <div className="text-xs opacity-70">
                    {update.faculty} • {new Date(update.timestamp).toLocaleTimeString()}
                  </div>
                </div>
              ))
            ) : (
              <p className="text-center opacity-70">No recent updates</p>
            )}
          </div>
        </div>

        <div className="bg-base-100 rounded-lg shadow-lg p-4">
          <h3 className="text-lg font-semibold mb-4">Recent Library Updates</h3>
          <div className="space-y-2 max-h-64 overflow-y-auto">
            {libraryUpdates.length > 0 ? (
              libraryUpdates.map((update) => (
                <div key={update.id} className="p-2 bg-base-200 rounded">
                  <div className="flex justify-between">
                    <span className="font-medium">{update.studentId}</span>
                    <span className={`badge ${update.action === 'Borrowed' ? 'badge-info' : 'badge-success'}`}>
                      {update.action}
                    </span>
                  </div>
                  <div className="text-xs opacity-70">
                    {update.bookTitle} • {new Date(update.timestamp).toLocaleTimeString()}
                  </div>
                </div>
              ))
            ) : (
              <p className="text-center opacity-70">No recent updates</p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;