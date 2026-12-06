const player = document.querySelector("#preview-player");
const full = player.querySelector("#game-fullscreen");
const share = player.querySelector("#share-game");
const dialog = player.querySelector("#game-share-dialog");
const link = dialog.querySelector("#game-share-url");
const status = dialog.querySelector("#game-share-status");
const canonical = document.querySelector('link[rel="canonical"]')?.href;
const shareUrl = new URL(canonical ?? location.pathname, location.href);
const gameTitle = player.dataset.gameTitle ?? "Xmasillion Christmas trivia";
shareUrl.hash = "game";
const isLocal = ["localhost", "127.0.0.1", "[::1]"].includes(shareUrl.hostname);
link.value = shareUrl.href;

if (!isLocal) {
  const x = new URL("https://x.com/intent/tweet");
  x.searchParams.set("text", "Play " + gameTitle);
  x.searchParams.set("url", shareUrl.href);
  dialog.querySelector("#share-x").href = x.href;
}

share.addEventListener("click", () => {
  status.textContent = isLocal ? "This preview link only works on this device." : "";
  if (!dialog.open) dialog.showModal();
});

dialog.addEventListener("close", () => share.focus());
dialog.addEventListener("click", (event) => {
  if (event.target !== dialog) return;
  const { left, right, top, bottom } = dialog.getBoundingClientRect();
  if (event.clientX < left || event.clientX > right || event.clientY < top || event.clientY > bottom) dialog.close();
});

dialog.querySelector("#copy-game-link").addEventListener("click", async () => {
  try {
    await navigator.clipboard.writeText(shareUrl.href);
    status.textContent = isLocal ? "Preview link copied. It only works on this device." : "Game link copied.";
  } catch {
    link.focus();
    link.select();
    status.textContent = "Select and copy the game link.";
  }
});

const obscured = new Set();
function syncFullscreen() {
  const expanded = player.hasAttribute("data-expanded");
  const active = expanded || document.fullscreenElement === player;
  document.body.classList.toggle("game-expanded", expanded);
  if (expanded && obscured.size === 0) {
    for (let branch = player; branch !== document.body; branch = branch.parentElement) {
      for (const sibling of branch.parentElement.children) {
        if (sibling !== branch && !sibling.hasAttribute("inert")) {
          sibling.setAttribute("inert", "");
          obscured.add(sibling);
        }
      }
    }
  } else if (!expanded) {
    for (const sibling of obscured) sibling.removeAttribute("inert");
    obscured.clear();
  }
  const label = active ? "Exit full screen" : "Full screen";
  full.setAttribute("aria-pressed", String(active));
  full.setAttribute("aria-label", label);
  full.title = label;
  full.querySelector("[data-expand]").hidden = active;
  full.querySelector("[data-shrink]").hidden = !active;
}

let changingFullscreen = false;
full.addEventListener("click", async () => {
  if (changingFullscreen) return;
  changingFullscreen = true;
  try {
    if (document.fullscreenElement === player) {
      await document.exitFullscreen();
    } else if (player.hasAttribute("data-expanded")) {
      player.removeAttribute("data-expanded");
    } else if (document.fullscreenEnabled && player.requestFullscreen) {
      try {
        await player.requestFullscreen();
      } catch {
        player.setAttribute("data-expanded", "");
      }
    } else {
      player.setAttribute("data-expanded", "");
    }
  } finally {
    changingFullscreen = false;
    syncFullscreen();
  }
});

document.addEventListener("fullscreenchange", syncFullscreen);
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && !dialog.open && player.hasAttribute("data-expanded")) {
    player.removeAttribute("data-expanded");
    syncFullscreen();
    full.focus();
  }
});
