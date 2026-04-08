import React, { createContext, useContext, useState, useEffect } from 'react';

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Initialize user from localStorage
  useEffect(() => {
    const storedUser = localStorage.getItem('lmsUser');
    if (storedUser) {
      setUser(JSON.parse(storedUser));
    }
    setLoading(false);
  }, []);

  const login = (email, password, role = 'student') => {
    setError(null);
    // Mock authentication - in production, call API
    const mockUsers = {
      'student@example.com': {
        id: 1,
        name: 'John Student',
        email: 'student@example.com',
        role: 'student',
        enrolledCourses: [1, 2, 3],
        completedCourses: []
      },
      'instructor@example.com': {
        id: 2,
        name: 'Jane Instructor',
        email: 'instructor@example.com',
        role: 'instructor',
        courses: [1, 2]
      },
      'admin@example.com': {
        id: 3,
        name: 'Admin User',
        email: 'admin@example.com',
        role: 'admin'
      }
    };

    const userData = mockUsers[email];
    if (userData && password === 'password') {
      setUser(userData);
      localStorage.setItem('lmsUser', JSON.stringify(userData));
      return true;
    } else {
      setError('Invalid credentials');
      return false;
    }
  };

  const register = (name, email, password, role = 'student') => {
    setError(null);
    // Mock registration - in production, call API
    const newUser = {
      id: Date.now(),
      name,
      email,
      role,
      enrolledCourses: [],
      completedCourses: []
    };

    if (role === 'student') {
      setUser(newUser);
      localStorage.setItem('lmsUser', JSON.stringify(newUser));
      return true;
    }
    setError('Registration error');
    return false;
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem('lmsUser');
  };

  const updateProfile = (updatedData) => {
    const updated = { ...user, ...updatedData };
    setUser(updated);
    localStorage.setItem('lmsUser', JSON.stringify(updated));
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        loading,
        error,
        login,
        register,
        logout,
        updateProfile,
        isAuthenticated: !!user
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within AuthProvider');
  }
  return context;
};
