import React from 'react';
import { Link } from 'react-router-dom';
import { Star, Users, Clock, Trophy } from 'lucide-react';
import { formatDuration } from '../utils/helpers';
import '../styles/CourseCard.css';

export const CourseCard = ({ course }) => {
  const totalDuration = course.lessons ? 
    course.lessons.reduce((acc, lessonId) => acc + 25, 0) : 0; // Mock calculation

  return (
    <div className="course-card">
      <div className="course-image">
        <img src={course.thumbnail} alt={course.title} />
        <span className="course-level">{course.level}</span>
      </div>

      <div className="course-content">
        <h3 className="course-title">{course.title}</h3>
        <p className="course-description">{course.description.substring(0, 100)}...</p>

        <div className="course-meta">
          <div className="meta-item">
            <Star size={16} fill="currentColor" />
            <span>{course.rating}</span>
          </div>
          <div className="meta-item">
            <Users size={16} />
            <span>{course.students}</span>
          </div>
          <div className="meta-item">
            <Clock size={16} />
            <span>{course.duration}</span>
          </div>
        </div>

        <p className="course-instructor">by {course.instructor}</p>

        <Link to={`/course/${course.id}`} className="course-btn">
          View Course
        </Link>
      </div>
    </div>
  );
};
