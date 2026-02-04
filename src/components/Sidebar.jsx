// src/components/Sidebar.jsx
import React from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import { FaBook, FaCalendarAlt, FaPenFancy, FaTimes, FaSignOutAlt } from 'react-icons/fa';
import '../styles/Sidebar.css';

const Sidebar = ({ isOpen, toggleSidebar }) => {
  const navigate = useNavigate();

  const handleLogout = () => {
    // 1. Remove the token
    localStorage.removeItem('userToken');
    // 2. Redirect to Login
    navigate('/login');
  };

  return (
    <>
      <div className={`sidebar-overlay ${isOpen ? 'active' : ''}`} onClick={toggleSidebar}></div>
      <div className={`sidebar ${isOpen ? 'open' : ''}`}>
        
        <div className="sidebar-header">
          <h2>Dear Thoughts <span>✨</span></h2>
          <button className="close-btn" onClick={toggleSidebar}><FaTimes /></button>
        </div>

        <nav className="sidebar-nav">
          <NavLink to="/" className="nav-item" onClick={toggleSidebar}>
            <FaBook /> My Entries
          </NavLink>
          <NavLink to="/calendar" className="nav-item" onClick={toggleSidebar}>
            <FaCalendarAlt /> Calendar
          </NavLink>
          <NavLink to="/new" className="nav-item action-btn" onClick={toggleSidebar}>
            <FaPenFancy /> New Entry
          </NavLink>
          
          {/* LOGOUT BUTTON */}
          <button onClick={handleLogout} className="nav-item logout-btn">
             <FaSignOutAlt /> Logout
          </button>
        </nav>

        <div className="sidebar-footer">
          <p>© 2026 Rajat Singh</p>
        </div>
      </div>
    </>
  );
};

export default Sidebar;