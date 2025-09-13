import React from "react";




export * from './calendar';
export * from './table';

export const Button = ({ children, ...props }) => <button {...props}>{children}</button>;
export const Card = ({ children, ...props }) => <div {...props}>{children}</div>;
export const CardContent = ({ children, ...props }) => <div {...props}>{children}</div>;
export const Input = (props) => <input {...props} />;
export const Label = ({ children, ...props }) => <label {...props}>{children}</label>;
export const Select = ({ children, ...props }) => <select {...props}>{children}</select>;
export const SelectItem = ({ children, ...props }) => <option {...props}>{children}</option>;
export const Textarea = (props) => <textarea {...props} />;
export const Switch = ({ checked, onChange }) => (
  <input type="checkbox" checked={checked} onChange={onChange} />

  
);
export const Badge = ({ children, variant }) => (
  <span style={{
    background: variant === "success" ? "green" : variant === "destructive" ? "red" : "#888",
    color: "#fff",
    padding: "2px 8px",
    borderRadius: "4px"
  }}>
    {children}
  </span>
);
export const Avatar = ({ children }) => (
  <span style={{
    display: "inline-block",
    width: 32,
    height: 32,
    borderRadius: "50%",
    background: "#eee",
    textAlign: "center",
    lineHeight: "32px"
  }}>
    {children}
  </span>
);