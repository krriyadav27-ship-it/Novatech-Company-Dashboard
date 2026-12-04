import React from 'react';

export const NovaLogo: React.FC<{ size?: number; className?: string }> = ({ size = 38, className = '' }) => {
  return (
    <div className={`relative flex items-center justify-center shrink-0 ${className}`} style={{ width: size, height: size }}>
      <svg
        width={size}
        height={size}
        viewBox="0 0 44 44"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="drop-shadow-[0_4px_12px_rgba(110,68,255,0.4)]"
      >
        <defs>
          {/* Main left ribbon gradient */}
          <linearGradient id="nGrad1" x1="6" y1="4" x2="20" y2="40" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#7952FF" />
            <stop offset="100%" stopColor="#4F3DF5" />
          </linearGradient>

          {/* Diagonal ribbon gradient */}
          <linearGradient id="nGrad2" x1="10" y1="8" x2="34" y2="36" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#9B66FF" />
            <stop offset="50%" stopColor="#6C47FF" />
            <stop offset="100%" stopColor="#3B82F6" />
          </linearGradient>

          {/* Right vertical ribbon gradient */}
          <linearGradient id="nGrad3" x1="26" y1="4" x2="40" y2="40" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#60A5FA" />
            <stop offset="100%" stopColor="#4F3DF5" />
          </linearGradient>

          {/* Top fold highlight */}
          <linearGradient id="nHighlight" x1="12" y1="4" x2="30" y2="16" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#C4B5FD" stopOpacity="0.8" />
            <stop offset="100%" stopColor="#818CF8" stopOpacity="0.1" />
          </linearGradient>
        </defs>

        {/* Left vertical pillar / ribbon */}
        <path
          d="M8 38V12C8 7.58172 11.5817 4 16 4C18.2 4 20 5.8 20 8V32C20 35.3137 17.3137 38 14 38H8Z"
          fill="url(#nGrad1)"
        />

        {/* Dynamic diagonal folded slash */}
        <path
          d="M13 6L31 35C32.4 37.2 35.5 37.7 37.5 36.2C38.5 35.4 39 34.2 39 33V8C39 5.79086 37.2091 4 35 4H33C31.5 4 30.2 4.9 29.6 6.3L13 6Z"
          fill="url(#nGrad2)"
        />

        {/* Right vertical pillar */}
        <path
          d="M26 38V14C26 10.6863 28.6863 8 32 8H35C37.2091 8 39 9.79086 39 12V36C39 39.3137 36.3137 42 33 42C29.134 42 26 38.866 26 35V38Z"
          fill="url(#nGrad3)"
        />

        {/* Subtle glossy 3D curve overlay */}
        <path
          d="M10 16C13 10 18 6 24 5C20 8 16 12 14 18L10 16Z"
          fill="url(#nHighlight)"
        />
      </svg>
    </div>
  );
};
