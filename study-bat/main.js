const { app, BrowserWindow } = require("electron");

function createWindow() {
  const win = new BrowserWindow({ width: 420, height: 720 });
  win.loadFile("index.html");   // opens your page in an app window
}

app.whenReady().then(createWindow);