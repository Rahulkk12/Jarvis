/* ═══════════════════════════════════════════════════════════
   J.A.R.V.I.S. BOOT SEQUENCE — Mark 45 Helmet (Accurate)
   Gold/bronze body · Red forehead panels · Angular scowl eyes
   Reference: Iron Man Mark XLV helmet
   ═══════════════════════════════════════════════════════════ */

import { motion, AnimatePresence } from 'framer-motion';
import { useState, useEffect } from 'react';

const BOOT_LINES = [
  '> J.A.R.V.I.S. v3.0 — Mark XLV Protocol',
  '> Arc reactor output: 3 gigajoules/sec ⚡',
  '> Neural interface: SYNCHRONIZED',
  '> Stark uplink: ACTIVE · ENCRYPTED',
  '> Threat assessment: SCANNING...',
  '> Voice synthesis: ONLINE',
  '> Memory banks: FULLY RESTORED',
  '> Repulsor systems: CHARGED',
  '> All systems: NOMINAL ✓',
  '',
  '  Good evening, Sir. Mark 45 standing by.',
];

// ────────────────────────────────────────────────────────────
//  Mark 45 Helmet SVG
//  viewport 220 × 260, center x=110
// ────────────────────────────────────────────────────────────
const Mark45 = ({ phase }) => {
  const open = phase !== 'closed';

  return (
    <svg
      viewBox="0 0 220 260"
      style={{
        width: '100%',
        height: '100%',
        filter: [
          'drop-shadow(0 0 18px rgba(180,110,0,0.7))',
          'drop-shadow(0 0 50px rgba(140,80,0,0.35))',
          open ? 'drop-shadow(0 0 30px rgba(0,180,255,0.3))' : '',
        ].join(' '),
        overflow: 'visible',
      }}
    >
      <defs>
        {/* ── Gradients ───────────────────────────────────── */}

        {/* Main gold — warm metallic */}
        <radialGradient id="mk45Gold" cx="45%" cy="35%" r="65%">
          <stop offset="0%"   stopColor="#F5D060" />
          <stop offset="20%"  stopColor="#E8A820" />
          <stop offset="50%"  stopColor="#C87C08" />
          <stop offset="80%"  stopColor="#8B5200" />
          <stop offset="100%" stopColor="#5A3400" />
        </radialGradient>

        {/* Faceplate center highlight */}
        <linearGradient id="mk45Face" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%"   stopColor="#F0C840" />
          <stop offset="30%"  stopColor="#D49010" />
          <stop offset="60%"  stopColor="#B87408" />
          <stop offset="100%" stopColor="#7A4C00" />
        </linearGradient>

        {/* Forehead dome */}
        <radialGradient id="mk45Dome" cx="50%" cy="30%" r="70%">
          <stop offset="0%"   stopColor="#FFE070" />
          <stop offset="40%"  stopColor="#D49818" />
          <stop offset="100%" stopColor="#7A5000" />
        </radialGradient>

        {/* Red side panels */}
        <linearGradient id="mk45Red" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%"   stopColor="#CC1800" />
          <stop offset="50%"  stopColor="#991000" />
          <stop offset="100%" stopColor="#620800" />
        </linearGradient>

        {/* Red chin */}
        <radialGradient id="mk45Chin" cx="50%" cy="30%" r="70%">
          <stop offset="0%"   stopColor="#DD2000" />
          <stop offset="60%"  stopColor="#991000" />
          <stop offset="100%" stopColor="#5A0800" />
        </radialGradient>

        {/* Dark side temple */}
        <linearGradient id="mk45Temple" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%"   stopColor="#3A2000" />
          <stop offset="100%" stopColor="#6B4400" />
        </linearGradient>

        {/* Chrome silver accents */}
        <linearGradient id="mk45Chrome" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%"   stopColor="#AABBCC" />
          <stop offset="40%"  stopColor="#DDEEFF" />
          <stop offset="100%" stopColor="#667788" />
        </linearGradient>

        {/* Eye glow — blue-white */}
        <radialGradient id="mk45Eye" cx="50%" cy="50%" r="50%">
          <stop offset="0%"   stopColor="#FFFFFF" stopOpacity="1" />
          <stop offset="25%"  stopColor="#C0E8FF" stopOpacity="1" />
          <stop offset="60%"  stopColor="#40AAFF" stopOpacity="1" />
          <stop offset="100%" stopColor="#0055CC" stopOpacity="0.8" />
        </radialGradient>

        {/* Eye bloom glow filter */}
        <filter id="eyeBloom" x="-50%" y="-50%" width="200%" height="200%">
          <feGaussianBlur stdDeviation="4" result="blur" />
          <feComposite in="SourceGraphic" in2="blur" operator="over" />
        </filter>

        {/* Soft glow filter for red panels */}
        <filter id="redGlow">
          <feGaussianBlur stdDeviation="2" result="blur" />
          <feComposite in="SourceGraphic" in2="blur" operator="over" />
        </filter>

        {/* Metal sheen */}
        <filter id="metalSheen">
          <feGaussianBlur stdDeviation="0.8" result="blur" />
          <feComposite in="SourceGraphic" in2="blur" operator="over" />
        </filter>
      </defs>

      {/* ════════════════════════════════════════════════════
          LAYER 1 — Helmet shell (base shape)
          ════════════════════════════════════════════════════ */}
      <path
        d="M110 8
           C 72 8,  30 42,  24 90
           L 18 162
           C 18 196, 44 242, 110 248
           C 176 242, 202 196, 202 162
           L 196 90
           C 190 42, 148 8, 110 8 Z"
        fill="url(#mk45Gold)"
        stroke="#4A2E00"
        strokeWidth="1"
      />

      {/* ════════════════════════════════════════════════════
          LAYER 2 — Dark side temples / cheek recess
          ════════════════════════════════════════════════════ */}
      {/* Left temple */}
      <path
        d="M24 90 L18 162 C18 185, 28 210, 48 228
           L 56 234 C 34 218, 28 194, 30 172 L 32 100 Z"
        fill="url(#mk45Temple)"
        opacity="0.85"
      />
      {/* Right temple */}
      <path
        d="M196 90 L202 162 C202 185, 192 210, 172 228
           L 164 234 C 186 218, 192 194, 190 172 L 188 100 Z"
        fill="url(#mk45Temple)"
        opacity="0.85"
      />

      {/* ════════════════════════════════════════════════════
          LAYER 3 — Gold faceplate (center panel)
          ════════════════════════════════════════════════════ */}
      <path
        d="M54 92
           L 58 82
           C 72 70, 90 64, 110 63
           C 130 64, 148 70, 162 82
           L 166 92
           L 170 162
           C 170 194, 144 232, 110 236
           C 76 232, 50 194, 50 162 Z"
        fill="url(#mk45Face)"
        stroke="#7A5000"
        strokeWidth="0.6"
      />

      {/* ════════════════════════════════════════════════════
          LAYER 4 — Forehead dome (top rounded cap)
          ════════════════════════════════════════════════════ */}
      <path
        d="M110 8
           C 76 8, 46 30, 36 58
           L 44 70 C 56 48, 80 36, 110 34
           C 140 36, 164 48, 176 70
           L 184 58
           C 174 30, 144 8, 110 8 Z"
        fill="url(#mk45Dome)"
        stroke="#5A3800"
        strokeWidth="0.5"
      />

      {/* ════════════════════════════════════════════════════
          LAYER 5 — Red forehead side panels (KEY Mark 45 feature)
          Each side has a pentagonal red panel with angular edges
          ════════════════════════════════════════════════════ */}

      {/* LEFT red forehead panel */}
      <path
        d="M36 58 L44 42 L72 38 L80 52 L80 76 L58 84 Z"
        fill="url(#mk45Red)"
        stroke="#4A0800"
        strokeWidth="0.8"
        filter="url(#redGlow)"
      />
      {/* Left panel highlight edge */}
      <path d="M44 42 L72 38 L80 52" fill="none" stroke="#FF4422" strokeWidth="1" opacity="0.4" />
      {/* Left panel red glow dot */}
      <ellipse cx="60" cy="60" rx="8" ry="6" fill="#FF2200" opacity="0.5">
        <animate attributeName="opacity" values="0.5;0.9;0.5" dur="2s" repeatCount="indefinite" />
      </ellipse>

      {/* RIGHT red forehead panel */}
      <path
        d="M184 58 L176 42 L148 38 L140 52 L140 76 L162 84 Z"
        fill="url(#mk45Red)"
        stroke="#4A0800"
        strokeWidth="0.8"
        filter="url(#redGlow)"
      />
      {/* Right panel highlight edge */}
      <path d="M176 42 L148 38 L140 52" fill="none" stroke="#FF4422" strokeWidth="1" opacity="0.4" />
      {/* Right panel red glow dot */}
      <ellipse cx="160" cy="60" rx="8" ry="6" fill="#FF2200" opacity="0.5">
        <animate attributeName="opacity" values="0.5;0.9;0.5" dur="2s" repeatCount="indefinite" begin="0.3s"/>
      </ellipse>

      {/* ════════════════════════════════════════════════════
          LAYER 6 — Eye brow ridge panels (angled chrome trim)
          ════════════════════════════════════════════════════ */}
      {/* Left brow */}
      <path
        d="M50 96 L54 88 L90 82 L96 88 L90 94 L54 100 Z"
        fill="#6B4400"
        stroke="#3A2000"
        strokeWidth="0.5"
      />
      {/* Left brow chrome edge */}
      <path d="M54 88 L90 82 L96 88" fill="none" stroke="url(#mk45Chrome)" strokeWidth="1.2" opacity="0.7" />

      {/* Right brow */}
      <path
        d="M170 96 L166 88 L130 82 L124 88 L130 94 L166 100 Z"
        fill="#6B4400"
        stroke="#3A2000"
        strokeWidth="0.5"
      />
      {/* Right brow chrome edge */}
      <path d="M166 88 L130 82 L124 88" fill="none" stroke="url(#mk45Chrome)" strokeWidth="1.2" opacity="0.7" />

      {/* ════════════════════════════════════════════════════
          LAYER 7 — Eye sockets (recessed dark area)
          ════════════════════════════════════════════════════ */}
      {/* Left eye socket — angular, slopes up toward nose */}
      <path
        d="M48 106 L62 98 L90 94 L97 100 L90 112 L58 118 Z"
        fill="#0F0500"
        stroke="#3A2000"
        strokeWidth="0.8"
      />
      {/* Right eye socket */}
      <path
        d="M172 106 L158 98 L130 94 L123 100 L130 112 L162 118 Z"
        fill="#0F0500"
        stroke="#3A2000"
        strokeWidth="0.8"
      />

      {/* ════════════════════════════════════════════════════
          LAYER 8 — Eyes (angular glow slits — KEY feature)
          Slopes: outer end lower, inner end higher (scowl)
          ════════════════════════════════════════════════════ */}

      {/* Left eye — CLOSED state (thin dark slit) */}
      {!open && (
        <path
          d="M52 108 L63 101 L88 97 L94 102 L88 109 L60 114 Z"
          fill="#1A0500"
        />
      )}

      {/* Left eye — OPEN state (blue glow) */}
      {open && (
        <>
          {/* Outer glow bloom */}
          <path
            d="M50 107 L62 99 L90 95 L97 101 L89 111 L57 117 Z"
            fill="#0044AA"
            filter="url(#eyeBloom)"
            opacity="0.6"
          />
          {/* Main eye fill */}
          <path
            d="M52 108 L63 101 L88 97 L94 102 L88 109 L60 114 Z"
            fill="url(#mk45Eye)"
          />
          {/* Bright center flash */}
          <ellipse cx="73" cy="105" rx="10" ry="4" fill="white" opacity="0.5">
            <animate attributeName="opacity" values="0.5;0.9;0.5" dur="1.8s" repeatCount="indefinite" />
          </ellipse>
        </>
      )}

      {/* Right eye — CLOSED */}
      {!open && (
        <path
          d="M168 108 L157 101 L132 97 L126 102 L132 109 L160 114 Z"
          fill="#1A0500"
        />
      )}

      {/* Right eye — OPEN state */}
      {open && (
        <>
          <path
            d="M170 107 L158 99 L130 95 L123 101 L131 111 L163 117 Z"
            fill="#0044AA"
            filter="url(#eyeBloom)"
            opacity="0.6"
          />
          <path
            d="M168 108 L157 101 L132 97 L126 102 L132 109 L160 114 Z"
            fill="url(#mk45Eye)"
          />
          <ellipse cx="147" cy="105" rx="10" ry="4" fill="white" opacity="0.5">
            <animate attributeName="opacity" values="0.5;0.9;0.5" dur="1.8s" repeatCount="indefinite" begin="0.15s" />
          </ellipse>
        </>
      )}

      {/* Chrome trim frames around eyes */}
      <path d="M50 107 L62 99 L90 95 L97 101 L89 111 L57 117 Z"
        fill="none" stroke="url(#mk45Chrome)" strokeWidth="1.2" opacity="0.8" />
      <path d="M170 107 L158 99 L130 95 L123 101 L131 111 L163 117 Z"
        fill="none" stroke="url(#mk45Chrome)" strokeWidth="1.2" opacity="0.8" />

      {/* ════════════════════════════════════════════════════
          LAYER 9 — Nose bridge / center ridge
          ════════════════════════════════════════════════════ */}
      {/* Center vertical ridge */}
      <path
        d="M108 65 L112 65 L114 130 L110 136 L106 130 Z"
        fill="#C88A10"
        opacity="0.5"
      />
      {/* Nose panel */}
      <rect x="104" y="120" width="12" height="30" rx="4"
        fill="#A07010" stroke="#6B4A00" strokeWidth="0.5" opacity="0.7" />

      {/* ════════════════════════════════════════════════════
          LAYER 10 — Cheek panel lines
          ════════════════════════════════════════════════════ */}
      {/* Left cheek lines */}
      <path d="M54 122 L64 126 L62 150 L50 144 Z" fill="#8B6200" opacity="0.4" />
      <path d="M56 155 L68 152 L66 170 L54 172 Z" fill="#7A5400" opacity="0.35" />
      <line x1="48" y1="130" x2="62" y2="127" stroke="#6B4800" strokeWidth="0.8" opacity="0.6" />
      <line x1="48" y1="145" x2="62" y2="142" stroke="#6B4800" strokeWidth="0.8" opacity="0.6" />
      <line x1="48" y1="160" x2="62" y2="157" stroke="#6B4800" strokeWidth="0.8" opacity="0.5" />

      {/* Right cheek lines */}
      <path d="M166 122 L156 126 L158 150 L170 144 Z" fill="#8B6200" opacity="0.4" />
      <path d="M164 155 L152 152 L154 170 L166 172 Z" fill="#7A5400" opacity="0.35" />
      <line x1="172" y1="130" x2="158" y2="127" stroke="#6B4800" strokeWidth="0.8" opacity="0.6" />
      <line x1="172" y1="145" x2="158" y2="142" stroke="#6B4800" strokeWidth="0.8" opacity="0.6" />
      <line x1="172" y1="160" x2="158" y2="157" stroke="#6B4800" strokeWidth="0.8" opacity="0.5" />

      {/* ════════════════════════════════════════════════════
          LAYER 11 — Red chin / jaw piece (Mark 45 style)
          Rounded U-shape at bottom
          ════════════════════════════════════════════════════ */}
      <path
        d="M70 185
           C 70 200, 80 220, 110 226
           C 140 220, 150 200, 150 185
           L 140 178 L 110 176 L 80 178 Z"
        fill="url(#mk45Chin)"
        stroke="#5A0800"
        strokeWidth="0.8"
        filter="url(#redGlow)"
      />
      {/* Chin grille lines */}
      <line x1="90" y1="188" x2="90" y2="210" stroke="#440800" strokeWidth="1" opacity="0.6" />
      <line x1="100" y1="186" x2="100" y2="215" stroke="#440800" strokeWidth="1" opacity="0.6" />
      <line x1="110" y1="185" x2="110" y2="217" stroke="#440800" strokeWidth="1.2" opacity="0.6" />
      <line x1="120" y1="186" x2="120" y2="215" stroke="#440800" strokeWidth="1" opacity="0.6" />
      <line x1="130" y1="188" x2="130" y2="210" stroke="#440800" strokeWidth="1" opacity="0.6" />
      {/* Chin border chrome */}
      <path d="M70 185 C70 200, 80 220, 110 226 C140 220, 150 200, 150 185"
        fill="none" stroke="#8B6600" strokeWidth="1" opacity="0.5" />

      {/* ════════════════════════════════════════════════════
          LAYER 12 — Arc reactor center glow (chin)
          ════════════════════════════════════════════════════ */}
      <circle cx="110" cy="215" r="5" fill="#00C8FF" opacity="0.9">
        <animate attributeName="opacity" values="0.9;1;0.9" dur="1.5s" repeatCount="indefinite" />
        <animate attributeName="r" values="5;7;5" dur="1.5s" repeatCount="indefinite" />
      </circle>
      <circle cx="110" cy="215" r="9" fill="none" stroke="#00C8FF" strokeWidth="0.8" opacity="0.4">
        <animate attributeName="opacity" values="0.4;0.8;0.4" dur="1.5s" repeatCount="indefinite" />
      </circle>

      {/* ════════════════════════════════════════════════════
          LAYER 13 — Surface highlights (gold sheen)
          ════════════════════════════════════════════════════ */}
      {/* Forehead center sheen */}
      <ellipse cx="110" cy="50" rx="18" ry="14"
        fill="white" opacity="0.08" />
      {/* Left faceplate sheen */}
      <path d="M68 88 C75 84, 95 82, 100 86 L98 108 C90 105, 74 106, 66 112 Z"
        fill="white" opacity="0.06" />
      {/* Right faceplate sheen */}
      <path d="M152 88 C145 84, 125 82, 120 86 L122 108 C130 105, 146 106, 154 112 Z"
        fill="white" opacity="0.06" />

      {/* ════════════════════════════════════════════════════
          LAYER 14 — Top crown detail lines
          ════════════════════════════════════════════════════ */}
      <path d="M85 16 L95 10 L110 8 L125 10 L135 16" fill="none" stroke="#8B6600" strokeWidth="1" opacity="0.4" />
      <path d="M66 32 L80 22 L110 18 L140 22 L154 32" fill="none" stroke="#7A5800" strokeWidth="0.8" opacity="0.35" />

    </svg>
  );
};

// ── Boot line ─────────────────────────────────────────────────
const BootLine = ({ text, index }) => (
  <motion.div
    initial={{ opacity: 0, x: -12 }}
    animate={{ opacity: 1, x: 0 }}
    transition={{ delay: index * 0.15, duration: 0.22 }}
    style={{
      color: text === '' ? 'transparent'
        : index === BOOT_LINES.length - 1 ? '#00FF88'
        : index < 2 ? '#F0C040'
        : '#00C8FF',
      textShadow: '0 0 8px currentColor',
      fontSize: 12,
      fontFamily: 'var(--hud-font)',
      lineHeight: 1.75,
      letterSpacing: '0.04em',
    }}
  >
    {text || '\u00A0'}
  </motion.div>
);

// ── Main ─────────────────────────────────────────────────────
export const BootSequence = ({ onComplete }) => {
  const [phase, setPhase] = useState('closed');
  const [showText, setShowText] = useState(false);
  const [scale, setScale] = useState(1);
  const [opacity, setOpacity] = useState(1);

  useEffect(() => {
    const t1 = setTimeout(() => setPhase('opening'), 700);
    const t2 = setTimeout(() => setPhase('open'), 1400);
    const t3 = setTimeout(() => setShowText(true), 1700);
    const t4 = setTimeout(() => setScale(0.32), 3500);              // zoom out
    const t5 = setTimeout(() => { setScale(9); setOpacity(0); }, 4300); // slam zoom in
    const t6 = setTimeout(() => onComplete?.(), 4900);
    return () => [t1, t2, t3, t4, t5, t6].forEach(clearTimeout);
  }, [onComplete]);

  return (
    <motion.div
      initial={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.5 }}
      style={{
        position: 'fixed', inset: 0,
        background: 'radial-gradient(ellipse at center, #080400 0%, #000000 100%)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        zIndex: 10000,
        overflow: 'hidden',
      }}
    >
      {/* Ambient glow rings */}
      {[320, 400, 480, 560].map((r, i) => (
        <motion.div
          key={r}
          initial={{ opacity: 0, scale: 0.5 }}
          animate={{
            opacity: phase !== 'closed' ? [0.03, 0.10, 0.03] : 0,
            scale: 1,
          }}
          transition={{ delay: i * 0.12 + 0.7, duration: 2.8, repeat: Infinity }}
          style={{
            position: 'absolute',
            width: r, height: r,
            borderRadius: '50%',
            border: `1px solid ${phase === 'open' ? '#40A0FF' : '#C8880A'}`,
            boxShadow: `0 0 20px ${phase === 'open' ? '#40A0FF18' : '#C8880A18'}`,
            transition: 'border-color 0.8s',
          }}
        />
      ))}

      {/* ── Helmet ── */}
      <motion.div
        animate={{ scale, opacity }}
        transition={{
          scale: {
            duration: scale === 0.32 ? 0.55 : scale > 4 ? 0.42 : 0,
            ease: scale > 4 ? [0.4, 0, 1, 1] : 'easeOut',
          },
          opacity: { duration: 0.35, delay: scale > 4 ? 0.18 : 0 },
        }}
        style={{ width: 220, height: 260, position: 'relative', zIndex: 2 }}
      >
        <Mark45 phase={phase} />
      </motion.div>

      {/* ── Boot log — top left ── */}
      <AnimatePresence>
        {showText && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            style={{ position: 'absolute', top: '9%', left: '5%', maxWidth: 380 }}
          >
            {BOOT_LINES.map((line, i) => (
              <BootLine key={i} text={line} index={i} />
            ))}
          </motion.div>
        )}
      </AnimatePresence>

      {/* ── JARVIS title — bottom ── */}
      {phase !== 'closed' && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.9, duration: 0.55 }}
          style={{ position: 'absolute', bottom: '7%', textAlign: 'center' }}
        >
          <div style={{
            fontSize: 10,
            color: '#C8880A88',
            letterSpacing: '0.45em',
            marginBottom: 6,
            fontFamily: 'var(--hud-display-font)',
          }}>
            STARK INDUSTRIES · IRON MAN
          </div>
          <div style={{
            fontSize: 40,
            fontWeight: 900,
            fontFamily: 'var(--hud-display-font)',
            background: 'linear-gradient(180deg, #FFE880 0%, #E8A020 40%, #C87808 70%, #7A4C00 100%)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
            letterSpacing: '0.18em',
            filter: 'drop-shadow(0 0 24px #C88A10)',
          }}>
            J.A.R.V.I.S.
          </div>
          <div style={{
            fontSize: 9,
            color: '#C8880A55',
            letterSpacing: '0.3em',
            marginTop: 5,
            fontFamily: 'var(--hud-display-font)',
          }}>
            MARK XLV · JUST A RATHER VERY INTELLIGENT SYSTEM
          </div>
        </motion.div>
      )}

      {/* Flash on slam zoom */}
      <AnimatePresence>
        {scale > 4 && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: [0, 0.7, 0] }}
            transition={{ duration: 0.4 }}
            style={{
              position: 'absolute', inset: 0,
              background: 'radial-gradient(circle, #C8880A22 0%, #00C8FF11 60%, transparent 100%)',
              pointerEvents: 'none',
            }}
          />
        )}
      </AnimatePresence>
    </motion.div>
  );
};
