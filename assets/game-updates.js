const button = document.querySelector("#pause-updates");
const updates = button.closest(".game-updates");

button.addEventListener("click", () => {
  const paused = updates.toggleAttribute("data-paused");
  const label = paused ? "Resume updates" : "Pause updates";
  button.setAttribute("aria-pressed", String(paused));
  button.setAttribute("aria-label", label);
  button.title = label;
  button.querySelector("[data-pause]").hidden = paused;
  button.querySelector("[data-resume]").hidden = !paused;
});
