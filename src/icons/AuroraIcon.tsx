import React from "react";
import { IconProps } from "../types";

const AuroraIcon: React.FC<IconProps> = ({ color = "currentColor", ...props }) => {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="none"
      {...props}
    >
      <rect x="1" y="3" width="22" height="18" rx="2" fill="#0B1A2A" />
      <path
        d="M4 16c2.5-3 4-5 6.5-5s4 3 6.5 3 4-2.5 6-5.5"
        stroke="#7CFFDA"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M5 12c2.5-3 4-5 6.5-5s4 3 6.5 3 4-2.5 6-5.5"
        stroke="#5AD5FF"
        strokeWidth="1.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle cx="6" cy="18" r="0.8" fill="#5AD5FF" />
      <circle cx="11" cy="19" r="0.6" fill="#7CFFDA" />
      <circle cx="17" cy="17" r="0.8" fill="#A6F4FF" />
    </svg>
  );
};

export default AuroraIcon;
