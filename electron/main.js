// ═══════════════════════════════════════════════════════════
// J.A.R.V.I.S. ELECTRON MAIN PROCESS — CommonJS
// Stark Industries Desktop Application — Mark 45 Edition
// ═══════════════════════════════════════════════════════════

const {
  app, BrowserWindow, ipcMain, Tray, Menu,
  nativeImage, shell, Notification, screen,
} = require('electron');
const path = require('path');
const os   = require('os');

const isDev = process.env.NODE_ENV === 'development';
const VITE_DEV_SERVER_URL = 'http://localhost:5173';

let mainWindow = null;
let tray = null;
let isAlwaysOnTop = false;

// ── Tray icon ─────────────────────────────────────────────────
function createTrayIcon() {
  const iconPath = path.join(__dirname, '../public/jarvis-icon.svg');
  try {
    const img = nativeImage.createFromPath(iconPath);
    return img.isEmpty() ? nativeImage.createEmpty() : img.resize({ width: 16, height: 16 });
  } catch {
    return nativeImage.createEmpty();
  }
}

// ── Main Window ───────────────────────────────────────────────
function createWindow() {
  const { width, height } = screen.getPrimaryDisplay().workAreaSize;

  mainWindow = new BrowserWindow({
    width:     Math.min(1280, width),
    height:    Math.min(820, height),
    minWidth:  900,
    minHeight: 620,
    frame:     false,           // Custom JARVIS titlebar
    backgroundColor: '#000000',
    icon: path.join(__dirname, '../public/jarvis-icon.svg'),
    webPreferences: {
      preload:          path.join(__dirname, 'preload.js'),
      contextIsolation: true,
      nodeIntegration:  false,
      sandbox:          false,
    },
    show: false,
  });

  if (isDev) {
    mainWindow.loadURL(VITE_DEV_SERVER_URL);
  } else {
    mainWindow.loadFile(path.join(__dirname, '../dist/index.html'));
  }

  mainWindow.once('ready-to-show', () => {
    mainWindow.show();
    if (isDev) mainWindow.webContents.openDevTools({ mode: 'detach' });
  });

  mainWindow.webContents.setWindowOpenHandler(({ url }) => {
    shell.openExternal(url);
    return { action: 'deny' };
  });

  // Close → minimize to tray
  mainWindow.on('close', (e) => {
    if (tray && !app.isQuitting) {
      e.preventDefault();
      mainWindow.hide();
      if (Notification.isSupported()) {
        new Notification({
          title: 'J.A.R.V.I.S.',
          body:  'Running in background, Sir. Click the tray icon to restore.',
        }).show();
      }
    }
  });
}

// ── System Tray ───────────────────────────────────────────────
function createTray() {
  const icon = createTrayIcon();
  tray = new Tray(icon);
  tray.setToolTip('J.A.R.V.I.S. — Stark Industries AI');

  const rebuild = () => {
    const menu = Menu.buildFromTemplate([
      {
        label: '⚡  Open J.A.R.V.I.S.',
        click: () => { mainWindow?.show(); mainWindow?.focus(); },
      },
      { type: 'separator' },
      {
        label:   '📌  Always on Top',
        type:    'checkbox',
        checked: isAlwaysOnTop,
        click:   (item) => {
          isAlwaysOnTop = item.checked;
          mainWindow?.setAlwaysOnTop(isAlwaysOnTop);
          rebuild();
        },
      },
      {
        label:   '🔧  DevTools',
        visible:  isDev,
        click:   () => mainWindow?.webContents.openDevTools(),
      },
      { type: 'separator' },
      {
        label: '✖  Quit J.A.R.V.I.S.',
        click: () => { app.isQuitting = true; app.quit(); },
      },
    ]);
    tray.setContextMenu(menu);
  };

  rebuild();
  tray.on('double-click', () => { mainWindow?.show(); mainWindow?.focus(); });
}

// ── App lifecycle ─────────────────────────────────────────────
app.whenReady().then(() => {
  createWindow();
  createTray();
  app.on('activate', () => {
    if (BrowserWindow.getAllWindows().length === 0) createWindow();
  });
});

app.on('window-all-closed', () => {
  if (process.platform !== 'darwin') app.quit();
});

app.on('before-quit', () => { app.isQuitting = true; });

// ── IPC: Window controls ──────────────────────────────────────
ipcMain.on('window:minimize',  () => mainWindow?.minimize());
ipcMain.on('window:maximize',  () => {
  mainWindow?.isMaximized() ? mainWindow.restore() : mainWindow?.maximize();
});
ipcMain.on('window:close', () => {
  if (tray) mainWindow?.hide(); else mainWindow?.close();
});
ipcMain.on('window:quit', () => { app.isQuitting = true; app.quit(); });

ipcMain.handle('window:isMaximized', () => mainWindow?.isMaximized() ?? false);

ipcMain.on('window:alwaysOnTop', (_, val) => {
  isAlwaysOnTop = val;
  mainWindow?.setAlwaysOnTop(val);
  mainWindow?.webContents.send('window:alwaysOnTopChanged', val);
});

// ── IPC: System stats (lazy-load systeminformation) ───────────
ipcMain.handle('system:stats', async () => {
  try {
    const si = require('systeminformation');
    const [cpu, mem, disk, temp, battery] = await Promise.all([
      si.currentLoad(),
      si.mem(),
      si.fsSize(),
      si.cpuTemperature(),
      si.battery(),
    ]);
    const cpuInfo = os.cpus()[0];
    return {
      cpu: {
        load:  Math.round(cpu.currentLoad),
        cores: os.cpus().length,
        model: cpuInfo?.model?.split(' ').slice(0, 3).join(' ') || 'CPU',
        speed: cpuInfo?.speed || 0,
      },
      ram: {
        total: +(mem.total  / 1073741824).toFixed(1),
        used:  +(mem.active / 1073741824).toFixed(1),
        pct:   Math.round((mem.active / mem.total) * 100),
      },
      disk: disk[0] ? {
        total: Math.round(disk[0].size / 1073741824),
        used:  Math.round(disk[0].used / 1073741824),
        pct:   Math.round(disk[0].use),
      } : null,
      temp:    temp.main ?? null,
      battery: battery.hasBattery ? {
        level:    battery.percent,
        charging: battery.isCharging,
      } : null,
      uptime:     Math.round(os.uptime()),
      hostname:   os.hostname(),
      platform:   process.platform,
      arch:       process.arch,
      appVersion: app.getVersion(),
    };
  } catch (err) {
    console.error('[JARVIS] system:stats error:', err.message);
    return null;
  }
});

// ── IPC: Notifications ────────────────────────────────────────
ipcMain.on('notify', (_, { title, body }) => {
  if (Notification.isSupported()) new Notification({ title, body }).show();
});

// ── IPC: App info ─────────────────────────────────────────────
ipcMain.handle('app:info', () => ({
  version:         app.getVersion(),
  name:            app.getName(),
  platform:        process.platform,
  arch:            process.arch,
  electronVersion: process.versions.electron,
  nodeVersion:     process.versions.node,
  isDev,
}));
