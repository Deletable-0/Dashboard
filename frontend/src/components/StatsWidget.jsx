// src/components/StatsWidget.jsx
import React from 'react';
import { TrendingUp, TrendingDown, Minus } from 'lucide-react';

const StatsWidget = ({ title, value, icon, trend, trendValue, color, className = '' }) => {
  // --- DEBUGGING: Log all props to the console ---
  console.log('StatsWidget Props:', { title, value, icon, trend, trendValue, color, className });

  const IconComponent = React.isValidElement(icon) ? icon : <div className="w-6 h-6 flex items-center justify-center text-primary">Invalid Icon</div>;

  return (
    <div className={`stat ${className}`}>
      <div className={`stat-figure ${color} text-primary-content rounded-full p-3`}>
        {IconComponent}
      </div>
      <div className="stat-title">{title}</div>
      <div className="stat-value text-primary-content">{value}</div>
      {trend && (
        <div className="stat-desc flex items-center gap-1">
          {trend === 'up' ? <TrendingUp size={16} className="text-success" /> : <TrendingDown size={16} className="text-error" />}
          <span>{trendValue}</span>
        </div>
      )}
    </div>
  );
};

export default StatsWidget;