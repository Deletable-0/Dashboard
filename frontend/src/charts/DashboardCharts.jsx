import React from 'react';
import AttendanceLineChart from './AttendanceLineChart';
import FacultyPieChart from './FacultyPieChart';
import LibraryBarChart from './LibraryBarChart';

// Helper component for an empty state
const NoDataMessage = ({ message }) => (
  <div className="bg-base-100 rounded-lg shadow-lg p-4 flex items-center justify-center h-64">
    <p className="text-lg opacity-70">{message}</p>
  </div>
);

const DashboardCharts = ({ facultyData, libraryData }) => {
  // We are no longer fetching data here. It's all passed as props.
  // We will assume attendance data comes from another API endpoint if needed.
  // For now, we'll show a placeholder or no-data message.
  const attendanceData = []; // Replace with actual API call if you have an endpoint for this

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
      {/* Attendance Chart - show no data if empty */}
      {attendanceData.length > 0 ? (
        <AttendanceLineChart data={attendanceData} title="Weekly Attendance Trend" />
      ) : (
        <NoDataMessage message="No attendance data available" />
      )}

      {/* Faculty Pie Chart - show no data if empty */}
      {facultyData.length > 0 ? (
        <FacultyPieChart data={facultyData} title="Faculty-wise Student Distribution" />
      ) : (
        <NoDataMessage message="No student data available" />
      )}
      
      {/* Library Bar Chart - show no data if empty */}
      {libraryData && (libraryData.issued > 0 || libraryData.returned > 0) ? (
        <div className="lg:col-span-2">
          {/* You would need to fetch monthly trends for this chart from the backend */}
          {/* For now, we'll show a simple bar chart of issued vs available */}
          <LibraryBarChart 
            data={[
              { name: 'Issued', value: libraryData.issued },
              { name: 'Available', value: libraryData.available },
            ]} 
            title="Library Books Status" 
          />
        </div>
      ) : (
        <div className="lg:col-span-2">
          <NoDataMessage message="No library data available" />
        </div>
      )}
    </div>
  );
};

export default DashboardCharts;