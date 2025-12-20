import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { LayoutDashboard, GraduationCap, Users, UserCheck, Calendar, BookOpen, Settings } from 'lucide-react';

const Sidebar = () => {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const location = useLocation();

  const menuItems = [
    { path: '/dashboard', label: 'Dashboard', icon: <LayoutDashboard size={20} /> },
    { path: '/faculties', label: 'Faculties', icon: <GraduationCap size={20} /> },
    { path: '/students', label: 'Students', icon: <Users size={20} /> },
    { path: '/teachers', label: 'Teachers', icon: <UserCheck size={20} /> },
    { path: '/attendance', label: 'Attendance', icon: <Calendar size={20} /> },
    { path: '/library', label: 'Library', icon: <BookOpen size={20} /> },
    { path: '/settings', label: 'Settings', icon: <Settings size={20} /> },
  ];

  return (
    <>
      <div className="lg:hidden fixed top-4 left-4 z-40">
        <button 
          className="btn btn-circle btn-primary"
          onClick={() => setIsSidebarOpen(!isSidebarOpen)}
        >
          {/* Menu icon can be added here if needed */}
        </button>
      </div>

      <div className={`fixed inset-y-0 left-0 z-30 w-64 transform transition-transform duration-300 ease-in-out lg:translate-x-0 ${isSidebarOpen ? '' : '-translate-x-full'}`}>
        <div className="flex flex-col h-full bg-base-200">
          <div className="flex items-center justify-between p-4 border-b border-base-300">
            <h1 className="text-xl font-bold">College Dashboard</h1>
            <button 
              className="btn btn-ghost btn-circle"
              onClick={() => setIsSidebarOpen(false)}
            >
              ✕
            </button>
          </div>
          <nav className="flex-1 p-4 space-y-2">
            {menuItems.map((item) => (
              <Link
                key={item.path}
                to={item.path}
                className={`flex items-center gap-3 px-4 py-3 rounded-lg transition-colors hover:bg-base-300 ${
                  location.pathname === item.path ? 'bg-primary text-primary-content' : ''
                }`}
                onClick={() => setIsSidebarOpen(false)}
              >
                {item.icon}
                <span>{item.label}</span>
              </Link>
            ))}
          </nav>
          <div className="p-4 border-t border-base-300">
            <div className="flex items-center gap-3">
              <div className="avatar placeholder">
                <div className="bg-neutral-focus:text-neutral-content rounded-full w-10">
                  <span className="text-xs">AD</span>
                </div>
              </div>
              <div>
                <p className="text-sm font-medium">Admin User</p>
                <p className="text-xs opacity-70">admin@college.edu</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {isSidebarOpen && (
        <div 
          className="fixed inset-0 z-20 bg-black bg-opacity-50 lg:hidden"
          onClick={() => setIsSidebarOpen(false)}
        />
      )}
    </>
  );
};

export default Sidebar;