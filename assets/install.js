const dialog = document.querySelector("#install-dialog");
const button = document.querySelector("#install-button");
let installEvent;

window.addEventListener("beforeinstallprompt", (event) => {
  event.preventDefault();
  installEvent = event;
});

function showHelp() {
  const standalone = matchMedia("(display-mode: standalone)").matches || navigator.standalone;
  dialog.querySelector("#already-installed").hidden = !standalone;
  dialog.showModal();
}

button.addEventListener("click", async () => {
  if (installEvent) {
    const prompt = installEvent;
    installEvent = null;
    try {
      await prompt.prompt();
      const result = await prompt.userChoice;
      if (result.outcome === "accepted") return;
    } catch {
      // The manual instructions remain available.
    }
  }
  showHelp();
});

dialog.addEventListener("click", (event) => {
  if (event.target !== dialog) return;
  const rect = dialog.getBoundingClientRect();
  if (event.clientX < rect.left || event.clientX > rect.right ||
      event.clientY < rect.top || event.clientY > rect.bottom) dialog.close();
});

dialog.querySelector("#copy-site").addEventListener("click", async () => {
  const link = new URL("/", location.origin).href;
  const status = dialog.querySelector("#install-status");
  try {
    await navigator.clipboard.writeText(link);
    status.textContent = "Link copied.";
  } catch {
    const input = dialog.querySelector("#install-link");
    input.hidden = false;
    input.value = link;
    input.focus();
    input.select();
    status.textContent = "Select and copy this link.";
  }
});
