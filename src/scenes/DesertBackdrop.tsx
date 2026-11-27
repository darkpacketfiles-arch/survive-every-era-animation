import React from "react";
import { AbsoluteFill } from "remotion";

/** Sample backdrop (Egypt). Make a new backdrop file for each era. */
export const DesertBackdrop: React.FC = () => (
  <AbsoluteFill>
    <svg viewBox="0 0 1600 900" width="100%" height="100%" preserveAspectRatio="xMidYMid slice">
      <defs>
        <linearGradient id="sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#f6d9a6" />
          <stop offset="1" stopColor="#f9efd9" />
        </linearGradient>
      </defs>
      <rect width="1600" height="900" fill="url(#sky)" />
      <circle cx="1260" cy="210" r="90" fill="#fbe2a0" />
      <circle cx="1260" cy="210" r="62" fill="#f7c96a" />
      <path d="M0 640 Q220 520 430 600 T880 590 T1300 560 T1600 600 V900 H0Z" fill="#d9b98a" />
      <path d="M1040 610 L1170 450 L1300 610Z M1250 610 L1340 500 L1430 610Z" fill="#c89f6a" />
      <path d="M1170 450 L1300 610 L1210 610Z M1340 500 L1430 610 L1370 610Z" fill="#b58b58" />
      <path d="M0 720 Q400 680 800 712 T1600 700 V900 H0Z" fill="#cfa772" />
      <rect y="800" width="1600" height="100" fill="#b98f5c" />
    </svg>
  </AbsoluteFill>
);
