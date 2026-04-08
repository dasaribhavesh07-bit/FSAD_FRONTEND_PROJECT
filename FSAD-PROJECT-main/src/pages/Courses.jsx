import React, { useState, useMemo } from 'react';
import { CourseCard } from '../components/CourseCard';
import { coursesData } from '../data/mockData';
import { searchCourses, filterCoursesByLevel, sortCoursesByRating, sortCoursesByPopularity } from '../utils/helpers';
import { Search, Filter } from 'lucide-react';
import '../styles/Courses.css';

export const Courses = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedLevel, setSelectedLevel] = useState('all');
  const [sortBy, setSortBy] = useState('popular');

  // Filter and sort courses
  const filteredCourses = useMemo(() => {
    let courses = coursesData;

    // Search
    if (searchQuery.trim()) {
      courses = searchCourses(courses, searchQuery);
    }

    // Filter by level
    if (selectedLevel !== 'all') {
      courses = filterCoursesByLevel(courses, selectedLevel);
    }

    // Sort
    if (sortBy === 'rating') {
      courses = sortCoursesByRating(courses);
    } else if (sortBy === 'popular') {
      courses = sortCoursesByPopularity(courses);
    }

    return courses;
  }, [searchQuery, selectedLevel, sortBy]);

  return (
    <div className="courses-page">
      {/* Header */}
      <div className="courses-header">
        <h1>Explore Courses</h1>
        <p>Find and enroll in courses that match your learning goals</p>
      </div>

      {/* Filters Section */}
      <div className="courses-filters">
        {/* Search Bar */}
        <div className="search-bar">
          <Search size={20} />
          <input
            type="text"
            placeholder="Search courses..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </div>

        {/* Filter Controls */}
        <div className="filter-controls">
          <div className="filter-group">
            <label htmlFor="level-filter">
              <Filter size={18} /> Level
            </label>
            <select
              id="level-filter"
              value={selectedLevel}
              onChange={(e) => setSelectedLevel(e.target.value)}
              className="filter-select"
            >
              <option value="all">All Levels</option>
              <option value="Beginner">Beginner</option>
              <option value="Intermediate">Intermediate</option>
              <option value="Advanced">Advanced</option>
            </select>
          </div>

          <div className="filter-group">
            <label htmlFor="sort-by">Sort By</label>
            <select
              id="sort-by"
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="filter-select"
            >
              <option value="popular">Most Popular</option>
              <option value="rating">Highest Rated</option>
              <option value="newest">Newest</option>
            </select>
          </div>
        </div>
      </div>

      {/* Results */}
      <div className="courses-results">
        <p className="results-info">
          Showing {filteredCourses.length} course{filteredCourses.length !== 1 ? 's' : ''}
        </p>

        {filteredCourses.length > 0 ? (
          <div className="courses-grid">
            {filteredCourses.map(course => (
              <CourseCard key={course.id} course={course} />
            ))}
          </div>
        ) : (
          <div className="no-results">
            <h3>No Courses Found</h3>
            <p>Try adjusting your search filters</p>
            <button
              onClick={() => {
                setSearchQuery('');
                setSelectedLevel('all');
                setSortBy('popular');
              }}
              className="btn btn-primary"
            >
              Reset Filters
            </button>
          </div>
        )}
      </div>
    </div>
  );
};
