// ...existing code...
import React from 'react';
import { Routes, Route } from 'react-router-dom';
import { ThemeProvider } from './context/ThemeContext';
import SimpleLayout from './layouts/SimpleLayout';

import Dashboard from './pages/Dashboard';
import Students from './pages/Students';
import Faculties from './pages/Faculties';
import Teachers from './pages/Teachers';
import Attendance from './pages/Attendance';
import Library from './pages/Library';
import Settings from './pages/Settings';

function App() {
  return (
    <ThemeProvider>
      <Routes>
        <Route element={<SimpleLayout />}>
          <Route index element={<Dashboard />} />
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/faculties" element={<Faculties />} />
          <Route path="/students" element={<Students />} />
          <Route path="/teachers" element={<Teachers />} />
          <Route path="/attendance" element={<Attendance />} />
          <Route path="/library" element={<Library />} />
          <Route path="/settings" element={<Settings />} />
        </Route>
      </Routes>
    </ThemeProvider>
  );
}

export default App;
// ...existing code...