import React from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import { CourseCard } from '../components/CourseCard';
import { coursesData } from '../data/mockData';
import { Star, Users, BookOpen, Award } from 'lucide-react';
import '../styles/Home.css';

export const Home = () => {
  const { isAuthenticated } = useAuth();
  const topCourses = coursesData.slice(0, 3);

  return (
    <div className="home-container">
      {/* Hero Section */}
      <section className="hero">
        <div className="hero-content">
          <h1>Welcome to LearnHub LMS</h1>
          <p>Expand your knowledge and develop new skills with our comprehensive courses</p>
          <div className="hero-buttons">
            {isAuthenticated ? (
              <>
                <Link to="/dashboard" className="btn btn-primary">
                  Go to Dashboard
                </Link>
                <Link to="/courses" className="btn btn-secondary">
                  Browse Courses
                </Link>
              </>
            ) : (
              <>
                <Link to="/register" className="btn btn-primary">
                  Get Started
                </Link>
                <Link to="/login" className="btn btn-secondary">
                  Login
                </Link>
              </>
            )}
          </div>
        </div>
        <div className="hero-image">
          <div className="hero-placeholder">📚</div>
        </div>
      </section>

      {/* Features Section */}
      <section className="features">
        <h2>Why Choose LearnHub?</h2>
        <div className="features-grid">
          <div className="feature-card">
            <BookOpen size={40} />
            <h3>Rich Content</h3>
            <p>Access a wide variety of courses created by industry experts</p>
          </div>
          <div className="feature-card">
            <Users size={40} />
            <h3>Community</h3>
            <p>Connect with thousands of learners worldwide</p>
          </div>
          <div className="feature-card">
            <Award size={40} />
            <h3>Certificates</h3>
            <p>Earn recognized certificates upon course completion</p>
          </div>
          <div className="feature-card">
            <Star size={40} />
            <h3>Flexible Learning</h3>
            <p>Learn at your own pace, anytime, anywhere</p>
          </div>
        </div>
      </section>

      {/* Featured Courses */}
      <section className="featured-courses">
        <div className="section-header">
          <h2>Featured Courses</h2>
          <Link to="/courses" className="view-all">
            View All Courses →
          </Link>
        </div>

        <div className="courses-grid">
          {topCourses.map(course => (
            <CourseCard key={course.id} course={course} />
          ))}
        </div>
      </section>

      {/* Stats Section */}
      <section className="stats">
        <div className="stat-item">
          <h3>50,000+</h3>
          <p>Active Students</p>
        </div>
        <div className="stat-item">
          <h3>500+</h3>
          <p>Expert Courses</p>
        </div>
        <div className="stat-item">
          <h3>100+</h3>
          <p>Instructors</p>
        </div>
        <div className="stat-item">
          <h3>4.8★</h3>
          <p>Average Rating</p>
        </div>
      </section>

      {/* CTA Section */}
      <section className="cta">
        <h2>Ready to Start Learning?</h2>
        <p>Join thousands of students learning new skills every day</p>
        {!isAuthenticated && (
          <Link to="/register" className="btn btn-large btn-primary">
            Sign Up Now
          </Link>
        )}
      </section>
    </div>
  );
};
