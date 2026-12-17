// Inkfold Realms desktop app: opens the game in its own fullscreen window, like an installed game.
// The game files are bundled (game/index.html and game/three.min.js), so it starts without a browser.
// Multiplayer still needs an internet connection. F11 toggles fullscreen, Alt+F4 quits.
const { app, BrowserWindow, session, Menu, shell } = require('electron');
const path = require('path');
const { pathToFileURL } = require('url');

function createWindow() {
  const win = new BrowserWindow({
    width: 1600, height: 900, fullscreen: true, backgroundColor: '#f4ecd8',
    title: 'Inkfold Realms', icon: path.join(__dirname, 'icon.png'), autoHideMenuBar: true,
    webPreferences: { contextIsolation: true, nodeIntegration: false, backgroundThrottling: false }
  });
  Menu.setApplicationMenu(null);
  win.webContents.on('before-input-event', (e, input) => {
    if (input.type === 'keyDown' && input.key === 'F11') { win.setFullScreen(!win.isFullScreen()); e.preventDefault(); }
  });
  // links open in the real browser, never inside the game window
  win.webContents.setWindowOpenHandler(({ url }) => { shell.openExternal(url); return { action: 'deny' }; });
  win.loadFile(path.join(__dirname, 'game', 'index.html'));
}

app.whenReady().then(() => {
  // serve three.js from the bundled copy so the game starts even if the CDN is slow
  const local = pathToFileURL(path.join(__dirname, 'game', 'three.min.js')).href;
  session.defaultSession.webRequest.onBeforeRequest(
    { urls: ['https://cdnjs.cloudflare.com/ajax/libs/three.js/r128/three.min.js'] },
    (d, cb) => cb({ redirectURL: local })
  );
  // let the game capture the mouse and go fullscreen without asking
  session.defaultSession.setPermissionRequestHandler((wc, perm, cb) => cb(['pointerLock', 'fullscreen'].includes(perm)));
  createWindow();
});
app.on('window-all-closed', () => app.quit());
