import React from 'react';

interface BrandMarkProps {
  className?: string;
  inverted?: boolean;
}

export const BrandMark: React.FC<BrandMarkProps> = ({ className = 'w-9 h-9', inverted = false }) => {
  return (
    <div
      className={`${className} rounded-full flex items-center justify-center shrink-0 ${
        inverted
          ? 'bg-white/15 border border-white/25 text-[#8dfa9d]'
          : 'bg-primary text-on-primary shadow-sm'
      }`}
      aria-hidden="true"
    >
      <svg
        viewBox="0 0 32 32"
        className="w-[62%] h-[62%]"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <path
          d="M16 26V13"
          stroke="currentColor"
          strokeWidth="2.4"
          strokeLinecap="round"
        />
        <path
          d="M16 18C11.2 18 7.5 14.5 7 9.5C12 9.5 15.6 13.1 16 18Z"
          fill="currentColor"
        />
        <path
          d="M16 15C20.8 15 24.5 11.5 25 6.5C20 6.5 16.4 10.1 16 15Z"
          fill={inverted ? '#fdc75a' : '#fdc75a'}
        />
        <circle cx="16" cy="7.5" r="2" fill={inverted ? '#ffffff' : '#f7fff2'} />
      </svg>
    </div>
  );
};
