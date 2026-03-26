import React from 'react';

const Logo = ({ size = 36, showText = true, className = '' }) => {
  return (
    <div className={`logo-lockup ${className}`} style={{ display: 'flex', alignItems: 'center', gap: '10px', textDecoration: 'none' }}>
      {/* SVG Logomark */}
      <svg
        width={size}
        height={size}
        viewBox="0 0 48 48"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-label="Scenoxis Logo"
      >
        <defs>
          <linearGradient id="elecGrad" x1="0" y1="0" x2="48" y2="48" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#00F5D4" />
            <stop offset="60%" stopColor="#00C9A7" />
            <stop offset="100%" stopColor="#C084FC" />
          </linearGradient>
          <linearGradient id="glowGrad" x1="0" y1="0" x2="48" y2="48" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#00F5D4" stopOpacity="0.3" />
            <stop offset="100%" stopColor="#C084FC" stopOpacity="0" />
          </linearGradient>
          <filter id="glow" x="-30%" y="-30%" width="160%" height="160%">
            <feGaussianBlur stdDeviation="2.5" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>

        {/* Outer hexagon ring */}
        <path
          d="M24 3 L42 13.5 L42 34.5 L24 45 L6 34.5 L6 13.5 Z"
          stroke="url(#elecGrad)"
          strokeWidth="1.5"
          fill="none"
          opacity="0.5"
        />

        {/* Inner active hexagon */}
        <path
          d="M24 9 L37 16.5 L37 31.5 L24 39 L11 31.5 L11 16.5 Z"
          fill="url(#glowGrad)"
          stroke="url(#elecGrad)"
          strokeWidth="1"
          opacity="0.8"
        />

        {/* S-path lightning bolt */}
        <path
          d="M21 14 L27 14 L22 23 L27 23 L21 34 L22 26 L17 26 Z"
          fill="url(#elecGrad)"
          filter="url(#glow)"
        />

        {/* Corner dots */}
        <circle cx="24" cy="3"  r="1.5" fill="#00F5D4" opacity="0.7" />
        <circle cx="42" cy="13.5" r="1.5" fill="#00F5D4" opacity="0.7" />
        <circle cx="42" cy="34.5" r="1.5" fill="#C084FC" opacity="0.7" />
        <circle cx="24" cy="45" r="1.5" fill="#C084FC" opacity="0.7" />
        <circle cx="6"  cy="34.5" r="1.5" fill="#C084FC" opacity="0.7" />
        <circle cx="6"  cy="13.5" r="1.5" fill="#00F5D4" opacity="0.7" />
      </svg>

      {/* Wordmark */}
      {showText && (
        <span
          style={{
            fontFamily: "'Syne', sans-serif",
            fontWeight: 800,
            fontSize: `${size * 0.5}px`,
            letterSpacing: '-0.02em',
            background: 'linear-gradient(135deg, #F0F0FF 0%, #8888A8 100%)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
            backgroundClip: 'text',
            lineHeight: 1,
          }}
        >
          scenox<span style={{ WebkitTextFillColor: '#00F5D4', color: '#00F5D4' }}>is</span>
        </span>
      )}
    </div>
  );
};

export default Logo;
