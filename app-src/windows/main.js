'use strict';

const { app, BrowserWindow, Menu, protocol, net, shell, dialog } = require('electron');
const path = require('node:path');
const fs = require('node:fs');

const APP_ROOT = path.join(__dirname, 'app');
const APP_VERSION = '1.1.1';
const LIVE_URL = 'https://omarramy21.github.io/';
const ABOUT_URL = 'https://omarramy21.github.io/about.html';

// Keep user data in a simple ASCII folder so nothing breaks on Windows.
app.setName('Barmegny');
app.setPath('userData', path.join(app.getPath('appData'), 'Barmegny'));

protocol.registerSchemesAsPrivileged([
  {
    scheme: 'bm',
    privileges: {
      standard: true,
      secure: true,
      supportFetchAPI: true,
      corsEnabled: true,
      stream: true
    }
  }
]);

const MIME = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.mjs': 'text/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.wasm': 'application/wasm',
  '.zip': 'application/zip',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.svg': 'image/svg+xml',
  '.mp3': 'audio/mpeg',
  '.webmanifest': 'application/manifest+json',
  '.ico': 'image/x-icon',
  '.txt': 'text/plain; charset=utf-8',
  '.woff2': 'font/woff2'
};

function registerAppProtocol() {
  protocol.handle('bm', async (request) => {
    try {
      const url = new URL(request.url);
      let rel = decodeURIComponent(url.pathname);
      if (!rel || rel === '/') rel = '/index.html';
      const resolved = path.normalize(path.join(APP_ROOT, rel));
      if (resolved !== APP_ROOT && !resolved.startsWith(APP_ROOT + path.sep)) {
        return new Response('Not found', { status: 404 });
      }
      const stat = fs.existsSync(resolved) ? fs.statSync(resolved) : null;
      if (!stat || stat.isDirectory()) {
        return new Response('Not found', { status: 404 });
      }
      const data = await fs.promises.readFile(resolved);
      return new Response(data, {
        status: 200,
        headers: {
          'content-type': MIME[path.extname(resolved).toLowerCase()] || 'application/octet-stream',
          'cache-control': 'no-cache'
        }
      });
    } catch (err) {
      return new Response('Error', { status: 500 });
    }
  });
}

const statePath = path.join(app.getPath('userData'), 'window-state.json');

function readState() {
  try {
    return JSON.parse(fs.readFileSync(statePath, 'utf8')) || {};
  } catch (err) {
    return {};
  }
}

function writeState(state) {
  try {
    fs.mkdirSync(path.dirname(statePath), { recursive: true });
    fs.writeFileSync(statePath, JSON.stringify(state));
  } catch (err) {
    /* ignore */
  }
}

let mainWindow = null;

function showAbout() {
  dialog.showMessageBox(mainWindow, {
    type: 'info',
    title: 'عن التطبيق',
    message: 'برمجني وفرجني — نسخة ويندوز ' + APP_VERSION,
    detail:
      'تطبيق بيعلم البرمجة بالعامية المصرية.\n' +
      'تصميم وبرمجة: عمر رامي\n\n' +
      'نسخة الويندوز بتشتغل أوفلاين للدروس، وبايثون شغال جوه التطبيق من غير نت.',
    buttons: ['تمام'],
    noLink: true
  });
}

function buildMenu() {
  const template = [
    {
      label: 'التطبيق',
      submenu: [
        {
          label: 'آخر نسخة من الموقع',
          click: () => shell.openExternal(LIVE_URL)
        },
        {
          label: 'عن عمر رامي',
          click: () => shell.openExternal(ABOUT_URL)
        },
        { type: 'separator' },
        {
          label: 'طباعة',
          accelerator: 'CmdOrCtrl+P',
          click: () => {
            if (mainWindow) mainWindow.webContents.print({});
          }
        },
        { type: 'separator' },
        { label: 'عن التطبيق', click: showAbout },
        {
          label: 'أدوات المطور',
          accelerator: 'CmdOrCtrl+Shift+I',
          click: () => {
            if (mainWindow) mainWindow.webContents.toggleDevTools();
          }
        },
        { type: 'separator' },
        { label: 'خروج', role: 'quit' }
      ]
    },
    {
      label: 'تحرير',
      submenu: [
        { label: 'تراجع', role: 'undo' },
        { label: 'إعادة', role: 'redo' },
        { type: 'separator' },
        { label: 'قص', role: 'cut' },
        { label: 'نسخ', role: 'copy' },
        { label: 'لصق', role: 'paste' },
        { label: 'تحديد الكل', role: 'selectAll' }
      ]
    },
    {
      label: 'عرض',
      submenu: [
        { label: 'تحديث', accelerator: 'CmdOrCtrl+R', role: 'reload' },
        { type: 'separator' },
        { label: 'تكبير', accelerator: 'CmdOrCtrl+Plus', role: 'zoomIn' },
        { label: 'تصغير', accelerator: 'CmdOrCtrl+-', role: 'zoomOut' },
        { label: 'الحجم الطبيعي', accelerator: 'CmdOrCtrl+0', role: 'resetZoom' },
        { type: 'separator' },
        { label: 'ملء الشاشة', accelerator: 'F11', role: 'togglefullscreen' }
      ]
    }
  ];
  Menu.setApplicationMenu(Menu.buildFromTemplate(template));
}

function createWindow() {
  const state = readState();
  const bounds = state.bounds || { width: 1180, height: 820 };

  mainWindow = new BrowserWindow({
    width: Math.max(900, bounds.width || 1180),
    height: Math.max(600, bounds.height || 820),
    x: bounds.x,
    y: bounds.y,
    minWidth: 880,
    minHeight: 600,
    show: false,
    backgroundColor: '#10213f',
    title: 'برمجني وفرجني',
    icon: path.join(__dirname, 'build', 'icon.ico'),
    autoHideMenuBar: false,
    webPreferences: {
      preload: path.join(__dirname, 'preload.js'),
      contextIsolation: true,
      nodeIntegration: false,
      sandbox: true,
      spellcheck: false
    }
  });

  if (state.maximized) mainWindow.maximize();

  mainWindow.once('ready-to-show', () => {
    mainWindow.show();
    if (state.zoom && state.zoom > 0.5 && state.zoom < 2.5) {
      mainWindow.webContents.setZoomFactor(state.zoom);
    }
  });

  mainWindow.webContents.setWindowOpenHandler(({ url }) => {
    if (/^https?:\/\//i.test(url)) shell.openExternal(url);
    return { action: 'deny' };
  });

  mainWindow.webContents.on('will-navigate', (event, url) => {
    if (!url.startsWith('bm://app/')) {
      event.preventDefault();
      if (/^https?:\/\//i.test(url)) shell.openExternal(url);
    }
  });

  mainWindow.on('close', () => {
    try {
      writeState({
        bounds: mainWindow.getNormalBounds(),
        maximized: mainWindow.isMaximized(),
        zoom: mainWindow.webContents.getZoomFactor()
      });
    } catch (err) {
      /* ignore */
    }
  });

  mainWindow.on('closed', () => {
    mainWindow = null;
  });

  mainWindow.loadURL('bm://app/index.html');

  if (process.env.BM_SMOKE) {
    mainWindow.webContents.once('did-finish-load', () => {
      setTimeout(async () => {
        try {
          if (process.env.BM_SMOKE_CLICK) {
            const label = JSON.stringify(process.env.BM_SMOKE_CLICK);
            await mainWindow.webContents.executeJavaScript(
              'var t=' + label + ';var els=[...document.querySelectorAll("button,a,div[role=button]")];var el=els.find(function(e){return (e.innerText||"").indexOf(t)>=0});if(el){el.click();return "clicked:"+el.innerText.slice(0,40)}return "not-found"'
            ).then((r) => console.log('SMOKE_CLICK ' + r));
            await new Promise((r) => setTimeout(r, 3500));
          }
          if (process.env.BM_SMOKE_EVAL) {
            const out = await mainWindow.webContents.executeJavaScript(process.env.BM_SMOKE_EVAL);
            console.log('SMOKE_EVAL ' + JSON.stringify(out));
          }
          const image = await mainWindow.webContents.capturePage();
          fs.writeFileSync(process.env.BM_SMOKE_OUT || '/tmp/smoke.png', image.toPNG());
          const probe = await mainWindow.webContents.executeJavaScript(
            "JSON.stringify({title:document.title,host:(document.getElementById('host')||{}).innerText?document.getElementById('host').innerText.slice(0,200):'',foot:!!document.querySelector('.bm-foot'),chip:!!document.querySelector('.bm-desk-chip'),scripts:[...document.scripts].map(s=>s.src)})"
          );
          console.log('SMOKE ' + probe);
        } catch (err) {
          console.log('SMOKE_ERROR ' + err.message);
        }
        app.quit();
      }, 6000);
    });
  }
}

const gotLock = app.requestSingleInstanceLock();
if (!gotLock) {
  app.quit();
} else {
  app.on('second-instance', () => {
    if (mainWindow) {
      if (mainWindow.isMinimized()) mainWindow.restore();
      mainWindow.focus();
    }
  });

  app.whenReady().then(() => {
    registerAppProtocol();
    buildMenu();
    createWindow();
  });

  app.on('window-all-closed', () => {
    app.quit();
  });
}
