import React from 'react';
import '../styles/ProgressBar.css';

export const ProgressBar = ({ progress = 0, showLabel = true, size = 'medium' }) => {
  return (
    <div className={`progress-container ${size}`}>
      <div className="progress-bar-wrapper">
        <div className="progress-bar" style={{ width: `${Math.min(progress, 100)}%` }}></div>
      </div>
      {showLabel && <span className="progress-label">{Math.round(progress)}%</span>}
    </div>
  );
};

export const CircularProgress = ({ progress = 0, size = 100, label = true }) => {
  const radius = (size - 10) / 2;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference - (progress / 100) * circumference;

  return (
    <div className="circular-progress-container" style={{ width: size, height: size }}>
      <svg width={size} height={size} className="circular-progress">
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          className="circle-background"
        />
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          className="circle-progress"
          style={{ strokeDashoffset: offset }}
        />
      </svg>
      {label && <span className="progress-text">{Math.round(progress)}%</span>}
    </div>
  );
};
