import React from 'react';
import { useTheme } from '../context/ThemeContext';
import Sidebar from '../components/Sidebar';
import { Sun, Moon, Bell } from 'lucide-react';

const DashboardLayout = ({ children }) => {
  const { theme, toggleTheme } = useTheme();

  return (
    <div className="min-h-screen bg-base-200">
      <Sidebar />
      <div className="lg:ml-64">
        {/* Topbar */}
        <div className="navbar bg-base-100 shadow-md">
          <div className="flex-1">
            <a className="btn btn-ghost normal-case text-xl">College Performance Dashboard</a>
          </div>
          <div className="flex-none gap-2">
            <div className="dropdown dropdown-end">
              <label tabIndex={0} className="btn btn-ghost btn-circle">
                <div className="indicator">
                  <Bell size={20} />
                  <span className="badge badge-xs badge-primary indicator-item">3</span>
                </div>
              </label>
              <div tabIndex={0} className="mt-3 card card-compact dropdown-content w-80 bg-base-100 shadow">
                <div className="card-body">
                  <h3 className="card-title">Notifications</h3>
                  <div className="divider"></div>
                  <div className="space-y-2">
                    <div className="alert alert-info">
                      <div>
                        <h4 className="font-medium">New attendance update</h4>
                        <div className="text-xs">BIT faculty attendance updated</div>
                      </div>
                    </div>
                    <div className="alert alert-success">
                      <div>
                        <h4 className="font-medium">Book returned</h4>
                        <div className="text-xs">John Doe returned "Data Structures"</div>
                      </div>
                    </div>
                    <div className="alert alert-warning">
                      <div>
                        <h4 className="font-medium">Book due soon</h4>
                        <div className="text-xs">Jane Smith has a book due tomorrow</div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <button className="btn btn-ghost btn-circle" onClick={toggleTheme}>
              {theme === 'light' ? <Moon size={20} /> : <Sun size={20} />}
            </button>
          </div>
        </div>

        {/* Main Content */}
        <main className="p-4 md:p-6">
          {children}
        </main>
      </div>
    </div>
  );
};

export default DashboardLayout;