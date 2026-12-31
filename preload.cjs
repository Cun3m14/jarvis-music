const { contextBridge, ipcRenderer } = require("electron");

contextBridge.exposeInMainWorld("jarvisMusic", {
  setPlayerBounds: (bounds) => ipcRenderer.send("player-bounds", bounds),
  command: (name) => ipcRenderer.send("player-command", name),
  onStatus: (callback) => {
    ipcRenderer.on("player-status", (_event, message) => callback(message));
  },
  onRequestBounds: (callback) => {
    ipcRenderer.on("request-player-bounds", callback);
  }
});
