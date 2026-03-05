const { app, BrowserWindow } = require('electron');
const path = require('path');

let mainWindow;

function createWindow() {
  mainWindow = new BrowserWindow({
    width: 1280,
    height: 800,
    minWidth: 800,
    minHeight: 600,
    // EZ A VARÁZSLAT MAC-RE: Eltünteti a fejlécet, de megtartja a 3 gombot
    titleBarStyle: 'hiddenInset', 
    webPreferences: {
      nodeIntegration: true,
      contextIsolation: false
    }
  });

  mainWindow.loadFile('index.html');

  // Hozzáadunk egy láthatatlan sávot a weboldal tetejéhez, aminél fogva a felhasználó mozgathatja az ablakot
  mainWindow.webContents.on('did-finish-load', () => {
    mainWindow.webContents.insertCSS(`
      /* Mozgatható fejléc terület (hogy arrébb lehessen húzni az ablakot) */
      body::before {
        content: '';
        position: fixed;
        top: 0;
        left: 0;
        width: 100%;
        height: 38px;
        -webkit-app-region: drag;
        z-index: 999999;
        pointer-events: none; /* Ne blokkolja a kattintásokat alatta */
      }
      /* Kivétel a kattintható elemeknek */
      button, a, input, select, textarea {
        -webkit-app-region: no-drag !important;
      }
    `);
  });
}

app.whenReady().then(createWindow);

// Mac-en megszokott működés: az app nem záródik be, ha bezárják az utolsó ablakot (csak a Dockban marad)
app.on('window-all-closed', () => {
  if (process.platform !== 'darwin') {
    app.quit();
  }
});

app.on('activate', () => {
  if (BrowserWindow.getAllWindows().length === 0) {
    createWindow();
  }
});