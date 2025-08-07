import React from 'react';
import './Badge.css';

const Badge = ({ value, label, icon }) => {
  return (
    <div className="badge">
      <div className="badge-top">
        <span className="badge-value">{value}</span>
        <div className="badge-icon">
          {icon}
        </div>
      </div>
      <div className="badge-label">{label}</div>
    </div>
  );
};

export default Badge;
