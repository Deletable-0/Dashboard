// src/App.js
import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { ThemeProvider } from './context/ThemeContext';
import SimpleLayout from './layouts/SimpleLayout'; // Using our simple, working layout

// Import your actual page components here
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
      <Router>
        <Routes>
          {/* Use the real layout and your actual page components */}
          <Route path="/" element={<SimpleLayout />}>
            <Routes>
              <Route path="/" element={<Dashboard />} />
              <Route path="/faculties" element={<div>Faculties Page (Coming Soon)</div>} />
              <Route path="/students" element={<Students />} />
              {/* ... add other routes for your pages */}
            </Routes>
          </Route>
        </Routes>
      </Router>
    </ThemeProvider>
  );
}

export default App;