const { app, BrowserWindow, shell } = require('electron');

// Matikan GPU & paksa Chromium berjalan dalam mode hemat memori
app.disableHardwareAcceleration();
app.commandLine.appendSwitch('disable-gpu');
app.commandLine.appendSwitch('ignore-certificate-errors');
app.commandLine.appendSwitch('js-flags', '--max-old-space-size=96');
app.commandLine.appendSwitch('renderer-process-limit', '1');
app.commandLine.appendSwitch('disable-dev-shm-usage');
app.commandLine.appendSwitch('disable-software-rasterizer');

const CHROME_USER_AGENT = 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36';

function createWindow() {
  const mainWindow = new BrowserWindow({
    width: 1000,
    height: 680,
    title: 'WhatsApp',
    backgroundColor: '#111b21',
    autoHideMenuBar: true,
    webPreferences: {
      nodeIntegration: false,
      contextIsolation: true,
      spellcheck: false,
      backgroundThrottling: false // Pastikan koneksi & notifikasi tetap hidup saat di-minimize
    }
  });

  mainWindow.webContents.setUserAgent(CHROME_USER_AGENT);
  mainWindow.loadURL('https://web.whatsapp.com', { userAgent: CHROME_USER_AGENT });

  // Izinkan pop-up notifikasi WhatsApp otomatis tanpa blokir
  mainWindow.webContents.session.setPermissionRequestHandler((webContents, permission, callback) => {
    if (permission === 'notifications') {
      callback(true);
    } else {
      callback(false);
    }
  });

  mainWindow.webContents.setWindowOpenHandler(({ url }) => {
    if (!url.startsWith('https://web.whatsapp.com')) {
      shell.openExternal(url);
      return { action: 'deny' };
    }
    return { action: 'allow' };
  });
}

app.whenReady().then(createWindow);
app.on('window-all-closed', () => {
  if (process.platform !== 'darwin') app.quit();
});
