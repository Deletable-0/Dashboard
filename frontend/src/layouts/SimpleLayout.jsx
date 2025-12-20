// src/layouts/SimpleLayout.jsx
import React from 'react';
import { Outlet } from 'react-router-dom';

const SimpleLayout = () => {
  return (
    <div className="min-h-screen bg-base-200 p-4">
      <Outlet />
    </div>
  );
};

export default SimpleLayout;