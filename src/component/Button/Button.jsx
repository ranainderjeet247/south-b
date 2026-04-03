import React from "react";
import './Button.css';

export default function Button({
  children,
  variant = "primary",
  size = "md",
  onClick,
}) {
  return (
    <button
      className={`btn btn-${variant} btn-${size}`}
      onClick={onClick}
    >
      {children}
    </button>
  );
}