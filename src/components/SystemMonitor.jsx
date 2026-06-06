/* ═══════════════════════════════════════════════════════════
   J.A.R.V.I.S. SYSTEM MONITOR — Electron + Browser Stats
   Uses real CPU/RAM/Disk data via Electron IPC when available
   ═══════════════════════════════════════════════════════════ */

import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';

const isElectron = !!window.electronAPI;

const AsciiBar = ({ pct = 0, width = 10 }) => {
  const filled = Math.round((Math.min(pct, 100) / 100) * width);
  const color = pct > 85 ? '#FF2D55' : pct > 65 ? '#FFA500' : '#00C8FF';
  return (
    <span style={{ letterSpacing: '0.04em', fontSize: 11 }}>
      <span style={{ color }}>{'█'.repeat(filled)}</span>
      <span style={{ color: '#1A2A3A' }}>{'░'.repeat(Math.max(0, width - filled))}</span>
    </span>
  );
};

const StatRow = ({ label, value, pct, unit = '%', color }) => {
  const barColor = color || (pct > 85 ? '#FF2D55' : pct > 65 ? '#FFA500' : '#00C8FF');
  return (
    <div style={{ marginBottom: 7 }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 2 }}>
        <span style={{ color: '#4A7A99', fontSize: 10 }}>{label}</span>
        <span style={{ color: barColor, fontSize: 10, textShadow: `0 0 6px ${barColor}88` }}>
          {value}{unit}
        </span>
      </div>
      <div className="hud-progress">
        <div className="hud-progress-fill" style={{ width: `${pct}%`, background: `linear-gradient(90deg, #003B5C, ${barColor})` }} />
      </div>
    </div>
  );
};

const formatUptime = (s) => {
  const h = Math.floor(s / 3600);
  const m = Math.floor((s % 3600) / 60);
  return `${h}h ${m}m`;
};

const ClockDisplay = ({ time }) => {
  const h = String(time.getHours() % 12 || 12).padStart(2, '0');
  const m = String(time.getMinutes()).padStart(2, '0');
  const s = String(time.getSeconds()).padStart(2, '0');
  const ampm = time.getHours() >= 12 ? 'PM' : 'AM';
  const day = time.toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric' });
  return (
    <div style={{ textAlign: 'center', padding: '6px 0' }}>
      <div style={{
        fontFamily: 'var(--hud-display-font)',
        fontSize: 26,
        color: '#00C8FF',
        textShadow: '0 0 20px #00C8FF, 0 0 40px #00C8FF44',
        letterSpacing: '0.06em',
        lineHeight: 1,
      }}>
        {h}:{m}<span style={{ fontSize: 16, opacity: 0.7 }}>:{s}</span>
        <span style={{ fontSize: 11, marginLeft: 5, color: '#00A8DD' }}>{ampm}</span>
      </div>
      <div style={{ fontSize: 10, color: '#4A7A99', marginTop: 3, letterSpacing: '0.1em' }}>{day}</div>
    </div>
  );
};

export const SystemMonitor = () => {
  const [stats, setStats] = useState(null);
  const [time, setTime] = useState(new Date());
  const [browserBat, setBrowserBat] = useState(null);

  // ── Electron stats via IPC ────────────────────────────────
  useEffect(() => {
    if (!isElectron) return;
    const fetchStats = async () => {
      const s = await window.electronAPI.getSystemStats();
      if (s) setStats(s);
    };
    fetchStats();
    const interval = setInterval(fetchStats, 3000);
    return () => clearInterval(interval);
  }, []);

  // ── Browser fallback: battery API ────────────────────────
  useEffect(() => {
    if (isElectron) return;
    navigator.getBattery?.().then(b => {
      const upd = () => setBrowserBat({ level: Math.round(b.level * 100), charging: b.charging });
      upd();
      b.addEventListener('levelchange', upd);
      b.addEventListener('chargingchange', upd);
    });
  }, []);

  // ── Clock ─────────────────────────────────────────────────
  useEffect(() => {
    const t = setInterval(() => setTime(new Date()), 1000);
    return () => clearInterval(t);
  }, []);

  const bat = stats?.battery || browserBat;

  return (
    <motion.div
      initial={{ opacity: 0, x: -30 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ delay: 0.4, duration: 0.6 }}
      style={{ display: 'flex', flexDirection: 'column', gap: 8, width: 210 }}
    >
      {/* Clock Panel */}
      <div className="hud-panel hud-corner" style={{ padding: '8px 14px' }}>
        <div style={{ fontSize: 9, color: '#00C8FF', letterSpacing: '0.2em', marginBottom: 5, fontFamily: 'var(--hud-display-font)' }}>⬡ SYSTEM TIME</div>
        <ClockDisplay time={time} />
      </div>

      {/* CPU Panel — Electron only */}
      {isElectron && stats?.cpu && (
        <div className="hud-panel hud-corner" style={{ padding: '8px 14px' }}>
          <div style={{ fontSize: 9, color: '#00C8FF', letterSpacing: '0.2em', marginBottom: 6, fontFamily: 'var(--hud-display-font)' }}>⬡ PROCESSOR</div>
          <StatRow label="CPU LOAD" value={stats.cpu.load} pct={stats.cpu.load} />
          <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 2 }}>
            <span style={{ fontSize: 9, color: '#4A7A99' }}>CORES</span>
            <span style={{ fontSize: 9, color: '#00C8FF' }}>{stats.cpu.cores}</span>
          </div>
          <div style={{ fontSize: 9, color: '#2A4A5A', marginTop: 2, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
            {stats.cpu.model}
          </div>
        </div>
      )}

      {/* RAM Panel */}
      <div className="hud-panel hud-corner" style={{ padding: '8px 14px' }}>
        <div style={{ fontSize: 9, color: '#00C8FF', letterSpacing: '0.2em', marginBottom: 6, fontFamily: 'var(--hud-display-font)' }}>⬡ SYSTEM MEMORY</div>
        {isElectron && stats?.ram ? (
          <>
            <StatRow label="RAM USAGE" value={stats.ram.pct} pct={stats.ram.pct} />
            <div style={{ display: 'flex', justifyContent: 'space-between' }}>
              <span style={{ fontSize: 9, color: '#4A7A99' }}>USED / TOTAL</span>
              <span style={{ fontSize: 9, color: '#00C8FF' }}>{stats.ram.used}GB / {stats.ram.total}GB</span>
            </div>
          </>
        ) : (
          <StatRow label="HEAP" value={Math.round((performance?.memory?.usedJSHeapSize || 0) / 1024 / 1024)} pct={Math.round(((performance?.memory?.usedJSHeapSize || 0) / (performance?.memory?.totalJSHeapSize || 1)) * 100)} unit="MB" />
        )}
      </div>

      {/* Disk Panel — Electron only */}
      {isElectron && stats?.disk && (
        <div className="hud-panel hud-corner" style={{ padding: '8px 14px' }}>
          <div style={{ fontSize: 9, color: '#00C8FF', letterSpacing: '0.2em', marginBottom: 6, fontFamily: 'var(--hud-display-font)' }}>⬡ STORAGE</div>
          <StatRow label="DISK USAGE" value={stats.disk.pct} pct={stats.disk.pct} />
          <div style={{ display: 'flex', justifyContent: 'space-between' }}>
            <span style={{ fontSize: 9, color: '#4A7A99' }}>USED / TOTAL</span>
            <span style={{ fontSize: 9, color: '#00C8FF' }}>{stats.disk.used}GB / {stats.disk.total}GB</span>
          </div>
        </div>
      )}

      {/* Battery + Status Panel */}
      <div className="hud-panel hud-corner" style={{ padding: '8px 14px' }}>
        <div style={{ fontSize: 9, color: '#00C8FF', letterSpacing: '0.2em', marginBottom: 6, fontFamily: 'var(--hud-display-font)' }}>⬡ ARC REACTOR</div>
        {bat && (
          <StatRow
            label={bat.charging ? 'POWER ⚡' : 'POWER'}
            value={bat.level}
            pct={bat.level}
            color={bat.level > 60 ? '#00FF88' : bat.level > 30 ? '#FFA500' : '#FF2D55'}
          />
        )}
        {isElectron && stats?.temp && (
          <StatRow label="CPU TEMP" value={`${stats.temp}°`} pct={Math.min(stats.temp * 1.2, 100)} unit="C"
            color={stats.temp > 85 ? '#FF2D55' : stats.temp > 70 ? '#FFA500' : '#00FF88'} />
        )}

        {[
          { label: 'CORE AI', val: 'GROQ LLaMA-3.3', ok: true },
          { label: 'VOICE I/O', val: 'WEB SPEECH', ok: true },
          { label: 'MEMORY', val: 'ACTIVE', ok: true },
          ...(isElectron ? [{ label: 'DESKTOP', val: 'ELECTRON', ok: true }] : []),
        ].map(({ label, val, ok }) => (
          <div key={label} style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 3 }}>
            <span style={{ fontSize: 9, color: '#4A7A99' }}>{label}</span>
            <span style={{ fontSize: 9, color: ok ? '#00FF88' : '#FF2D55', textShadow: ok ? '0 0 6px #00FF8888' : 'none' }}>
              ● {val}
            </span>
          </div>
        ))}

        {isElectron && stats?.uptime && (
          <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: 2 }}>
            <span style={{ fontSize: 9, color: '#4A7A99' }}>UPTIME</span>
            <span style={{ fontSize: 9, color: '#4A7A99' }}>{formatUptime(stats.uptime)}</span>
          </div>
        )}
      </div>
    </motion.div>
  );
};
