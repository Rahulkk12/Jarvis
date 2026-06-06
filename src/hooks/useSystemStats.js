// ═══════════════════════════════════════════════════════════
// J.A.R.V.I.S. SYSTEM STATS HOOK — Navigator API Monitor
// ═══════════════════════════════════════════════════════════

import { useState, useEffect } from 'react';

export const useSystemStats = () => {
  const [stats, setStats] = useState({
    battery: null,
    connection: null,
    memory: null,
    time: new Date(),
    fps: 60,
  });

  useEffect(() => {
    let batteryObj = null;

    // Battery API
    navigator.getBattery?.().then(b => {
      batteryObj = b;
      const updateBattery = () => setStats(s => ({
        ...s,
        battery: { level: Math.round(b.level * 100), charging: b.charging },
      }));
      updateBattery();
      b.addEventListener('levelchange', updateBattery);
      b.addEventListener('chargingchange', updateBattery);
    });

    // Network / Connection
    const updateConnection = () => {
      const conn = navigator.connection || navigator.mozConnection || navigator.webkitConnection;
      setStats(s => ({
        ...s,
        connection: conn ? {
          type: conn.effectiveType || conn.type || 'unknown',
          downlink: conn.downlink ?? null,
          rtt: conn.rtt ?? null,
        } : null,
      }));
    };
    updateConnection();
    navigator.connection?.addEventListener('change', updateConnection);

    // Memory (Chrome only)
    const updateMemory = () => {
      if (performance.memory) {
        const { usedJSHeapSize, totalJSHeapSize } = performance.memory;
        setStats(s => ({
          ...s,
          memory: {
            used: Math.round(usedJSHeapSize / 1024 / 1024),
            total: Math.round(totalJSHeapSize / 1024 / 1024),
            pct: Math.round((usedJSHeapSize / totalJSHeapSize) * 100),
          },
        }));
      }
    };

    // Clock
    const tick = setInterval(() => {
      setStats(s => ({ ...s, time: new Date() }));
      updateMemory();
    }, 1000);

    return () => {
      clearInterval(tick);
      navigator.connection?.removeEventListener('change', updateConnection);
      if (batteryObj) {
        batteryObj.removeEventListener('levelchange', () => {});
        batteryObj.removeEventListener('chargingchange', () => {});
      }
    };
  }, []);

  return stats;
};
