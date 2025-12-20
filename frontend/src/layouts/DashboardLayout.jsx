import React from 'react';
import { Outlet } from 'react-router-dom';
import { useTheme } from '../hooks/useTheme'; // Correct import path
import Sidebar from '../components/Sidebar'; // Correct import path
import { Sun, Moon } from 'lucide-react';

const DashboardLayout = () => {
  const { theme, toggleTheme } = useTheme();

  return (
    <div className="min-h-screen bg-base-200">
      <Sidebar />
      <div className="lg:ml-64">
        {/* Topbar */}
        <div className="navbar bg-base-100 shadow-md">
          <div className="flex-1">
            <a className="btn btn-ghost normal-case text-xl" href="/">
              College Dashboard
            </a>
          </div>
          <div className="flex-none gap-2">
            <div className="dropdown dropdown-end">
              <label tabIndex={0} className="btn btn-ghost btn-circle avatar">
                <div className="indicator"></div>
              </label>
              <ul tabIndex={0} className="dropdown-content menu p-2 shadow bg-base-100 rounded-box w-52">
                <li><a href="/dashboard">Dashboard</a></li>
                <li><a href="/faculties">Faculties</a></li>
                <li><a href="/students">Students</a></li>
                <li><a href="/teachers">Teachers</a></li>
                <li><a href="/attendance">Attendance</a></li>
                <li><a href="/library">Library</a></li>
                <li><a href="/settings">Settings</a></li>
              </ul>
            </div>
          </div>
          <div className="flex-none gap-2">
            <div className="dropdown dropdown-end">
              <label tabIndex={0} className="btn btn-ghost btn-circle">
                <div className="indicator"></div>
              </label>
              <ul tabIndex={0} className="dropdown-content menu p-2 shadow bg-base-100 rounded-box w-52">
                <li><a href="/dashboard">Dashboard</a></li>
                <li><a href="/faculties">Faculties</a></li>
                <li><a href="/students">Students</a></li>
                <li><a href="/teachers">Teachers</a></li>
                <li><a href="/attendance">Attendance</a></li>
                <li><a href="/library">Library</a></li>
                <li><a href="/settings">Settings</a></li>
              </ul>
            </div>
          </div>
          <button className="btn btn-ghost btn-circle" onClick={toggleTheme}>
            {theme === 'light' ? <Moon size={20} /> : <Sun size={20} />}
          </button>
        </div>
      </div>

      {/* Main Content */}
      <main className="p-4 md:p-6">
        <Outlet />
      </main>
    </div>
  );
};

export default DashboardLayout;