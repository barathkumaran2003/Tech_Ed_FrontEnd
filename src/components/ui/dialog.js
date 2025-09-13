import React from "react";

export const Dialog = ({ open, onOpenChange, children }) => (
  open ? <div className="dialog">{children}</div> : null
);

export const DialogTrigger = ({ asChild, children }) => <>{children}</>;
export const DialogContent = ({ children, className }) => (
  <div className={className || "dialog-content"}>{children}</div>
);