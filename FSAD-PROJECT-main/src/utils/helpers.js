// Utility functions for LMS

export const calculateProgress = (lessonsCompleted, totalLessons, quizzesCompleted, totalQuizzes) => {
  if (totalLessons === 0) return 0;
  const lessonPercentage = (lessonsCompleted.length / totalLessons) * 75; // Lessons worth 75%
  const quizPercentage = (Object.keys(quizzesCompleted).length / totalQuizzes) * 25; // Quizzes worth 25%
  return Math.round(lessonPercentage + quizPercentage);
};

export const formatDuration = (minutes) => {
  const hours = Math.floor(minutes / 60);
  const mins = minutes % 60;
  if (hours === 0) return `${mins}m`;
  if (mins === 0) return `${hours}h`;
  return `${hours}h ${mins}m`;
};

export const getAverageRating = (ratings) => {
  if (ratings.length === 0) return 0;
  return (ratings.reduce((a, b) => a + b, 0) / ratings.length).toFixed(1);
};

export const calculateCertificationEligibility = (completionPercentage, averageScore) => {
  return completionPercentage >= 80 && averageScore >= 70;
};

export const getTotalCourseDuration = (lessons) => {
  return lessons.reduce((total, lesson) => total + lesson.duration, 0);
};

export const getCourseDifficulty = (level) => {
  const difficulties = {
    'Beginner': 1,
    'Intermediate': 2,
    'Advanced': 3,
    'Expert': 4
  };
  return difficulties[level] || 0;
};

export const formatDate = (dateString) => {
  const options = { year: 'numeric', month: 'long', day: 'numeric' };
  return new Date(dateString).toLocaleDateString(undefined, options);
};

export const calculateDaysUntilDue = (dueDate) => {
  const today = new Date();
  const due = new Date(dueDate);
  const timeDiff = due - today;
  return Math.ceil(timeDiff / (1000 * 60 * 60 * 24));
};

export const getAssignmentStatus = (daysUntil) => {
  if (daysUntil < 0) return 'Overdue';
  if (daysUntil === 0) return 'Due Today';
  if (daysUntil <= 3) return 'Due Soon';
  return 'On Track';
};

export const calculateStreak = (completedDates) => {
  if (completedDates.length === 0) return 0;
  
  let streak = 1;
  const sortedDates = completedDates.sort((a, b) => new Date(b) - new Date(a));
  
  for (let i = 0; i < sortedDates.length - 1; i++) {
    const curr = new Date(sortedDates[i]);
    const next = new Date(sortedDates[i + 1]);
    const dayDiff = (curr - next) / (1000 * 60 * 60 * 24);
    
    if (dayDiff === 1) {
      streak++;
    } else {
      break;
    }
  }
  
  return streak;
};

export const searchCourses = (courses, query) => {
  const lowerQuery = query.toLowerCase();
  return courses.filter(course =>
    course.title.toLowerCase().includes(lowerQuery) ||
    course.description.toLowerCase().includes(lowerQuery) ||
    course.category.toLowerCase().includes(lowerQuery)
  );
};

export const filterCoursesByLevel = (courses, level) => {
  return courses.filter(course => course.level === level);
};

export const sortCoursesByRating = (courses) => {
  return [...courses].sort((a, b) => b.rating - a.rating);
};

export const sortCoursesByPopularity = (courses) => {
  return [...courses].sort((a, b) => b.students - a.students);
};

export const calculatePassingPercentage = (quizScores) => {
  if (quizScores.length === 0) return 0;
  const passed = quizScores.filter(score => score >= 70).length;
  return Math.round((passed / quizScores.length) * 100);
};
