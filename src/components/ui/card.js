import React from "react";
export const Card = ({ children, className = "" }) => (
  <div className={`custom-card ${className}`}>{children}</div>
);
export const CardContent = ({ children, className = "" }) => (
  <div className={`custom-card-content ${className}`}>{children}</div>
);