import React from 'react';
import { Link } from 'react-router-dom';
import { LayoutDashboard, BookOpen, Award, Settings, MessageSquare } from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';
import '../styles/Sidebar.css';

export const Sidebar = ({ isOpen, onClose }) => {
  const { user } = useAuth();

  const menuItems = [
    { icon: LayoutDashboard, label: 'Dashboard', to: '/dashboard' },
    { icon: BookOpen, label: 'My Courses', to: '/courses' },
    { icon: Award, label: 'Certificates', to: '/certificates' },
    { icon: MessageSquare, label: 'Messages', to: '/messages' },
    { icon: Settings, label: 'Settings', to: '/settings' }
  ];

  return (
    <>
      <div className={`sidebar ${isOpen ? 'open' : ''}`}>
        <div className="sidebar-header">
          <h3>Menu</h3>
          <button className="close-btn" onClick={onClose}>×</button>
        </div>

        <nav className="sidebar-nav">
          {menuItems.map((item) => (
            <Link
              key={item.to}
              to={item.to}
              className="sidebar-link"
              onClick={onClose}
            >
              <item.icon size={20} />
              <span>{item.label}</span>
            </Link>
          ))}
        </nav>

        {user && (
          <div className="sidebar-footer">
            <div className="user-info">
              <p className="user-name">{user.name}</p>
              <p className="user-role">{user.role}</p>
            </div>
          </div>
        )}
      </div>
      {isOpen && <div className="sidebar-overlay" onClick={onClose}></div>}
    </>
  );
};
