interface AstrolabeWheelProps {
  className?: string;
}

const DEGREE_TICKS = Array.from({ length: 36 }, (_, i) => i * 10);
const CARDINAL_ANGLES = [0, 45, 90, 135, 180, 225, 270, 315];

export function AstrolabeWheel({ className = "" }: AstrolabeWheelProps) {
  return (
    <svg
      viewBox="0 0 600 600"
      fill="none"
      aria-hidden="true"
      className={`animate-astrolabe-slow select-none opacity-20 ${className}`}
    >
      {/* Outer celestial rings */}
      <circle
        cx="300"
        cy="300"
        r="282"
        stroke="#f7dcb8"
        strokeWidth="0.9"
        strokeDasharray="2 6"
      />
      <circle cx="300" cy="300" r="264" stroke="#f7dcb8" strokeWidth="1" />
      <circle cx="300" cy="300" r="228" stroke="#f7dcb8" strokeWidth="0.75" />
      <circle
        cx="300"
        cy="300"
        r="192"
        stroke="#b83226"
        strokeWidth="1.1"
        strokeDasharray="8 6"
      />
      <circle cx="300" cy="300" r="144" stroke="#f7dcb8" strokeWidth="0.85" />
      <circle cx="300" cy="300" r="76" stroke="#b83226" strokeWidth="0.9" />
      <circle cx="300" cy="300" r="18" stroke="#f7dcb8" strokeWidth="1" />

      {/* Degree calibration ticks */}
      {DEGREE_TICKS.map((deg) => {
        const rad = (deg * Math.PI) / 180;
        const inner = deg % 30 === 0 ? 246 : 256;
        const outer = 264;
        const x1 = (300 + Math.cos(rad) * inner).toFixed(2);
        const y1 = (300 + Math.sin(rad) * inner).toFixed(2);
        const x2 = (300 + Math.cos(rad) * outer).toFixed(2);
        const y2 = (300 + Math.sin(rad) * outer).toFixed(2);
        return (
          <line
            key={deg}
            x1={x1}
            y1={y1}
            x2={x2}
            y2={y2}
            stroke={deg % 90 === 0 ? "#b83226" : "#f7dcb8"}
            strokeWidth={deg % 30 === 0 ? "1.1" : "0.65"}
          />
        );
      })}

      {/* Octagram sacred geometry squares */}
      <rect
        x="164"
        y="164"
        width="272"
        height="272"
        stroke="#f7dcb8"
        strokeWidth="0.8"
      />
      <rect
        x="164"
        y="164"
        width="272"
        height="272"
        transform="rotate(45 300 300)"
        stroke="#f7dcb8"
        strokeWidth="0.8"
      />

      {/* Cardinal & intercardinal axes */}
      {CARDINAL_ANGLES.map((deg) => {
        const rad = (deg * Math.PI) / 180;
        const x1 = (300 + Math.cos(rad) * 32).toFixed(2);
        const y1 = (300 + Math.sin(rad) * 32).toFixed(2);
        const x2 = (300 + Math.cos(rad) * 228).toFixed(2);
        const y2 = (300 + Math.sin(rad) * 228).toFixed(2);
        const dotX = (300 + Math.cos(rad) * 228).toFixed(2);
        const dotY = (300 + Math.sin(rad) * 228).toFixed(2);
        return (
          <g key={deg}>
            <line
              x1={x1}
              y1={y1}
              x2={x2}
              y2={y2}
              stroke="#f7dcb8"
              strokeWidth="0.6"
              strokeDasharray={deg % 90 === 0 ? undefined : "3 5"}
            />
            <circle
              cx={dotX}
              cy={dotY}
              r={deg % 90 === 0 ? "3.5" : "2.2"}
              fill={deg % 90 === 0 ? "#b83226" : "#f7dcb8"}
            />
          </g>
        );
      })}
    </svg>
  );
}
