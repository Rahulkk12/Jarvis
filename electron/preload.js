// ═══════════════════════════════════════════════════════════
// J.A.R.V.I.S. PRELOAD — Secure Context Bridge
// Uses CommonJS (required for Electron sandbox preload)
// ═══════════════════════════════════════════════════════════

const { contextBridge, ipcRenderer } = require('electron');

contextBridge.exposeInMainWorld('electronAPI', {
  // ── Window Controls ───────────────────────────────────────
  minimize: () => ipcRenderer.send('window:minimize'),
  maximize: () => ipcRenderer.send('window:maximize'),
  close: () => ipcRenderer.send('window:close'),
  quit: () => ipcRenderer.send('window:quit'),
  isMaximized: () => ipcRenderer.invoke('window:isMaximized'),
  setAlwaysOnTop: (val) => ipcRenderer.send('window:alwaysOnTop', val),
  onAlwaysOnTopChanged: (cb) => ipcRenderer.on('window:alwaysOnTopChanged', (_, val) => cb(val)),

  // ── System Stats ──────────────────────────────────────────
  getSystemStats: () => ipcRenderer.invoke('system:stats'),

  // ── Notifications ─────────────────────────────────────────
  notify: (title, body) => ipcRenderer.send('notify', { title, body }),

  // ── App Info ──────────────────────────────────────────────
  getAppInfo: () => ipcRenderer.invoke('app:info'),

  // ── Environment ───────────────────────────────────────────
  isElectron: true,
  platform: process.platform,
});
