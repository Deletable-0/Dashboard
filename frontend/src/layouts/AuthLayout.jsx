import React from 'react';
import { Link } from 'react-router-dom';
import { useTheme } from '../hooks/useTheme';
import { Sun, Moon } from 'lucide-react';

const AuthLayout = ({ children, title, subtitle }) => {
  const { theme, toggleTheme } = useTheme();

  return (
    <div className="min-h-screen bg-base-200 flex items-center justify-center p-4">
      <div className="absolute top-4 right-4">
        <button className="btn btn-ghost btn-circle" onClick={toggleTheme}>
          {theme === 'light' ? <Moon size={20} /> : <Sun size={20} />}
        </button>
      </div>
      
      <div className="w-full max-w-md">
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold mb-2">College Dashboard</h1>
          <p className="text-base-content/70">{subtitle}</p>
        </div>
        
        <div className="card bg-base-100 shadow-xl">
          <div className="card-body">
            <h2 className="card-title justify-center text-xl mb-4">{title}</h2>
            {children}
          </div>
        </div>
        
        <div className="text-center mt-6">
          <p className="text-sm text-base-content/70">
            &copy; {new Date().getFullYear()} College Performance Dashboard
          </p>
        </div>
      </div>
    </div>
  );
};

export default AuthLayout;