const { app, BrowserWindow, Menu } = require('electron');
const path = require('path');

if (!app.requestSingleInstanceLock()) app.quit();

function createWindow() {
  const win = new BrowserWindow({
    width: 520, height: 940, minWidth: 360, minHeight: 600,
    title: 'Maurício Finanças',
    icon: path.join(__dirname, 'icon.png'),
    backgroundColor: '#001b16',
    autoHideMenuBar: true
  });
  Menu.setApplicationMenu(null);
  win.loadFile(path.join(__dirname, 'index.html'));
}
app.whenReady().then(createWindow);
app.on('window-all-closed', () => app.quit());
