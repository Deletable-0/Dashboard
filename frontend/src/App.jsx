import React, { useContext } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { ThemeProvider } from './context/ThemeContext';
import DashboardLayout from './layouts/DashboardLayout';
import Dashboard from './pages/Dashboard';
import Faculties from './pages/Faculties';
import FacultyOverview from './pages/FacultyOverview';
import Students from './pages/Students';
import Teachers from './pages/Teachers';
import Attendance from './pages/Attendance';
import Library from './pages/Library';
import Settings from './pages/Settings';
import './index.css';

function App() {
  return (
    <ThemeProvider>
      <Router>
        <Routes>
          <Route path="/" element={<Navigate to="/dashboard" replace />} />
          <Route path="/dashboard" element={<DashboardLayout><Dashboard /></DashboardLayout>} />
          <Route path="/faculties" element={<DashboardLayout><Faculties /></DashboardLayout>} />
          <Route path="/faculties/:id" element={<DashboardLayout><FacultyOverview /></DashboardLayout>} />
          <Route path="/students" element={<DashboardLayout><Students /></DashboardLayout>} />
          <Route path="/teachers" element={<DashboardLayout><Teachers /></DashboardLayout>} />
          <Route path="/attendance" element={<DashboardLayout><Attendance /></DashboardLayout>} />
          <Route path="/library" element={<DashboardLayout><Library /></DashboardLayout>} />
          <Route path="/settings" element={<DashboardLayout><Settings /></DashboardLayout>} />
        </Routes>
      </Router>
    </ThemeProvider>
  );
}

export default App;