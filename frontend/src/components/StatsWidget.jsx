import React from 'react';
import { ArrowUp, ArrowDown, Minus } from 'lucide-react';

const StatsWidget = ({ 
  title, 
  value, 
  icon, 
  trend, 
  trendValue, 
  color = 'primary',
  className = '' 
}) => {
  const getTrendIcon = () => {
    if (trend === 'up') return <ArrowUp className="w-4 h-4" />;
    if (trend === 'down') return <ArrowDown className="w-4 h-4" />;
    return <Minus className="w-4 h-4" />;
  };

  const getTrendColor = () => {
    if (trend === 'up') return 'text-success';
    if (trend === 'down') return 'text-error';
    return 'text-neutral';
  };

  const getColorClass = () => {
    switch (color) {
      case 'primary':
        return 'bg-primary text-primary-content';
      case 'secondary':
        return 'bg-secondary text-secondary-content';
      case 'accent':
        return 'bg-accent text-accent-content';
      case 'info':
        return 'bg-info text-info-content';
      case 'success':
        return 'bg-success text-success-content';
      case 'warning':
        return 'bg-warning text-warning-content';
      case 'error':
        return 'bg-error text-error-content';
      default:
        return 'bg-primary text-primary-content';
    }
  };

  return (
    <div className={`stat ${className}`}>
      <div className={`stat-figure ${getColorClass()} rounded-full p-3`}>
        {icon}
      </div>
      <div className="stat-title">{title}</div>
      <div className="stat-value">{value}</div>
      {trend && (
        <div className={`stat-desc flex items-center gap-1 ${getTrendColor()}`}>
          {getTrendIcon()}
          {trendValue}
        </div>
      )}
    </div>
  );
};

export default StatsWidget;