import React from 'react';

export const RocketIllustration: React.FC<{ size?: number; className?: string }> = ({ size = 68, className = '' }) => {
  return (
    <div className={`relative flex items-center justify-center ${className}`} style={{ width: size, height: size }}>
      <svg
        width={size}
        height={size}
        viewBox="0 0 100 100"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="filter drop-shadow-[0_8px_16px_rgba(59,130,246,0.35)]"
      >
        <defs>
          <linearGradient id="rocketBody" x1="30" y1="20" x2="70" y2="60" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#FFFFFF" />
            <stop offset="45%" stopColor="#E0E7FF" />
            <stop offset="100%" stopColor="#93C5FD" />
          </linearGradient>

          <linearGradient id="rocketNose" x1="55" y1="15" x2="75" y2="35" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#3B82F6" />
            <stop offset="100%" stopColor="#1D4ED8" />
          </linearGradient>

          <linearGradient id="rocketFin" x1="25" y1="45" x2="45" y2="70" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#60A5FA" />
            <stop offset="100%" stopColor="#2563EB" />
          </linearGradient>

          <linearGradient id="flameGrad" x1="25" y1="75" x2="15" y2="88" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#F59E0B" />
            <stop offset="50%" stopColor="#EF4444" />
            <stop offset="100%" stopColor="#FDE047" />
          </linearGradient>

          <radialGradient id="thrusterGlow" cx="26" cy="74" r="14" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#FDE047" stopOpacity="0.9" />
            <stop offset="100%" stopColor="#EF4444" stopOpacity="0" />
          </radialGradient>
        </defs>

        {/* Thruster exhaust flames & blast */}
        <circle cx="26" cy="74" r="14" fill="url(#thrusterGlow)" />
        <path
          d="M32 68L12 88C15 78 20 73 24 72L32 68Z"
          fill="url(#flameGrad)"
        />
        <path
          d="M28 72L16 92C22 84 26 80 27 75L28 72Z"
          fill="#FEF08A"
        />

        {/* Left / Bottom fin */}
        <path
          d="M30 50L18 64C16 68 20 74 26 73L42 67L30 50Z"
          fill="url(#rocketFin)"
        />

        {/* Right / Top fin */}
        <path
          d="M50 30L64 18C68 16 74 20 73 26L67 42L50 30Z"
          fill="url(#rocketFin)"
        />

        {/* Main rocket body hull */}
        <path
          d="M74 26C60 18 42 28 32 42C26 50 25 61 27 67C33 69 44 68 52 62C66 52 76 34 74 26Z"
          fill="url(#rocketBody)"
        />

        {/* Nose cone tip */}
        <path
          d="M74 26C72 23 68 20 64 21C65 24 67 29 69 32C72 31 74 28 74 26Z"
          fill="url(#rocketNose)"
        />

        {/* Window portal (circular glass) */}
        <circle cx="50" cy="44" r="7.5" fill="#1E293B" stroke="#93C5FD" strokeWidth="2" />
        <circle cx="50" cy="44" r="5" fill="#38BDF8" />
        <circle cx="48" cy="42" r="1.8" fill="#FFFFFF" />

        {/* Center dorsal fin */}
        <path
          d="M38 56L42 64L48 58L44 50L38 56Z"
          fill="#1D4ED8"
        />

        {/* Small sparkle stars */}
        <circle cx="78" cy="18" r="1.5" fill="#FDE047" />
        <path d="M82 26L83 29L86 30L83 31L82 34L81 31L78 30L81 29L82 26Z" fill="#FBBF24" />
        <path d="M18 42L19 44L21 45L19 46L18 48L17 46L15 45L17 44L18 42Z" fill="#93C5FD" />
      </svg>
    </div>
  );
};
