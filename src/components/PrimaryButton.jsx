import React, { useEffect } from "react";
export default function PrimaryButton({ children, onClick, secondary = false, className = "", disabled = false }) {
  return <button type="button" className={`primary-button ${secondary ? "secondary-button" : ""} ${className}`} onClick={onClick} disabled={disabled}>{children}</button>;
}