/* ═══════════════════════════════════════════════════════════
   J.A.R.V.I.S. TITLE BAR — Custom Frameless Window Chrome
   Draggable region + JARVIS branding + Window controls
   ═══════════════════════════════════════════════════════════ */

import { useState, useEffect, useCallback } from 'react';
import { motion } from 'framer-motion';
import { Minus, Square, X, Pin, PinOff, Settings, Trash2 } from 'lucide-react';

const isElectron = !!window.electronAPI;

export const TitleBar = ({ onSettingsOpen, onClearChat }) => {
  const [isMaximized, setIsMaximized] = useState(false);
  const [alwaysOnTop, setAlwaysOnTop] = useState(false);

  useEffect(() => {
    if (!isElectron) return;
    window.electronAPI.isMaximized().then(setIsMaximized);
    window.electronAPI.onAlwaysOnTopChanged?.((val) => setAlwaysOnTop(val));
  }, []);

  const handleMaximize = useCallback(async () => {
    window.electronAPI?.maximize();
    setTimeout(async () => {
      const m = await window.electronAPI?.isMaximized();
      setIsMaximized(!!m);
    }, 100);
  }, []);

  const toggleAlwaysOnTop = useCallback(() => {
    const next = !alwaysOnTop;
    setAlwaysOnTop(next);
    window.electronAPI?.setAlwaysOnTop(next);
  }, [alwaysOnTop]);

  return (
    <div
      style={{
        height: 40,
        background: 'rgba(0,5,12,0.95)',
        borderBottom: '1px solid rgba(0,200,255,0.15)',
        display: 'flex',
        alignItems: 'center',
        paddingLeft: 12,
        paddingRight: 8,
        flexShrink: 0,
        position: 'relative',
        zIndex: 1000,
        // Electron drag region
        WebkitAppRegion: isElectron ? 'drag' : 'none',
        userSelect: 'none',
      }}
    >
      {/* Left — Branding */}
      <div style={{ display: 'flex', alignItems: 'center', gap: 8, WebkitAppRegion: 'no-drag' }}>
        {/* Arc reactor dot */}
        <motion.div
          animate={{ opacity: [1, 0.4, 1] }}
          transition={{ duration: 2, repeat: Infinity }}
          style={{
            width: 7, height: 7, borderRadius: '50%',
            background: '#00C8FF',
            boxShadow: '0 0 8px #00C8FF',
          }}
        />
        <span style={{
          fontFamily: 'var(--hud-display-font)',
          fontSize: 13,
          color: '#00C8FF',
          letterSpacing: '0.15em',
          textShadow: '0 0 16px #00C8FF66',
        }}>
          J.A.R.V.I.S.
        </span>
        <span style={{ fontSize: 9, color: '#2A4A5A', letterSpacing: '0.15em' }}>
          v3.0 · MARK XLV
        </span>
        {alwaysOnTop && (
          <span style={{ fontSize: 9, color: '#FF6B00', letterSpacing: '0.1em', marginLeft: 4 }}>
            📌 PINNED
          </span>
        )}
      </div>

      {/* Center — draggable spacer */}
      <div style={{ flex: 1 }} />

      {/* Right — action buttons (no-drag so they're clickable) */}
      <div style={{
        display: 'flex',
        alignItems: 'center',
        gap: 4,
        WebkitAppRegion: 'no-drag',
      }}>
        {/* Clear Chat */}
        <TitleBtn icon={<Trash2 size={12} />} label="Clear" onClick={onClearChat} color="#4A7A99" hoverColor="#FF2D55" />

        {/* Settings */}
        <TitleBtn icon={<Settings size={12} />} label="Settings" onClick={onSettingsOpen} color="#4A7A99" hoverColor="#00C8FF" />

        {/* Always on Top (Electron only) */}
        {isElectron && (
          <TitleBtn
            icon={alwaysOnTop ? <PinOff size={12} /> : <Pin size={12} />}
            label={alwaysOnTop ? 'Unpin' : 'Pin'}
            onClick={toggleAlwaysOnTop}
            color={alwaysOnTop ? '#FF6B00' : '#4A7A99'}
            hoverColor="#FF6B00"
          />
        )}

        {/* Divider */}
        {isElectron && <div style={{ width: 1, height: 16, background: 'rgba(0,200,255,0.15)', margin: '0 4px' }} />}

        {/* Minimize */}
        {isElectron && (
          <WinBtn
            onClick={() => window.electronAPI.minimize()}
            color="#4A7A99"
            hoverColor="#00C8FF"
            hoverBg="rgba(0,200,255,0.1)"
          >
            <Minus size={12} />
          </WinBtn>
        )}

        {/* Maximize */}
        {isElectron && (
          <WinBtn
            onClick={handleMaximize}
            color="#4A7A99"
            hoverColor="#00FF88"
            hoverBg="rgba(0,255,136,0.1)"
          >
            <Square size={11} strokeWidth={isMaximized ? 3 : 1.5} />
          </WinBtn>
        )}

        {/* Close */}
        {isElectron && (
          <WinBtn
            onClick={() => window.electronAPI.close()}
            color="#4A7A99"
            hoverColor="#FF2D55"
            hoverBg="rgba(255,45,85,0.15)"
            isClose
          >
            <X size={13} />
          </WinBtn>
        )}
      </div>
    </div>
  );
};

// ── Small action button ───────────────────────────────────────
const TitleBtn = ({ icon, label, onClick, color, hoverColor }) => {
  const [hovered, setHovered] = useState(false);
  return (
    <button
      onClick={onClick}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      title={label}
      style={{
        background: 'none',
        border: `1px solid ${hovered ? hoverColor + '44' : 'rgba(0,200,255,0.1)'}`,
        borderRadius: 5,
        padding: '3px 7px',
        cursor: 'pointer',
        color: hovered ? hoverColor : color,
        display: 'flex', alignItems: 'center', gap: 4,
        fontSize: 9,
        fontFamily: 'var(--hud-font)',
        letterSpacing: '0.08em',
        transition: 'all 0.15s',
        boxShadow: hovered ? `0 0 8px ${hoverColor}33` : 'none',
      }}
    >
      {icon}
      <span style={{ opacity: 0.8 }}>{label.toUpperCase()}</span>
    </button>
  );
};

// ── Window control button ─────────────────────────────────────
const WinBtn = ({ children, onClick, color, hoverColor, hoverBg, isClose }) => {
  const [hovered, setHovered] = useState(false);
  return (
    <button
      onClick={onClick}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        width: 30, height: 24,
        background: hovered ? hoverBg : 'transparent',
        border: 'none',
        borderRadius: isClose ? '0 0 0 0' : 4,
        cursor: 'pointer',
        color: hovered ? hoverColor : color,
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        transition: 'all 0.15s',
        boxShadow: hovered ? `0 0 10px ${hoverColor}33` : 'none',
      }}
    >
      {children}
    </button>
  );
};
