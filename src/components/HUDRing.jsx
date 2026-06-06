/* ═══════════════════════════════════════════════════════════
   J.A.R.V.I.S. HUD RING — Rotating Arc Reactor SVG Component
   ═══════════════════════════════════════════════════════════ */

import { motion } from 'framer-motion';

export const HUDRing = ({ active = false, listening = false }) => {
  const cx = 140, cy = 140, r = 140;

  const ringData = [
    { r: 125, strokeW: 1.5, dur: 8, ccw: false, dash: '12 6', color: '#00C8FF' },
    { r: 108, strokeW: 1,   dur: 5, ccw: true,  dash: '4 8',  color: '#00A8DD' },
    { r: 92,  strokeW: 2,   dur: 12, ccw: false, dash: '20 4', color: '#006699' },
    { r: 76,  strokeW: 1,   dur: 3,  ccw: true,  dash: '2 10', color: '#00C8FF' },
  ];

  return (
    <div style={{ position: 'relative', width: 280, height: 280, flexShrink: 0 }}>
      <svg viewBox="0 0 280 280" style={{ position: 'absolute', inset: 0 }}>
        <defs>
          <radialGradient id="ringCenter" cx="50%" cy="50%">
            <stop offset="0%" stopColor="#00C8FF" stopOpacity="0.3" />
            <stop offset="100%" stopColor="transparent" />
          </radialGradient>
          <filter id="ringGlow">
            <feGaussianBlur stdDeviation="3" result="blur" />
            <feComposite in="SourceGraphic" in2="blur" operator="over" />
          </filter>
        </defs>

        {/* Outer tick marks */}
        {Array.from({ length: 36 }).map((_, i) => {
          const angle = (i * 10 * Math.PI) / 180;
          const inner = i % 3 === 0 ? 128 : 131;
          return (
            <line
              key={i}
              x1={cx + inner * Math.cos(angle)}
              y1={cy + inner * Math.sin(angle)}
              x2={cx + 135 * Math.cos(angle)}
              y2={cy + 135 * Math.sin(angle)}
              stroke="#00C8FF"
              strokeWidth={i % 9 === 0 ? 1.5 : 0.5}
              opacity={i % 9 === 0 ? 0.7 : 0.25}
            />
          );
        })}

        {/* Concentric rotating rings */}
        {ringData.map((ring, i) => (
          <motion.circle
            key={i}
            cx={cx} cy={cy} r={ring.r}
            fill="none"
            stroke={ring.color}
            strokeWidth={ring.strokeW}
            strokeDasharray={ring.dash}
            opacity={active ? 0.85 : 0.45}
            filter="url(#ringGlow)"
            animate={{ rotate: ring.ccw ? -360 : 360 }}
            transition={{ duration: ring.dur, repeat: Infinity, ease: 'linear' }}
            style={{ transformOrigin: `${cx}px ${cy}px` }}
          />
        ))}

        {/* Active arc (pulses when streaming) */}
        {active && (
          <motion.circle
            cx={cx} cy={cy} r={115}
            fill="none"
            stroke="#00C8FF"
            strokeWidth={3}
            strokeDasharray="60 220"
            filter="url(#ringGlow)"
            animate={{ rotate: 360, strokeDashoffset: [0, -280] }}
            transition={{ rotate: { duration: 2, repeat: Infinity, ease: 'linear' }, strokeDashoffset: { duration: 1.5, repeat: Infinity, ease: 'easeInOut' } }}
            style={{ transformOrigin: `${cx}px ${cy}px` }}
          />
        )}

        {/* Listening indicator rings */}
        {listening && [90, 100, 110].map((radius, i) => (
          <motion.circle
            key={`listen-${i}`}
            cx={cx} cy={cy} r={radius}
            fill="none"
            stroke="#FF2D55"
            strokeWidth={1}
            animate={{ opacity: [0.8, 0.2, 0.8], r: [radius, radius + 5, radius] }}
            transition={{ duration: 1.2, delay: i * 0.2, repeat: Infinity }}
          />
        ))}

        {/* Center glow */}
        <circle cx={cx} cy={cy} r="55" fill="url(#ringCenter)">
          <animate attributeName="opacity" values="0.4;0.8;0.4" dur="2s" repeatCount="indefinite" />
        </circle>

        {/* Center arc reactor hexagon */}
        <polygon
          points="140,115 160,127 160,152 140,165 120,152 120,127"
          fill="none"
          stroke="#00C8FF"
          strokeWidth="1"
          opacity="0.6"
        />
        <polygon
          points="140,122 155,131 155,149 140,158 125,149 125,131"
          fill="rgba(0,200,255,0.08)"
          stroke="#00C8FF"
          strokeWidth="0.5"
          opacity="0.8"
        />

        {/* Center dot */}
        <circle cx={cx} cy={cy} r="8" fill="#00C8FF">
          <animate attributeName="opacity" values="1;0.5;1" dur="2s" repeatCount="indefinite" />
          <animate attributeName="r" values="8;11;8" dur="2s" repeatCount="indefinite" />
        </circle>

        {/* Data labels around ring */}
        {[
          { angle: -90, label: 'SYS', val: 'ONLINE' },
          { angle: 0,   label: 'NET', val: 'ACTIVE' },
          { angle: 90,  label: 'MEM', val: 'STABLE' },
          { angle: 180, label: 'AI',  val: 'GROQ' },
        ].map(({ angle, label, val }) => {
          const rad = (angle * Math.PI) / 180;
          const lx = cx + 148 * Math.cos(rad);
          const ly = cy + 148 * Math.sin(rad);
          return (
            <g key={label} transform={`translate(${lx}, ${ly})`}>
              <text
                textAnchor="middle"
                dominantBaseline="middle"
                fontSize="7"
                fill="#00C8FF"
                opacity="0.5"
                fontFamily="JetBrains Mono, monospace"
                y="-6"
              >{label}</text>
              <text
                textAnchor="middle"
                dominantBaseline="middle"
                fontSize="6"
                fill="#00FF88"
                fontFamily="JetBrains Mono, monospace"
                y="4"
              >{val}</text>
            </g>
          );
        })}
      </svg>

      {/* Outer glow pulse when active */}
      {active && (
        <motion.div
          animate={{ opacity: [0.15, 0.35, 0.15] }}
          transition={{ duration: 1.5, repeat: Infinity }}
          style={{
            position: 'absolute', inset: -20,
            borderRadius: '50%',
            background: 'radial-gradient(circle, #00C8FF22 0%, transparent 70%)',
            pointerEvents: 'none',
          }}
        />
      )}
    </div>
  );
};
