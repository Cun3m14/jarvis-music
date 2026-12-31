const { app, BrowserWindow, WebContentsView, ipcMain, shell } = require("electron");
const path = require("node:path");

const MUSIC_URL = "https://music.youtube.com/";
const WINDOW_PARTITION = "persist:youtube-music";

let mainWindow;
let playerView;

function isYouTubeOrGoogleUrl(value) {
  try {
    const url = new URL(value);
    if (url.protocol !== "https:") return false;

    const host = url.hostname.toLowerCase();
    return (
      host === "youtube.com" ||
      host.endsWith(".youtube.com") ||
      host === "google.com" ||
      host.endsWith(".google.com")
    );
  } catch {
    return false;
  }
}

function sendStatus(message) {
  if (mainWindow && !mainWindow.isDestroyed()) {
    mainWindow.webContents.send("player-status", message);
  }
}

function openExternal(url) {
  if (!url.startsWith("https://")) return;
  shell.openExternal(url).catch((error) => {
    sendStatus(`Link konnte nicht geöffnet werden: ${error.message}`);
  });
}

function createWindow() {
  mainWindow = new BrowserWindow({
    width: 1440,
    height: 920,
    minWidth: 1040,
    minHeight: 680,
    backgroundColor: "#071011",
    title: "JARVIS Music",
    webPreferences: {
      preload: path.join(__dirname, "preload.cjs"),
      contextIsolation: true,
      nodeIntegration: false,
      sandbox: true
    }
  });

  playerView = new WebContentsView({
    webPreferences: {
      partition: WINDOW_PARTITION,
      contextIsolation: true,
      nodeIntegration: false,
      sandbox: true
    }
  });
  mainWindow.contentView.addChildView(playerView);

  playerView.webContents.setWindowOpenHandler(({ url }) => {
    if (isYouTubeOrGoogleUrl(url)) {
      return { action: "allow" };
    }

    openExternal(url);
    return { action: "deny" };
  });

  playerView.webContents.on("will-navigate", (event, url) => {
    if (!isYouTubeOrGoogleUrl(url)) {
      event.preventDefault();
      openExternal(url);
    }
  });

  playerView.webContents.on("did-start-loading", () => {
    sendStatus("VERBINDE MIT YOUTUBE MUSIC");
  });

  playerView.webContents.on("did-finish-load", () => {
    sendStatus("YOUTUBE MUSIC BEREIT");
  });

  playerView.webContents.on(
    "did-fail-load",
    (_event, errorCode, errorDescription, _validatedURL, isMainFrame) => {
      if (isMainFrame && errorCode !== -3) {
        sendStatus(`VERBINDUNG FEHLGESCHLAGEN: ${errorDescription}`);
      }
    }
  );

  mainWindow.webContents.on("did-finish-load", () => {
    mainWindow.webContents.send("request-player-bounds");
  });

  mainWindow.on("resize", () => {
    mainWindow.webContents.send("request-player-bounds");
  });

  mainWindow.on("closed", () => {
    mainWindow = null;
    playerView = null;
  });

  mainWindow.loadFile("index.html");
  playerView.webContents.loadURL(MUSIC_URL);
}

ipcMain.on("player-bounds", (event, bounds) => {
  if (
    !mainWindow ||
    !playerView ||
    event.sender !== mainWindow.webContents ||
    !bounds ||
    ![bounds.x, bounds.y, bounds.width, bounds.height].every(Number.isFinite)
  ) {
    return;
  }

  const x = Math.max(0, Math.round(bounds.x));
  const y = Math.max(0, Math.round(bounds.y));
  const width = Math.max(0, Math.round(bounds.width));
  const height = Math.max(0, Math.round(bounds.height));
  playerView.setBounds({ x, y, width, height });
});

ipcMain.on("player-command", (event, command) => {
  if (!playerView || event.sender !== mainWindow?.webContents) return;

  if (command === "reload") {
    playerView.webContents.reload();
  } else if (command === "home") {
    playerView.webContents.loadURL(MUSIC_URL);
  } else if (command === "back" && playerView.webContents.canGoBack()) {
    playerView.webContents.goBack();
  }
});

app.whenReady().then(() => {
  app.setAppUserModelId("com.cun3m14.jarvismusic");
  createWindow();

  app.on("activate", () => {
    if (BrowserWindow.getAllWindows().length === 0) createWindow();
  });
});

app.on("window-all-closed", () => {
  if (process.platform !== "darwin") app.quit();
});
