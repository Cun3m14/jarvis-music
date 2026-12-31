const playerFrame = document.querySelector(".player-frame");
const connectionStatus = document.querySelector("#connection-status");
const sourceStatus = document.querySelector("#source-status");

function syncPlayerBounds() {
  const bounds = playerFrame.getBoundingClientRect();
  window.jarvisMusic.setPlayerBounds({
    x: bounds.x + 1,
    y: bounds.y + 1,
    width: bounds.width - 2,
    height: bounds.height - 2
  });
}

function updateClock() {
  document.querySelector("#clock").textContent = new Intl.DateTimeFormat("de-DE", {
    hour: "2-digit",
    minute: "2-digit"
  }).format(new Date());
}

document.querySelectorAll("[data-command]").forEach((button) => {
  button.addEventListener("click", () => {
    window.jarvisMusic.command(button.dataset.command);
  });
});

window.jarvisMusic.onStatus((message) => {
  connectionStatus.textContent = message;
  sourceStatus.textContent = message.includes("BEREIT") ? "VERBUNDEN" : "VERBINDUNG";
});

window.jarvisMusic.onRequestBounds(syncPlayerBounds);
new ResizeObserver(syncPlayerBounds).observe(document.body);
window.addEventListener("load", syncPlayerBounds);
window.addEventListener("resize", syncPlayerBounds);
updateClock();
setInterval(updateClock, 30_000);
