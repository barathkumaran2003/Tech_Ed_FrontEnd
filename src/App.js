import React, { useState } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Sidebar from './components/Sidebar';
import Dashboard from './components/Dashboard';
import TrainerManagement from './components/TrainerManagement';
import TrainerStudentMapping from './components/TrainerStudentMapping';
import StudentProfile from './components/StudentProfile';
import TrainerDashboard from './components/TrainerDashboard';
import Courses from './components/Courses';
import Attendance from './components/Attendance';
import Collections from './components/Collections';
import Reports from './components/Reports';
import Settings from './components/Settings';
import Login from './components/Login';
import Payment from './components/Payment'; // Make sure this file exists
import Studentshortdetail from './components/Studentshortdetail';

function App() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  const handleLoginSuccess = () => setIsAuthenticated(true);

  return (
    <Router>
      {isAuthenticated ? (
        <div className="app-container">
          <Sidebar />
          <div className="main-content">
            <Routes>
              <Route path="/" element={<Dashboard />} />
              <Route path="/dashboard" element={<Dashboard />} />
              <Route path="/courses" element={<Courses />} />
              <Route path="/trainer-management" element={<TrainerManagement />} />
              <Route path="/trainer-profile/:trainerId" element={<TrainerDashboard />} />
              <Route path="/student-profile/:studentId" element={<StudentProfile />} />
              <Route path="/students" element={<Studentshortdetail />} />
              <Route path="/trainer-student-mapping" element={<TrainerStudentMapping />} />
              <Route path="/attendance" element={<Attendance />} />
              <Route path="/collections" element={<Collections />} />
              <Route path="/reports" element={<Reports />} />
              <Route path="/settings" element={<Settings />} />
              <Route path="/trainer-dashboard" element={<TrainerDashboard />} />
              <Route path="/payment" element={<Payment />} />
              {/* <Route path="*" element={<Navigate to="/" />} /> */}
            </Routes>
          </div>
        </div>
      ) : (
        <Routes>
          <Route path="/*" element={<Login onLogin={handleLoginSuccess} />} />
        </Routes>
      )}
    </Router>
  );
}

export default App;