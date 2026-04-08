import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import { Sidebar, StatsCard, ProgressBar, CourseCard } from '../components';
import { coursesData, announcements, assignments } from '../data/mockData';
import { Menu, BookOpen, Award, Clock, AlertCircle } from 'lucide-react';
import '../styles/Dashboard.css';

export const Dashboard = () => {
  const { user } = useAuth();
  const [sidebarOpen, setSidebarOpen] = useState(false);

  // Get enrolled courses
  const enrolledCourses = coursesData.filter(course =>
    user?.enrolledCourses?.includes(course.id)
  );

  // Calculate stats
  const completionRate = 65; // Mock data
  const coursesInProgress = enrolledCourses.length;
  const certificatesEarned = user?.completedCourses?.length || 0;
  const hoursLearned = 128; // Mock data

  return (
    <div className="dashboard-container">
      <button className="sidebar-toggle" onClick={() => setSidebarOpen(true)}>
        <Menu size={24} />
      </button>

      <Sidebar isOpen={sidebarOpen} onClose={() => setSidebarOpen(false)} />

      <div className="dashboard-content">
        {/* Welcome Header */}
        <div className="dashboard-header">
          <div>
            <h1>Welcome, {user?.name}! 👋</h1>
            <p>Continue your learning journey</p>
          </div>
        </div>

        {/* Stats Grid */}
        <div className="stats-grid">
          <StatsCard
            icon={BookOpen}
            label="Courses In Progress"
            value={coursesInProgress}
            color="blue"
          />
          <StatsCard
            icon={Clock}
            label="Hours Learned"
            value={hoursLearned}
            trend={{ type: 'up', value: 12 }}
            color="green"
          />
          <StatsCard
            icon={Award}
            label="Certificates"
            value={certificatesEarned}
            color="purple"
          />
          <StatsCard
            icon={AlertCircle}
            label="Completion Rate"
            value={`${completionRate}%`}
            trend={{ type: 'up', value: 5 }}
            color="orange"
          />
        </div>

        {/* Main Content Grid */}
        <div className="dashboard-grid">
          {/* Left Column */}
          <div className="dashboard-main">
            {/* Ongoing Courses */}
            <section className="dashboard-section">
              <div className="section-header">
                <h2>Your Courses</h2>
                <Link to="/courses" className="view-all">
                  View All
                </Link>
              </div>

              {enrolledCourses.length > 0 ? (
                <div className="courses-list">
                  {enrolledCourses.slice(0, 2).map(course => (
                    <div key={course.id} className="course-item">
                      <img src={course.thumbnail} alt={course.title} className="course-thumb" />
                      <div className="course-item-content">
                        <h3>{course.title}</h3>
                        <p>by {course.instructor}</p>
                        <ProgressBar progress={65} />
                      </div>
                      <Link to={`/course/${course.id}`} className="btn-small">
                        Continue
                      </Link>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="empty-state">
                  <p>No courses enrolled yet</p>
                  <Link to="/courses" className="btn btn-primary">
                    Browse Courses
                  </Link>
                </div>
              )}
            </section>

            {/* Upcoming Deadlines */}
            <section className="dashboard-section">
              <div className="section-header">
                <h2>Assignment Deadlines</h2>
              </div>

              {assignments.length > 0 ? (
                <div className="deadlines-list">
                  {assignments.slice(0, 3).map(assignment => (
                    <div key={assignment.id} className="deadline-item">
                      <div className={`deadline-status ${assignment.status}`}>
                        {assignment.status}
                      </div>
                      <div className="deadline-content">
                        <h4>{assignment.title}</h4>
                        <p>Due: {assignment.dueDate}</p>
                      </div>
                      <span className="deadline-points">{assignment.points}pts</span>
                    </div>
                  ))}
                </div>
              ) : (
                <p>No assignments due</p>
              )}
            </section>
          </div>

          {/* Right Column */}
          <div className="dashboard-sidebar">
            {/* Announcements */}
            <section className="dashboard-section">
              <div className="section-header">
                <h2>Announcements</h2>
              </div>

              <div className="announcements-list">
                {announcements.slice(0, 3).map(announcement => (
                  <div key={announcement.id} className="announcement-item">
                    <h4>{announcement.title}</h4>
                    <p>{announcement.content}</p>
                    <span className="announcement-date">{announcement.date}</span>
                  </div>
                ))}
              </div>
            </section>

            {/* Quick Actions */}
            <section className="dashboard-section">
              <h3>Quick Actions</h3>
              <div className="quick-actions">
                <Link to="/courses" className="action-btn">
                  Browse Courses
                </Link>
                <Link to="/certificates" className="action-btn">
                  View Certificates
                </Link>
                <Link to="/settings" className="action-btn">
                  Settings
                </Link>
              </div>
            </section>
          </div>
        </div>
      </div>
    </div>
  );
};
