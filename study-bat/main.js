const { app, BrowserWindow } = require("electron");
const path = require("path");

function createWindow() {
  const win = new BrowserWindow({
    width: 420,
    height: 720,
    title: "Study Bat",
    icon: path.join(__dirname, "icon emily.ico")   // your icon
  });

  win.on("page-title-updated", (event) => event.preventDefault());
  win.loadFile("index.html");
}

app.whenReady().then(createWindow);