import React from 'react';
import AttendanceLineChart from './AttendanceLineChart';
import FacultyPieChart from './FacultyPieChart';
import LibraryBarChart from './LibraryBarChart';

const DashboardCharts = () => {
  // Sample data for charts
  const attendanceData = [
    { date: 'Mon', present: 120, absent: 30 },
    { date: 'Tue', present: 135, absent: 25 },
    { date: 'Wed', present: 125, absent: 35 },
    { date: 'Thu', present: 140, absent: 20 },
    { date: 'Fri', present: 130, absent: 30 },
  ];

  const facultyData = [
    { name: 'BIT', value: 350 },
    { name: 'BHM', value: 200 },
    { name: 'Civil', value: 250 },
    { name: 'BBA', value: 180 },
  ];

  const libraryData = [
    { month: 'Jan', issued: 65, returned: 45 },
    { month: 'Feb', issued: 78, returned: 52 },
    { month: 'Mar', issued: 90, returned: 70 },
    { month: 'Apr', issued: 81, returned: 65 },
    { month: 'May', issued: 56, returned: 48 },
    { month: 'Jun', issued: 75, returned: 60 },
  ];

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
      <AttendanceLineChart data={attendanceData} title="Weekly Attendance Trend" />
      <FacultyPieChart data={facultyData} title="Faculty-wise Student Distribution" />
      <div className="lg:col-span-2">
        <LibraryBarChart data={libraryData} title="Library Usage (Issued vs Returned)" />
      </div>
    </div>
  );
};

export default DashboardCharts;