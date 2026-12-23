"use client";

import { useId } from "react";

export function FestiveHat() {
  const uid = useId().replace(/:/g, "");
  const velvet = `hat-velvet-${uid}`;
  const fold = `hat-fold-${uid}`;
  const fur = `hat-fur-${uid}`;
  const gold = `hat-gold-${uid}`;
  const shade = `hat-shade-${uid}`;

  return (
    <span className="festive-hat" aria-hidden="true">
      <svg viewBox="0 0 104 78" focusable="false">
        <defs>
          <linearGradient id={velvet} x1="12%" y1="4%" x2="88%" y2="100%">
            <stop offset="0%" stopColor="#f07a82" />
            <stop offset="28%" stopColor="#d1263b" />
            <stop offset="68%" stopColor="#a4162c" />
            <stop offset="100%" stopColor="#6d0d1c" />
          </linearGradient>
          <linearGradient id={fold} x1="8%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#e03a4c" />
            <stop offset="100%" stopColor="#5c0c1a" />
          </linearGradient>
          <linearGradient id={fur} x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#ffffff" />
            <stop offset="48%" stopColor="#f3f6fb" />
            <stop offset="100%" stopColor="#cfdcea" />
          </linearGradient>
          <linearGradient id={gold} x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#8d6a12" />
            <stop offset="42%" stopColor="#f3d784" />
            <stop offset="100%" stopColor="#9a7420" />
          </linearGradient>
          <filter id={shade} x="-24%" y="-24%" width="148%" height="148%">
            <feDropShadow dx="0" dy="1.6" stdDeviation="1.3" floodColor="#2a0810" floodOpacity="0.34" />
          </filter>
        </defs>
        <g filter={`url(#${shade})`}>
          <path
            d="M16 52 C18 30 32 12 54 15 C60 16 62 22 58 28 C48 24 36 30 30 42 C26 50 22 54 16 52 Z"
            fill={`url(#${velvet})`}
          />
          <path
            d="M50 18 C66 6 88 14 92 30 C80 22 68 27 60 38 C58 30 56 22 50 18 Z"
            fill={`url(#${fold})`}
          />
          <path
            d="M28 26 C38 18 48 20 56 30"
            fill="none"
            stroke="rgba(255,255,255,0.46)"
            strokeWidth="2.2"
            strokeLinecap="round"
          />
          <path
            d="M22 34 C30 28 38 32 42 40"
            fill="none"
            stroke="rgba(255,214,160,0.28)"
            strokeWidth="1.2"
            strokeLinecap="round"
          />
          <path
            d="M18 50 C30 44 54 44 64 51 C54 56 30 56 18 52 Z"
            fill={`url(#${gold})`}
          />
          <path
            d="M22 51.5 C34 48 50 48 60 52"
            fill="none"
            stroke="rgba(255,244,210,0.55)"
            strokeWidth="1"
          />
          <ellipse cx="36" cy="56.5" rx="28" ry="11" fill={`url(#${fur})`} />
          <ellipse cx="36" cy="53.2" rx="24.5" ry="5.2" fill="#ffffff" />
          <ellipse cx="18" cy="56" rx="5.4" ry="4.2" fill="#f7f9fc" />
          <ellipse cx="28" cy="60.4" rx="6.2" ry="3.6" fill="#eef3f8" />
          <ellipse cx="42" cy="61.2" rx="6.4" ry="3.4" fill="#f8fbff" />
          <ellipse cx="54" cy="58.6" rx="5.6" ry="3.8" fill="#e8eef6" />
          <circle cx="88.5" cy="26.5" r="9.2" fill={`url(#${fur})`} />
          <circle cx="86.2" cy="23.6" r="2.6" fill="rgba(255,255,255,0.86)" />
          <circle cx="91.6" cy="29.2" r="1.5" fill="rgba(214,226,240,0.9)" />
        </g>
      </svg>
    </span>
  );
}
