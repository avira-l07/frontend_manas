import React from 'react';

interface ManasLogoProps {
  className?: string;
  showText?: boolean;
  size?: 'sm' | 'md' | 'lg';
}

export const ManasLogo: React.FC<ManasLogoProps> = ({
  className = '',
  showText = true,
  size = 'md',
}) => {
  // Height sizing
  const heightClass = size === 'sm' ? 'h-8' : size === 'lg' ? 'h-16' : 'h-12';

  return (
    <div className={`inline-flex items-center gap-3 ${className}`}>
      {/* Manas Advertising Transparent Vector Emblem */}
      <svg
        viewBox="0 0 450 320"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className={`${heightClass} w-auto drop-shadow-[0_0_12px_rgba(56,189,248,0.5)]`}
      >
        <defs>
          <linearGradient id="cyanGrad1" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#00bfff" />
            <stop offset="100%" stopColor="#0284c7" />
          </linearGradient>
          <linearGradient id="cyanGrad2" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#38bdf8" />
            <stop offset="100%" stopColor="#0369a1" />
          </linearGradient>
          <linearGradient id="cyanGrad3" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#7dd3fc" />
            <stop offset="100%" stopColor="#0284c7" />
          </linearGradient>
        </defs>

        {/* Right Side Segments */}
        <g id="right-wing">
          {/* Segment 1 (Innermost Right) */}
          <path
            d="M 225,20 L 268,75 L 225,200 L 225,20 Z"
            fill="url(#cyanGrad1)"
          />
          {/* Segment 2 */}
          <path
            d="M 225,20 L 315,115 L 242,192 L 225,20 Z"
            fill="url(#cyanGrad2)"
          />
          {/* Segment 3 */}
          <path
            d="M 225,20 L 358,160 L 272,192 L 225,20 Z"
            fill="url(#cyanGrad3)"
          />
          {/* Segment 4 */}
          <path
            d="M 225,20 L 388,208 L 318,198 L 225,20 Z"
            fill="url(#cyanGrad1)"
          />
          {/* Segment 5 (Outer Tip Right) */}
          <path
            d="M 225,20 L 418,245 L 362,205 L 225,20 Z"
            fill="url(#cyanGrad2)"
          />
        </g>

        {/* Left Side Segments (Mirrored) */}
        <g id="left-wing">
          {/* Segment 1 (Innermost Left) */}
          <path
            d="M 225,20 L 182,75 L 225,200 L 225,20 Z"
            fill="url(#cyanGrad1)"
          />
          {/* Segment 2 */}
          <path
            d="M 225,20 L 135,115 L 208,192 L 225,20 Z"
            fill="url(#cyanGrad2)"
          />
          {/* Segment 3 */}
          <path
            d="M 225,20 L 92,160 L 178,192 L 225,20 Z"
            fill="url(#cyanGrad3)"
          />
          {/* Segment 4 */}
          <path
            d="M 225,20 L 62,208 L 132,198 L 225,20 Z"
            fill="url(#cyanGrad1)"
          />
          {/* Segment 5 (Outer Tip Left) */}
          <path
            d="M 225,20 L 32,245 L 88,205 L 225,20 Z"
            fill="url(#cyanGrad2)"
          />
        </g>

        {/* Gaps / Segment Dividers Overlay for Crisp Geometric Ray Lines */}
        <g stroke="#000000" strokeWidth="4" strokeLinejoin="round">
          <line x1="225" y1="20" x2="225" y2="200" />
          <line x1="225" y1="20" x2="268" y2="75" />
          <line x1="225" y1="20" x2="315" y2="115" />
          <line x1="225" y1="20" x2="358" y2="160" />
          <line x1="225" y1="20" x2="388" y2="208" />

          <line x1="225" y1="20" x2="182" y2="75" />
          <line x1="225" y1="20" x2="135" y2="115" />
          <line x1="225" y1="20" x2="92" y2="160" />
          <line x1="225" y1="20" x2="62" y2="208" />

          {/* Bottom Arch Boundary */}
          <path d="M 32,245 L 88,205 L 132,198 L 178,192 L 208,192 L 225,200 L 242,192 L 272,192 L 318,198 L 362,205 L 418,245" fill="none" stroke="#000000" strokeWidth="5" />
        </g>

        {/* Cursive Stylized Text below emblem if rendered in SVG */}
        {showText && (
          <text
            x="225"
            y="300"
            textAnchor="middle"
            fill="#38bdf8"
            fontSize="44"
            fontFamily="'Brush Script MT', 'Pacifico', 'Caveat', cursive, sans-serif"
            fontStyle="italic"
            fontWeight="bold"
            letterSpacing="1"
          >
            Manas Advertising
          </text>
        )}
      </svg>
    </div>
  );
};
