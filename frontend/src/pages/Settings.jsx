import React, { useState } from 'react';
import Card from '../components/Card';
import { useTheme } from '../context/ThemeContext';
import { ACCENT_COLORS, TABLE_DENSITY_OPTIONS } from '../utils/constants';
import { User, Palette, Layout } from 'lucide-react';

const Settings = () => {
  const { 
    theme, 
    accentColor, 
    tableDensity, 
    toggleTheme, 
    setAccentColor, 
    setTableDensity 
  } = useTheme();

  const [profileData, setProfileData] = useState({
    name: 'Admin User',
    email: 'admin@college.edu',
  });

  const handleProfileChange = (e) => {
    const { name, value } = e.target;
    setProfileData(prev => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleProfileUpdate = (e) => {
    e.preventDefault();
    // In a real app, this would save the profile data to the backend
    console.log('Profile updated:', profileData);
  };

  return (
    <div>
      <h1 className="text-2xl font-bold mb-6">Settings</h1>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Theme Settings */}
        <Card title="Theme" className="lg:col-span-1">
          <div className="form-control">
            <label className="label cursor-pointer">
              <span className="label-text">Dark Mode</span>
              <input 
                type="checkbox" 
                className="toggle toggle-primary" 
                checked={theme === 'dark'}
                onChange={toggleTheme}
              />
            </label>
          </div>
          
          <div className="form-control mt-4">
            <label className="label">
              <span className="label-text">Accent Color</span>
            </label>
            <div className="flex gap-2">
              {ACCENT_COLORS.map(color => (
                <button
                  key={color.id}
                  className={`btn btn-circle ${accentColor === color.id ? 'btn-primary' : 'btn-outline'}`}
                  style={{ 
                    backgroundColor: accentColor === color.id ? '' : color.id === 'blue' ? '#3b82f6' : color.id === 'green' ? '#10b981' : '#8b5cf6'
                  }}
                  onClick={() => setAccentColor(color.id)}
                >
                </button>
              ))}
            </div>
            <div className="flex gap-2 mt-2">
              {ACCENT_COLORS.map(color => (
                <span key={color.id} className="text-xs">
                  {color.name}
                </span>
              ))}
            </div>
          </div>
        </Card>

        {/* Layout Settings */}
        <Card title="Layout" className="lg:col-span-1">
          <div className="form-control">
            <label className="label">
              <span className="label-text">Table Density</span>
            </label>
            <select 
              className="select select-bordered w-full" 
              value={tableDensity}
              onChange={(e) => setTableDensity(e.target.value)}
            >
              {TABLE_DENSITY_OPTIONS.map(option => (
                <option key={option.id} value={option.id}>
                  {option.name}
                </option>
              ))}
            </select>
          </div>
        </Card>

        {/* Profile Settings */}
        <Card title="Profile" className="lg:col-span-1">
          <form onSubmit={handleProfileUpdate}>
            <div className="form-control w-full mb-4">
              <label className="label">
                <span className="label-text">Name</span>
              </label>
              <input 
                type="text" 
                name="name"
                value={profileData.name}
                onChange={handleProfileChange}
                className="input input-bordered w-full" 
              />
            </div>
            <div className="form-control w-full mb-4">
              <label className="label">
                <span className="label-text">Email</span>
              </label>
              <input 
                type="email" 
                name="email"
                value={profileData.email}
                onChange={handleProfileChange}
                className="input input-bordered w-full" 
              />
            </div>
            <button type="submit" className="btn btn-primary w-full">
              Update Profile
            </button>
          </form>
        </Card>
      </div>

      {/* Additional Settings Sections */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mt-6">
        <Card title="Notifications">
          <div className="form-control">
            <label className="label cursor-pointer">
              <span className="label-text">Email Notifications</span>
              <input type="checkbox" className="toggle toggle-primary" defaultChecked />
            </label>
          </div>
          <div className="form-control">
            <label className="label cursor-pointer">
              <span className="label-text">Push Notifications</span>
              <input type="checkbox" className="toggle toggle-primary" defaultChecked />
            </label>
          </div>
          <div className="form-control">
            <label className="label cursor-pointer">
              <span className="label-text">SMS Notifications</span>
              <input type="checkbox" className="toggle toggle-primary" />
            </label>
          </div>
        </Card>

        <Card title="Privacy">
          <div className="form-control">
            <label className="label cursor-pointer">
              <span className="label-text">Share Usage Data</span>
              <input type="checkbox" className="toggle toggle-primary" />
            </label>
          </div>
          <div className="form-control">
            <label className="label cursor-pointer">
              <span className="label-text">Show Profile to Others</span>
              <input type="checkbox" className="toggle toggle-primary" defaultChecked />
            </label>
          </div>
          <div className="form-control">
            <label className="label cursor-pointer">
              <span className="label-text">Two-Factor Authentication</span>
              <input type="checkbox" className="toggle toggle-primary" />
            </label>
          </div>
        </Card>
      </div>
    </div>
  );
};

export default Settings;