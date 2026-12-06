const cover = document.querySelector("#fort-cover");
const launch = document.querySelector("#launch-fortillion");
const frame = document.querySelector("#fort-frame");
const status = document.querySelector("#fort-status");

launch.hidden = false;
launch.addEventListener("click", () => {
  const player = frame.content.firstElementChild.cloneNode(true);
  status.textContent = "Use Open full player if the embedded game does not appear.";
  cover.replaceWith(player);
  player.focus({ preventScroll: true });
}, { once: true });

const modeGuide = document.querySelector("#fort-mode");
const tip = document.querySelector("#fort-mode-tip");
const modeButtons = [...modeGuide.querySelectorAll("[data-mode]")];
const tips = {
  rare: "Recall a valid place outside your squad’s usual route. Check its chapter, then submit before time runs out.",
  crowd: "Start with a recognizable place that regular players are likely to remember. Verify it belongs to the chapter in the clue."
};

modeGuide.hidden = false;
for (const button of modeButtons) {
  button.addEventListener("click", () => {
    for (const option of modeButtons) option.setAttribute("aria-pressed", String(option === button));
    tip.textContent = tips[button.dataset.mode];
  });
}
