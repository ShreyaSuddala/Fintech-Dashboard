import React from 'react';

const StatCard = ({ 
  title, 
  value, 
  icon, 
  color = 'blue', 
  trend = null, 
  trendValue = null 
}) => {
  const colorClasses = {
    blue: 'stat-card-blue',
    green: 'stat-card-green',
    red: 'stat-card-red',
    yellow: 'stat-card-yellow',
    purple: 'stat-card-purple'
  };

  return (
    <div className={`stat-card ${colorClasses[color]}`}>
      <div className="stat-card-header">
        <div className="stat-card-icon">{icon}</div>
        {trend && (
          <div className={`stat-card-trend trend-${trend}`}>
            {trend === 'up' ? '↑' : '↓'} {trendValue}
          </div>
        )}
      </div>
      <div className="stat-card-content">
        <h3 className="stat-card-title">{title}</h3>
        <p className="stat-card-value">{value}</p>
      </div>
    </div>
  );
};

export default StatCard;
