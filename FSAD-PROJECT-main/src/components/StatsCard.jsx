import React from 'react';
import '../styles/StatsCard.css';

export const StatsCard = ({ icon: Icon, label, value, trend, color = 'blue' }) => {
  return (
    <div className={`stats-card stats-${color}`}>
      <div className="stats-icon">
        <Icon size={28} />
      </div>
      <div className="stats-content">
        <p className="stats-label">{label}</p>
        <h3 className="stats-value">{value}</h3>
        {trend && (
          <p className={`stats-trend ${trend.type}`}>
            {trend.type === 'up' ? '↑' : '↓'} {trend.value}%
          </p>
        )}
      </div>
    </div>
  );
};
