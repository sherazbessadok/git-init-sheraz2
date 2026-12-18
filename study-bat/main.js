const { app, BrowserWindow } = require("electron");

function createWindow() {
  const win = new BrowserWindow({
    width: 420,
    height: 720,
    title: "Study Bat"              
  });

 
  win.on("page-title-updated", (event) => event.preventDefault());

  win.loadFile("index.html");
}

app.whenReady().then(createWindow);