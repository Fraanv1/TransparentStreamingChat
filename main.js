const { app, BrowserWindow, ipcMain, shell } = require('electron');
const path = require('path');
const { pathToFileURL } = require('url');

let mainWindow;
let chatWindow;

const ICON_PATH = path.join(__dirname, 'TransparentChatIcon.png');

function createMainWindow() {
  mainWindow = new BrowserWindow({
    width: 420,
    height: 380,
    icon: ICON_PATH,
    webPreferences: {
      nodeIntegration: true,
      contextIsolation: false,
    },
    resizable: true,
    title: 'Transparent Chat - Kick & YouTube',
  });
  mainWindow.loadFile('config.html');
  mainWindow.on('closed', () => {
    mainWindow = null;
    if (chatWindow && !chatWindow.isDestroyed()) chatWindow.close();
  });
}

function getChatUrl(platform, value) {
  const v = (value || '').trim();
  if (!v) return null;
  switch (platform) {
    case 'kick':
      return `https://kick.com/${v.replace(/^@?/, '').split('/')[0]}/chatroom`;
    case 'youtube':
      let videoId = v;
      if (v.includes('youtube.com') || v.includes('youtu.be')) {
        try {
          videoId = v.includes('v=') ? new URL(v).searchParams.get('v') : new URL(v).pathname.slice(1);
        } catch (_) { videoId = v; }
      }
      return videoId
        ? `https://www.youtube.com/live_chat?v=${videoId}&embed_domain=localhost`
        : null;
    case 'twitch':
      return `https://www.twitch.tv/popout/${v.replace(/^@?/, '').split('/')[0]}/chat?popout=`;
    default:
      return null;
  }
}

// Forzar transparencia total del fondo (Kick/YouTube usan clases dinámicas)
const TRANSPARENCY_CSS = `
  html, body, body *, #root, #root *, [id], [class] {
    background-color: transparent !important;
    background: transparent !important;
  }
  /* Mensajes con fondo semi-transparente para que se lean sobre el juego */
  [class*="message"], [class*="Message"], [class*="line"], [class*="Line"],
  [class*="item"][class*="chat"], [data-a-target="chat-line"], [role="listitem"],
  [class*="chat-line"], [class*="ChatLine"], [class*="comment"] {
    background: rgba(0,0,0,0.55) !important;
    background-color: rgba(0,0,0,0.55) !important;
  }
`;

// Script que fuerza transparent en elementos con fondo (salvo filas de mensaje para legibilidad)
const FORCE_TRANSPARENT_SCRIPT = `
  (function run() {
    var style = document.getElementById('tco-transparency-style');
    if (!style) {
      style = document.createElement('style');
      style.id = 'tco-transparency-style';
      style.textContent = 'html,body,#root{background-color:transparent!important;background:transparent!important}';
      (document.head || document.documentElement).appendChild(style);
    }
    function isMessageRow(el) {
      if (!el || !el.getAttribute) return false;
      var c = (el.className || '') + ' ' + (el.getAttribute('class') || '');
      return /message|Message|line|Line|comment|chat-line|ChatLine|listitem/i.test(c) || el.getAttribute('data-a-target') === 'chat-line';
    }
    function setTransparent(el) {
      if (!el || !el.style) return;
      if (isMessageRow(el)) {
        el.style.setProperty('background', 'rgba(0,0,0,0.55)', 'important');
        el.style.setProperty('background-color', 'rgba(0,0,0,0.55)', 'important');
        return;
      }
      el.style.setProperty('background', 'transparent', 'important');
      el.style.setProperty('background-color', 'transparent', 'important');
    }
    setTransparent(document.documentElement);
    setTransparent(document.body);
    var root = document.getElementById('root') || document.body;
    if (root) setTransparent(root);
    [].slice.call(document.querySelectorAll('body *')).forEach(setTransparent);
  })();
`;

function injectTransparency(win) {
  win.webContents.insertCSS(TRANSPARENCY_CSS).catch(() => {});

  function run() {
    win.webContents.executeJavaScript(FORCE_TRANSPARENT_SCRIPT).catch(() => {});
  }
  run();
  setTimeout(run, 300);
  setTimeout(run, 800);
  setTimeout(run, 1500);
  setTimeout(run, 3000);
}

const DRAG_BAR_TEXTS = {
  es: 'Chat overlay — arrastra para mover',
  en: 'Chat overlay — drag to move',
};

function injectDragBar(win, lang = 'en') {
  const label = DRAG_BAR_TEXTS[lang] || DRAG_BAR_TEXTS.en;
  const script = `
    (function() {
      if (document.getElementById('tco-drag-bar')) return;
      var bar = document.createElement('div');
      bar.id = 'tco-drag-bar';
      bar.style.cssText = 'position:fixed;top:0;left:0;right:0;height:20px;z-index:2147483647;' +
        '-webkit-app-region:drag;background:transparent;cursor:move;' +
        'display:flex;align-items:center;justify-content:space-between;padding:0 6px;font-size:11px;color:#fff;' +
        'text-shadow:0 0 2px #000, 0 1px 3px #000;';
      var span = document.createElement('span');
      span.textContent = ${JSON.stringify(label)};
      var close = document.createElement('button');
      close.textContent = '×';
      close.title = ${JSON.stringify(lang === 'es' ? 'Cerrar' : 'Close')};
      close.style.cssText = '-webkit-app-region:no-drag;background:0;border:0;color:#fff;cursor:pointer;font-size:16px;padding:0 6px;';
      close.onclick = function() { window.location.href = 'transparent-chat://close'; };
      bar.appendChild(span);
      bar.appendChild(close);
      document.body.appendChild(bar);
    })();
  `;
  win.webContents.executeJavaScript(script).catch(() => {});
}

function createChatWindow(chatUrl, opts = {}) {
  if (chatWindow && !chatWindow.isDestroyed()) {
    chatWindow._lastLang = opts.lang || chatWindow._lastLang || 'en';
    chatWindow.loadURL(chatUrl);
    chatWindow.show();
    return;
  }

  const win = new BrowserWindow({
    width: opts.width || 400,
    height: opts.height || 600,
    x: opts.x,
    y: opts.y,
    icon: ICON_PATH,
    frame: false,
    transparent: true,
    alwaysOnTop: opts.alwaysOnTop !== false,
    resizable: true,
    skipTaskbar: true,
    hasShadow: false,
    webPreferences: {
      nodeIntegration: false,
      contextIsolation: true,
    },
    backgroundColor: '#00000000',
  });

  win.setBackgroundColor('#00ffffff');
  win._lastLang = opts.lang || opts._lastLang || 'en';
  win.loadURL(chatUrl);
  chatWindow = win;

  win.webContents.on('did-finish-load', () => {
    injectTransparency(win);
    injectDragBar(win, win._lastLang || 'en');
  });

  win.webContents.on('will-navigate', (e, url) => {
    if (url === 'transparent-chat://close') {
      e.preventDefault();
      win.close();
    }
  });

  win.webContents.setWindowOpenHandler(({ url }) => {
    if (url === 'transparent-chat://close') {
      win.close();
      return { action: 'deny' };
    }
    shell.openExternal(url);
    return { action: 'deny' };
  });

  win.on('closed', () => { chatWindow = null; });
}

ipcMain.on('open-chat', (_, { platform, value, width, height, x, y, alwaysOnTop, lang }) => {
  const url = getChatUrl(platform, value);
  if (!url) return;
  createChatWindow(url, { width, height, x, y, alwaysOnTop, lang });
});

ipcMain.on('close-chat', () => {
  if (chatWindow && !chatWindow.isDestroyed()) chatWindow.close();
});

ipcMain.on('chat-set-always-on-top', (_, flag) => {
  if (chatWindow && !chatWindow.isDestroyed()) chatWindow.setAlwaysOnTop(!!flag);
});

app.whenReady().then(createMainWindow);
app.on('window-all-closed', () => app.quit());
