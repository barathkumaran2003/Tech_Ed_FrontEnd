import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { FaChalkboardTeacher, FaUserGraduate, FaUsersCog, FaTachometerAlt, FaBook, FaClipboardList, FaMoneyBillWave, FaChartBar, FaCog, FaSearch, FaHome } from 'react-icons/fa';
import { motion } from 'framer-motion';
import './Dashboard.css';

const roleOptions = [
  { label: 'Admin', value: 'admin' },
  { label: 'Trainer', value: 'trainer' },
  { label: 'Student', value: 'student' },
];

function Dashboard() {
  const [role, setRole] = useState('admin');
  const [search, setSearch] = useState('');
  const navigate = useNavigate();

  return (
    <div className="dashboard-layout">
      {/* Sidebar Navigation */}
      <aside className="dashboard-sidebar">
        {/* Home Icon Button */}
        <button
          className="sidebar-home-btn"
          onClick={() => navigate('/')}
          aria-label="Go to Dashboard"
        >
          <FaHome />
        </button>
        <h1 className="sidebar-title">TechEd</h1>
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
        <div className="sidebar-role-switch">
          <label htmlFor="role-select">Role:</label>
          <select
            id="role-select"
            value={role}
            onChange={e => setRole(e.target.value)}
          >
            {roleOptions.map(opt => (
              <option key={opt.value} value={opt.value}>{opt.label}</option>
            ))}
          </select>
        </div>
      </aside>

      {/* Main Content */}
      <main className="dashboard-main">
        {/* Top Bar with Search */}
        <div className="dashboard-topbar">
          <div className="search-bar">
            <FaSearch className="search-icon" />
            <input
              type="text"
              placeholder="Search students, courses, trainers..."
              value={search}
              onChange={e => setSearch(e.target.value)}
            />
          </div>
        </div>

        {/* Header */}
        <motion.header
          className="dashboard-header"
          initial={{ y: -40, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.5 }}
        >
          <h2>Welcome to the TechEd Dashboard</h2>
          <p>Manage your courses, trainers, students, and more with ease.</p>
        </motion.header>

        {/* Stats Cards */}
        <motion.section
          className="dashboard-stats"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.6 }}
        >
          <div className="stat-card stat-blue">
            <FaBook />
            <div>
              <h3>Courses</h3>
              <p>18</p>
            </div>
          </div>
          <div className="stat-card stat-green">
            <FaChalkboardTeacher />
            <div>
              <h3>Trainers</h3>
              <p>7</p>
            </div>
          </div>
          <div className="stat-card stat-orange">
            <FaUserGraduate />
            <div>
              <h3>Students</h3>
              <p>125</p>
            </div>
          </div>
          <div className="stat-card stat-purple">
            <FaClipboardList />
            <div>
              <h3>Ongoing Classes</h3>
              <p>5</p>
            </div>
          </div>
        </motion.section>

        {/* Upcoming Classes */}
        <motion.section
          className="dashboard-upcoming"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4, duration: 0.6 }}
        >
          <h3>Upcoming Classes</h3>
          <ul>
            <li><span>React Basics</span> <span>- John Doe -</span> <span>10:00 AM</span></li>
            <li><span>Java OOP</span> <span>- Jane Smith -</span> <span>12:00 PM</span></li>
            <li><span>Spring Boot API</span> <span>- Emily Johnson -</span> <span>2:00 PM</span></li>
            <li><span>Data Structures</span> <span>- Michael Brown -</span> <span>4:00 PM</span></li>
            <li><span>Angular Essentials</span> <span>- Sarah Davis -</span> <span>6:00 PM</span></li>
          </ul>
        </motion.section>
      </main>
    </div>
  );
}

export default Dashboard;