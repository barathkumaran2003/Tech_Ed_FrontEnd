import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { FaHome, FaChalkboardTeacher, FaUserGraduate, FaUsersCog, FaTachometerAlt, FaBook, FaClipboardList, FaMoneyBillWave, FaChartBar, FaCog } from 'react-icons/fa';
import './Sidebar.css';

const Sidebar = () => {
  const navigate = useNavigate();
  return (
    <div className="sidebar">
      <button
        className="sidebar-home-btn"
        onClick={() => navigate('/')}
        aria-label="Go to Dashboard"
      >
        <FaHome />
      </button>
      <h2 className="sidebar-title">TechEd</h2>
      <nav className="sidebar-nav">
        <Link to="/courses" className="sidebar-link"><FaBook /> Courses</Link>
        <Link to="/trainer-management" className="sidebar-link"><FaChalkboardTeacher /> Trainers</Link>
        <Link to="/students" className="sidebar-link"><FaUserGraduate /> Students</Link>
        <Link to="/trainer-student-mapping" className="sidebar-link"><FaUsersCog /> Mapping</Link>
        <Link to="/attendance" className="sidebar-link"><FaClipboardList /> Attendance</Link>
        <Link to="/collections" className="sidebar-link"><FaMoneyBillWave /> Collections</Link>
        <Link to="/reports" className="sidebar-link"><FaChartBar /> Reports</Link>
        <Link to="/settings" className="sidebar-link"><FaCog /> Settings</Link>
        <Link to="/trainer-dashboard" className="sidebar-link"><FaTachometerAlt /> Trainer Dashboard</Link>
      </nav>
      <div className="sidebar-footer">
        <p>Powered by <a href="https://teched.com" target="_blank" rel="noopener noreferrer">TechEd</a></p>
      </div>
    </div>
  );
};

export default Sidebar;