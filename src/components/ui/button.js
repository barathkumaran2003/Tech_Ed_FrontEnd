import React from 'react';
import './button.css'; // optional: custom styling

export const Button = ({ children, onClick, className = '' }) => {
  return (
    <button onClick={onClick} className={`custom-button ${className}`}>
      {children}
    </button>
  );
};