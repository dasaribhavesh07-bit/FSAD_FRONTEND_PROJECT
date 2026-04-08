import React from 'react';
import { Link } from 'react-router-dom';
import { Clock, CheckCircle, Lock } from 'lucide-react';
import '../styles/LessonCard.css';

export const LessonCard = ({ lesson, isCompleted = false, isLocked = false, courseId }) => {
  return (
    <Link 
      to={`/course/${courseId}/lesson/${lesson.id}`}
      className={`lesson-card ${isCompleted ? 'completed' : ''} ${isLocked ? 'locked' : ''}`}
    >
      <div className="lesson-header">
        <div className="lesson-icon">
          {isLocked ? (
            <Lock size={20} />
          ) : isCompleted ? (
            <CheckCircle size={20} fill="currentColor" />
          ) : (
            <div className="lesson-number">{lesson.order}</div>
          )}
        </div>
        <span className="lesson-status">
          {isLocked ? 'Locked' : isCompleted ? 'Completed' : 'In Progress'}
        </span>
      </div>

      <h4 className="lesson-title">{lesson.title}</h4>
      <p className="lesson-description">{lesson.content.substring(0, 60)}...</p>

      <div className="lesson-footer">
        <div className="lesson-duration">
          <Clock size={14} />
          <span>{lesson.duration} min</span>
        </div>
      </div>
    </Link>
  );
};
