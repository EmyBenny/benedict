import React from 'react';

interface BrandMarkProps {
  className?: string;
}

export const BrandMark: React.FC<BrandMarkProps> = ({ className = 'w-11 h-11' }) => {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 100 100"
      role="img"
      aria-label="Benedict Uzor monogram"
      className={className}
    >
      <defs>
        <linearGradient id="bu-gold" x1="0" y1="0" x2="1" y2="1">
          <stop stopColor="#F8E8A2" />
          <stop offset="1" stopColor="#E6C96B" />
        </linearGradient>
        <linearGradient id="bu-burgundy" x1="0" y1="0" x2="1" y2="1">
          <stop stopColor="#7A2637" />
          <stop offset="1" stopColor="#4D1020" />
        </linearGradient>
      </defs>
      <rect x="4" y="4" width="92" height="92" rx="29" fill="url(#bu-burgundy)" />
      <path d="M26 30 L50 17 L74 30 L74 57 L50 78 L26 57 Z" fill="url(#bu-gold)" />
      <path
        d="M34 40 L50 31 L66 40 L66 53 L50 67 L34 53 Z"
        fill="none"
        stroke="#641B2B"
        strokeWidth="3.5"
        strokeLinejoin="round"
      />
      <path
        d="M42 49 L49 56 L61 42"
        fill="none"
        stroke="#FFFDF5"
        strokeWidth="4.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle cx="74" cy="25" r="5" fill="#FFFDF5" />
      <circle cx="26" cy="70" r="4" fill="#FFFDF5" />
    </svg>
  );
};
