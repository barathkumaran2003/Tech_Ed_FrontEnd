import React, { useState } from 'react';
import { FaUserShield, FaUserGraduate, FaChalkboardTeacher, FaUserTie } from 'react-icons/fa';
import { useNavigate } from 'react-router-dom';
import './Login.css';

const roles = [
  { label: 'Admin', value: 'admin', icon: <FaUserShield /> },
  { label: 'Trainer', value: 'trainer', icon: <FaChalkboardTeacher /> },
  { label: 'Student', value: 'student', icon: <FaUserGraduate /> },
  { label: 'Head', value: 'head', icon: <FaUserTie /> },
];

const Login = ({ onLogin }) => {
  const [role, setRole] = useState('admin');
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const handleLogin = (e) => {
    e.preventDefault();
    if (username && password) {
      onLogin();
      navigate('/dashboard'); // Redirect to dashboard after login
    } else {
      setError('Please enter username and password.');
    }
  };

  return (
    <div className="login-container">
      <form className="login-card" onSubmit={handleLogin}>
        <h2>TechEd Login</h2>
        <div className="role-select">
          {roles.map(r => (
            <label key={r.value} className={`role-option${role === r.value ? ' selected' : ''}`}>
              <input
                type="radio"
                name="role"
                value={r.value}
                checked={role === r.value}
                onChange={() => setRole(r.value)}
              />
              <span className="role-icon">{r.icon}</span>
              <span>{r.label}</span>
            </label>
          ))}
        </div>
        <input
          type="text"
          placeholder="Username"
          value={username}
          onChange={e => setUsername(e.target.value)}
          autoFocus
        />
        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={e => setPassword(e.target.value)}
        />
        {error && <div className="login-error">{error}</div>}
        <button type="submit" className="login-btn">Login</button>
      </form>
    </div>
  );
};

export default Login;