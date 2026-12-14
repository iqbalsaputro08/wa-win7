const { app, BrowserWindow, shell } = require('electron');

// Matikan akselerasi GPU agar tidak layar putih (blank) di Windows 7
app.disableHardwareAcceleration();
app.commandLine.appendSwitch('disable-gpu');
app.commandLine.appendSwitch('ignore-certificate-errors');

const CHROME_USER_AGENT = 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36';

function createWindow() {
  const mainWindow = new BrowserWindow({
    width: 1100,
    height: 750,
    title: 'WhatsApp',
    backgroundColor: '#111b21',
    autoHideMenuBar: true,
    webPreferences: {
      nodeIntegration: false,
      contextIsolation: true,
      spellcheck: false
    }
  });

  mainWindow.webContents.setUserAgent(CHROME_USER_AGENT);
  
  mainWindow.loadURL('https://web.whatsapp.com', {
    userAgent: CHROME_USER_AGENT
  });

  // Tampilkan pesan jika gagal memuat halaman
  mainWindow.webContents.on('did-fail-load', (event, errorCode, errorDescription) => {
    mainWindow.loadURL(`data:text/html;charset=utf-8,
      <body style="background:#111b21;color:#fff;font-family:sans-serif;text-align:center;padding-top:100px;">
        <h2>Gagal Memuat WhatsApp Web</h2>
        <p>Error: ${errorDescription} (${errorCode})</p>
        <button onclick="location.href='https://web.whatsapp.com'" style="padding:10px 20px;font-size:16px;cursor:pointer;">Coba Lagi</button>
      </body>`);
  });

  mainWindow.webContents.setWindowOpenHandler(({ url }) => {
    if (!url.startsWith('https://web.whatsapp.com')) {
      shell.openExternal(url);
      return { action: 'deny' };
    }
    return { action: 'allow' };
  });
}

app.whenReady().then(() => {
  createWindow();

  app.on('activate', () => {
    if (BrowserWindow.getAllWindows().length === 0) {
      createWindow();
    }
  });
});

app.on('window-all-closed', () => {
  if (process.platform !== 'darwin') {
    app.quit();
  }
});
