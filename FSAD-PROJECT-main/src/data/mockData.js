// Mock data for LMS
export const coursesData = [
  {
    id: 1,
    title: 'React Fundamentals',
    description: 'Learn the basics of React development including components, hooks, and state management.',
    instructor: 'Jane Instructor',
    level: 'Beginner',
    duration: '4 weeks',
    students: 245,
    rating: 4.8,
    thumbnail: 'https://via.placeholder.com/300x200?text=React+Fundamentals',
    price: 49.99,
    lessons: [1, 2, 3, 4, 5],
    quizzes: [1, 2],
    category: 'Web Development'
  },
  {
    id: 2,
    title: 'JavaScript Advanced Concepts',
    description: 'Master advanced JavaScript patterns, async programming, and modern ES6+ features.',
    instructor: 'John Expert',
    level: 'Advanced',
    duration: '6 weeks',
    students: 189,
    rating: 4.9,
    thumbnail: 'https://via.placeholder.com/300x200?text=JavaScript+Advanced',
    price: 59.99,
    lessons: [6, 7, 8, 9, 10],
    quizzes: [3, 4],
    category: 'Web Development'
  },
  {
    id: 3,
    title: 'UI/UX Design Principles',
    description: 'Comprehensive guide to creating beautiful and user-friendly interfaces.',
    instructor: 'Sarah Designer',
    level: 'Intermediate',
    duration: '5 weeks',
    students: 312,
    rating: 4.7,
    thumbnail: 'https://via.placeholder.com/300x200?text=UI+UX+Design',
    price: 44.99,
    lessons: [11, 12, 13, 14],
    quizzes: [5, 6],
    category: 'Design'
  },
  {
    id: 4,
    title: 'Full Stack Web Development',
    description: 'Complete journey from frontend to backend, including databases and deployment.',
    instructor: 'Mike Fullstack',
    level: 'Advanced',
    duration: '8 weeks',
    students: 567,
    rating: 4.6,
    thumbnail: 'https://via.placeholder.com/300x200?text=Full+Stack',
    price: 79.99,
    lessons: [15, 16, 17, 18, 19, 20],
    quizzes: [7, 8],
    category: 'Web Development'
  }
];

export const lessonsData = [
  {
    id: 1,
    courseId: 1,
    title: 'Introduction to React',
    content: 'Learn what React is, why it\'s useful, and set up your first React project.',
    videoUrl: 'https://example.com/video1',
    duration: 25,
    order: 1,
    resources: ['React Docs', 'Setup Guide']
  },
  {
    id: 2,
    courseId: 1,
    title: 'Components and Props',
    content: 'Understanding functional components, JSX syntax, and passing data through props.',
    videoUrl: 'https://example.com/video2',
    duration: 30,
    order: 2,
    resources: ['Component Guide', 'Props Examples']
  },
  {
    id: 3,
    courseId: 1,
    title: 'State Management with Hooks',
    content: 'Deep dive into useState, useEffect, and custom hooks for state management.',
    videoUrl: 'https://example.com/video3',
    duration: 35,
    order: 3,
    resources: ['Hooks API', 'Best Practices']
  },
  {
    id: 4,
    courseId: 1,
    title: 'Handling Forms',
    content: 'Managing form inputs, validation, and submission in React applications.',
    videoUrl: 'https://example.com/video4',
    duration: 28,
    order: 4,
    resources: ['Form Examples', 'Validation Patterns']
  },
  {
    id: 5,
    courseId: 1,
    title: 'Routing and Navigation',
    content: 'Implement multi-page applications using React Router.',
    videoUrl: 'https://example.com/video5',
    duration: 32,
    order: 5,
    resources: ['Router Guide', 'Navigation Patterns']
  }
];

export const quizzesData = [
  {
    id: 1,
    courseId: 1,
    title: 'React Basics Quiz',
    description: 'Test your knowledge of React fundamentals',
    questions: [
      {
        id: 1,
        question: 'What is React?',
        options: [
          'A JavaScript library for building user interfaces',
          'A database management system',
          'A backend framework',
          'A CSS preprocessor'
        ],
        correctAnswer: 0
      },
      {
        id: 2,
        question: 'What does JSX stand for?',
        options: [
          'JavaScript XML',
          'Java Syntax Extension',
          'JSON External XML',
          'JavaScript Extra'
        ],
        correctAnswer: 0
      },
      {
        id: 3,
        question: 'Components in React are reusable blocks of code. True or False?',
        options: ['True', 'False'],
        correctAnswer: 0
      }
    ],
    passingScore: 70,
    timeLimit: 15
  },
  {
    id: 2,
    courseId: 1,
    title: 'Advanced React Concepts',
    description: 'Test your knowledge of more advanced React topics',
    questions: [
      {
        id: 1,
        question: 'What is the purpose of useEffect hook?',
        options: [
          'To perform side effects in functional components',
          'To create new components',
          'To manage CSS',
          'To handle routing'
        ],
        correctAnswer: 0
      },
      {
        id: 2,
        question: 'How do you pass data from parent to child component?',
        options: [
          'Using props',
          'Using localStorage',
          'Using Redux',
          'Using cookies'
        ],
        correctAnswer: 0
      }
    ],
    passingScore: 75,
    timeLimit: 20
  }
];

export const studentProgressData = [
  {
    studentId: 1,
    courseId: 1,
    coursesEnrolled: [
      {
        courseId: 1,
        enrolledDate: '2025-01-15',
        completionPercentage: 65,
        lessonsCompleted: [1, 2, 3],
        lessonsTotal: 5,
        quizzesCompleted: {
          1: 85
        },
        quizzesTotal: 2
      },
      {
        courseId: 2,
        enrolledDate: '2025-01-20',
        completionPercentage: 40,
        lessonsCompleted: [6, 7],
        lessonsTotal: 5,
        quizzesCompleted: {},
        quizzesTotal: 2
      }
    ]
  }
];

export const announcements = [
  {
    id: 1,
    courseId: 1,
    title: 'New React 19 Features Released',
    content: 'React 19 has been released with powerful new features. Check the updated course materials.',
    date: '2025-02-24',
    author: 'Jane Instructor'
  },
  {
    id: 2,
    courseId: 1,
    title: 'Quiz 1 Now Available',
    content: 'The first quiz for React Fundamentals is now available. Complete it to track your progress.',
    date: '2025-02-23',
    author: 'Jane Instructor'
  }
];

export const assignments = [
  {
    id: 1,
    courseId: 1,
    title: 'Build a Todo App',
    description: 'Create a fully functional Todo application using React with add, edit, and delete features.',
    dueDate: '2025-03-10',
    status: 'pending',
    points: 100
  },
  {
    id: 2,
    courseId: 1,
    title: 'Component Props Challenge',
    description: 'Create reusable components and pass data using props.',
    dueDate: '2025-03-05',
    status: 'submitted',
    points: 50
  }
];
