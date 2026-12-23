// Trivenra Desktop — thin Electron wrapper around the live web app.
// The app itself lives at https://trivenra.nx.kg, so the desktop build
// always shows the latest version with no separate release needed for
// content/engine changes.
const { app, BrowserWindow, Menu, shell, dialog } = require('electron');
const path = require('path');

const APP_URL = process.env.TRIVENRA_URL || 'https://trivenra.nx.kg';
const APP_ORIGIN = new URL(APP_URL).origin;

let mainWindow = null;

function isAppUrl(url) {
  try {
    return new URL(url).origin === APP_ORIGIN;
  } catch {
    return false;
  }
}

function loadApp() {
  if (!mainWindow) return;
  mainWindow.loadURL(APP_URL).catch(() => {
    // did-fail-load handler below shows the branded offline page.
  });
}

function createWindow() {
  mainWindow = new BrowserWindow({
    width: 1280,
    height: 800,
    minWidth: 420,
    minHeight: 600,
    title: 'Trivenra',
    backgroundColor: '#04080A', // matches app dark theme canvas — no white flash
    icon: path.join(__dirname, '..', 'build', 'icon.png'),
    autoHideMenuBar: true,
    webPreferences: {
      contextIsolation: true,
      nodeIntegration: false,
      sandbox: true,
    },
  });

  // Minimal menu: app basics + edit/view essentials only.
  const template = [
    ...(process.platform === 'darwin'
      ? [{ role: 'appMenu' }]
      : []),
    {
      label: 'File',
      submenu: [
        { label: 'Reload', accelerator: 'CmdOrCtrl+R', click: loadApp },
        { type: 'separator' },
        { role: process.platform === 'darwin' ? 'close' : 'quit' },
      ],
    },
    { role: 'editMenu' },
    {
      label: 'View',
      submenu: [
        { role: 'resetZoom' },
        { role: 'zoomIn' },
        { role: 'zoomOut' },
        { type: 'separator' },
        { role: 'togglefullscreen' },
      ],
    },
    {
      label: 'Help',
      submenu: [
        {
          label: 'Open Trivenra in Browser',
          click: () => shell.openExternal(APP_URL),
        },
        {
          label: 'About Trivenra',
          click: () =>
            dialog.showMessageBox(mainWindow, {
              type: 'info',
              title: 'About Trivenra',
              message: `Trivenra ${app.getVersion()}`,
              detail:
                'Trending. Regional. Viral. One feed, made for you.\n' +
                'Free · No sign-up · No account connecting.',
            }),
        },
      ],
    },
  ];
  Menu.setApplicationMenu(Menu.buildFromTemplate(template));

  // External links (creator pages, platform embeds' outbound links, etc.)
  // open in the user's real browser, never inside the app window.
  mainWindow.webContents.setWindowOpenHandler(({ url }) => {
    if (!isAppUrl(url)) {
      shell.openExternal(url);
      return { action: 'deny' };
    }
    return { action: 'allow' };
  });
  mainWindow.webContents.on('will-navigate', (event, url) => {
    if (!isAppUrl(url)) {
      event.preventDefault();
      shell.openExternal(url);
    }
  });

  // If the server is waking up / unreachable, show a branded retry page
  // instead of a raw Chromium error.
  mainWindow.webContents.on(
    'did-fail-load',
    (_event, errorCode, _desc, validatedURL, isMainFrame) => {
      if (!isMainFrame || errorCode === -3) return; // -3 = aborted (redirects)
      if (validatedURL && validatedURL.startsWith('file://')) return;
      mainWindow.loadFile(path.join(__dirname, 'offline.html'));
    }
  );

  loadApp();

  mainWindow.on('closed', () => {
    mainWindow = null;
  });
}

// Single instance: second launch focuses the existing window.
if (!app.requestSingleInstanceLock()) {
  app.quit();
} else {
  app.on('second-instance', () => {
    if (mainWindow) {
      if (mainWindow.isMinimized()) mainWindow.restore();
      mainWindow.focus();
    }
  });

  app.whenReady().then(() => {
    app.setName('Trivenra');
    createWindow();
    app.on('activate', () => {
      if (BrowserWindow.getAllWindows().length === 0) createWindow();
    });
  });

  app.on('window-all-closed', () => {
    if (process.platform !== 'darwin') app.quit();
  });
}
