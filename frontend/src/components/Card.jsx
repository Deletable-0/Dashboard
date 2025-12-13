import React from 'react';

const Card = ({ children, className = '', title, actions, ...props }) => {
  return (
    <div className={`card bg-base-100 shadow-lg ${className}`} {...props}>
      {title && (
        <div className="card-header flex justify-between items-center p-4 border-b border-base-200">
          <h2 className="card-title text-lg font-semibold">{title}</h2>
          {actions && <div className="card-actions">{actions}</div>}
        </div>
      )}
      <div className="card-body p-4">{children}</div>
    </div>
  );
};

export default Card;