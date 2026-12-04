import React from 'react';

interface GoldenArchesProps {
  className?: string;
}

export const GoldenArches: React.FC<GoldenArchesProps> = ({ className = 'w-8 h-7' }) => (
  <svg
    viewBox="0 0 100 84"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    aria-hidden="true"
  >
    <path
      d="M7.5 84C7.5 39.2 18.2 4 31.5 4C41.8 4 47.6 25.1 50 47.5C52.4 25.1 58.2 4 68.5 4C81.8 4 92.5 39.2 92.5 84H80.8C80.8 45.6 74.6 15.8 68.5 15.8C62.2 15.8 55.8 43.2 55.8 78.5H44.2C44.2 43.2 37.8 15.8 31.5 15.8C25.4 15.8 19.2 45.6 19.2 84H7.5Z"
      fill="#FFC72C"
    />
  </svg>
);
