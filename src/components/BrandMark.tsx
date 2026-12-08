import { useId } from 'react';

interface BrandMarkProps {
  size?: 'sm' | 'md' | 'lg';
}

export function BrandMark({ size = 'md' }: BrandMarkProps) {
  const uid = useId().replace(/:/g, '');
  const sphereGradId = `lp-sphere-${uid}`;
  const specGradId = `lp-spec-${uid}`;
  const ringGradId = `lp-ring-${uid}`;

  const px = size === 'lg' ? 56 : size === 'sm' ? 30 : 38;

  return (
    <span
      className={`lp-orb-mark lp-orb-mark--${size}`}
      aria-hidden="true"
    >
      <svg
        width={px}
        height={px}
        viewBox="0 0 48 48"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <radialGradient
            id={sphereGradId}
            cx="32%"
            cy="28%"
            r="72%"
            fx="32%"
            fy="28%"
          >
            <stop offset="0%" stopColor="#FFF7F2" />
            <stop offset="28%" stopColor="#F4C7B8" />
            <stop offset="68%" stopColor="#DE9185" />
            <stop offset="100%" stopColor="#C47882" />
          </radialGradient>
          <linearGradient id={specGradId} x1="15%" y1="10%" x2="85%" y2="90%">
            <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.72" />
            <stop offset="55%" stopColor="#E7DFF0" stopOpacity="0.18" />
            <stop offset="100%" stopColor="#DCEEF2" stopOpacity="0.35" />
          </linearGradient>
          <linearGradient id={ringGradId} x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.85" />
            <stop offset="50%" stopColor="#F1C1B2" stopOpacity="0.45" />
            <stop offset="100%" stopColor="#E7DFF0" stopOpacity="0.7" />
          </linearGradient>
        </defs>

        <circle
          cx="24"
          cy="24"
          r="21"
          stroke={`url(#${ringGradId})`}
          strokeWidth="1.2"
          fill="rgba(255,253,252,0.35)"
        />
        <circle cx="24" cy="24" r="15.5" fill={`url(#${sphereGradId})`} />
        <ellipse
          cx="19.5"
          cy="18"
          rx="6.5"
          ry="4"
          transform="rotate(-24 19.5 18)"
          fill={`url(#${specGradId})`}
        />
      </svg>
    </span>
  );
}
