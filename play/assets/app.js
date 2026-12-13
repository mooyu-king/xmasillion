import { icon } from "./icons.js";
import { QUESTIONS, TIER_NAMES } from "./questions.js";
import {
  ROUNDS, SECONDS, MAX_SCORE, RULES_VERSION, dateKey, localDateKey, currentQuestion, questionById,
  scoreRun, maxScoreForRun, roundSeconds, startRun, extendEndless, recordRound, isSavedRun, canSaveDaily
} from "./game.js";
import { drawScene } from "./scene.js";
import { answerFeedbackDraft, surveyQuestion } from "./answer-feedback.js";
import { mountRoundFeedback } from "./question-feedback.mjs?layout=2";
import { feedbackKey, isScoring, weightFor } from "./round-rules.js";

const panel = document.querySelector("#game-panel");
const stageContent = panel.parentElement;
const overlay = document.querySelector("#start-layer");
const dailyButton = overlay.querySelector('[data-action="daily"]');
const practiceButton = overlay.querySelector('[data-action="practice"]');
const frame = document.querySelector("#village");
const canvas = frame.querySelector("canvas");
const context = canvas.getContext("2d");
const stage = document.querySelector("#game");
const points = document.querySelector("#score");
const route = document.querySelector("#route-status");
const stopDots = document.querySelector("#stop-dots");
const options = document.querySelector("#game-options");
const lengthOption = document.querySelector("#practice-length");
const boardingRules = document.querySelector("#boarding-rules");
const boardingStatus = document.querySelector("#boarding-status");
const scoringHelp = document.querySelector("#scoring-help");
const scoringButtons = options.querySelectorAll('[data-action="scoring"]');

let screen = "home";
let run = null;
let input;
let timeBar;
let timeLabel;
let feedback;
let lastMiss;
let scoring = "crowd";
let opening = false;
let pending = false;
let closeRetry;
const recentRuns = new Map();
const dailyStorageKey = "xmasillion.daily.v" + RULES_VERSION;

const button = (action, glyph, label, style = "secondary") =>
  '<button type="button" class="button ' + style + '" data-action="' + action + '">' + icon(glyph) + label + '</button>';

const escapeText = (value) => String(value).replace(/[&<>"']/g,
  (char) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[char]);

const scoreMode = (value) => value === "rare" ? "Rare" : value === "crowd" ? "Crowd" : "Legacy";
const usesCurrentRules = (active) => active.version === RULES_VERSION;

async function playRequest(path, body) {
  const response = await fetch("/play/api/" + path, {
    signal: AbortSignal.timeout(5000),
    ...(body ? { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(body) } : {})
  });
  const result = await response.json();
  if (!response.ok) throw new Error(result.error || "The answer service is unavailable.");
  return result;
}

function turnRequest(questionId, answer, index = run.rounds.length) {
  return {
    id: run.id, revision: run.revision, scoring: run.scoring, mode: run.mode, day: run.day,
    questionId, answer, index
  };
}

function setScreen(next) {
  screen = next;
  stage.dataset.screen = next;
  panel.hidden = next === "home";
  overlay.hidden = next !== "home";
  stageContent.scrollTop = 0;
  if (next !== "round") delete stage.dataset.result;
  if (next !== "question") delete panel.dataset.urgent;
}

function storedRun(day, key) {
  try {
    const saved = JSON.parse(localStorage.getItem(key) || "null");
    if (!isSavedRun(saved, day)) return null;
    delete saved.pausedRemaining;
    saved.rounds = saved.rounds.map(({ board, examples, ...round }) => round);
    return saved;
  } catch {
    return null;
  }
}

function readDaily() {
  const today = localDateKey();
  const key = dailyStorageKey + "." + scoring;
  const saved = storedRun(today, key);
  const recent = recentRuns.get(key);
  if (recent?.day === today && recent.rounds.length > (saved?.rounds.length ?? -1)) return recent;
  if (saved || scoring === "rare") return saved;
  const oldDay = dateKey();
  return recentRuns.get(dailyStorageKey + ".legacy")?.day === oldDay
    ? recentRuns.get(dailyStorageKey + ".legacy")
    : storedRun(oldDay, dailyStorageKey + ".legacy") ?? storedRun(oldDay, "xmasillion.daily.v3") ??
      storedRun(oldDay, "xmasillion.daily.v2") ?? storedRun(oldDay, "xmasillion.daily");
}

function saveDaily() {
  if (run.mode !== "daily") return;
  const key = dailyStorageKey + "." + (run.scoring ?? "legacy");
  recentRuns.set(key, run);
  if (run.day !== (usesCurrentRules(run) ? localDateKey() : dateKey())) return;
  try {
    const previous = storedRun(run.day, key);
    if (!canSaveDaily(previous, run)) return;
    localStorage.setItem(key, JSON.stringify(run));
  } catch {
    // The player can still complete the game in this tab.
  }
}

function focus(selector) {
  const element = panel.querySelector(selector);
  if (!element) return;
  element.focus({ preventScroll: true });
  const rect = element.getBoundingClientRect();
  if (rect.top < 0 || rect.bottom > window.innerHeight) {
    element.scrollIntoView({ block: "nearest", behavior: "instant" });
  }
}

function focusAnswer() {
  focus("#answer");
  if (feedback.dataset.state === "retry") input.select();
}

function syncProgress() {
  const played = run?.rounds.length ?? 0;
  const total = run?.ids.length ?? ROUNDS;
  points.textContent = String(run ? scoreRun(run) : 0);
  route.textContent = run?.endless ? played + " stops" : played + " of " + total + " stops";
  if (!stopDots) return;
  const count = run?.endless ? ROUNDS : total;
  if (stopDots.childElementCount !== count) {
    stopDots.replaceChildren(...Array.from({ length: count }, () => document.createElement("span")));
  }
  const progress = screen === "question" ? played : Math.max(0, played - 1);
  const offset = run?.endless ? Math.floor(progress / ROUNDS) * ROUNDS : 0;
  Array.from(stopDots.children).forEach((dot, index) => {
    const position = index + offset;
    const completed = run?.rounds[position];
    const state = completed ? (completed.points ? "lit" : "passed")
      : screen === "question" && position === played ? "current" : "waiting";
    dot.dataset.state = state;
    dot.title = "Stop " + (position + 1) + " · " + (completed ? completed.points + " pts" : state === "current" ? "In progress" : "Not played");
  });
}

function updateHomeOptions() {
  const daily = readDaily();
  const label = !daily ? "Play daily" : daily.rounds.length === daily.ids.length ? "Today’s result" : "Resume daily";
  dailyButton.innerHTML = icon(daily ? "arrow" : "play") + label;
  for (const control of scoringButtons) control.setAttribute("aria-pressed", String(control.dataset.scoring === scoring));
  scoringHelp.textContent = (scoring === "crowd" ? "Crowd rewards the most common answers." : "Rare rewards the least common valid answers.") +
    " The timer keeps running when you leave the tab.";
  boardingRules.textContent = daily && !usesCurrentRules(daily)
    ? "Saved journey · " + daily.ids.length + " clues"
    : scoreMode(scoring) + " · " + SECONDS + " seconds per clue";
}

function showHome() {
  setScreen("home");
  boardingSince = performance.now();
  run = null;
  updateHomeOptions();
  dailyButton.disabled = false;
  practiceButton.disabled = false;
  syncProgress();
}

async function goTo(mode) {
  if (screen !== "home" || opening) return;
  opening = true;
  dailyButton.disabled = true;
  practiceButton.disabled = true;
  boardingStatus.textContent = "Opening the game…";
  try {
    const existing = mode === "daily" ? readDaily() : null;
    if (existing) {
      run = existing;
    } else {
      const { revision } = await playRequest("bank");
      const length = lengthOption.value === "endless" ? "endless" : Number(lengthOption.value);
      run = startRun(mode, Date.now(), { revision, id: crypto.randomUUID(), scoring, length });
    }
    if (run.rounds.length === run.ids.length) showResults();
    else if (run.deadline === null) showRound();
    else await enterQuestion(Boolean(existing));
    boardingStatus.textContent = "";
  } catch {
    boardingStatus.textContent = "Could not open the game. Try again.";
  } finally {
    dailyButton.disabled = false;
    practiceButton.disabled = false;
    opening = false;
  }
}

async function enterQuestion(resuming = false) {
  if (usesCurrentRules(run)) {
    // An older save can shorten the first server deadline, but cannot extend it.
    const maxRemainingMs = resuming ? Math.floor(run.deadline - Date.now()) : undefined;
    const { remainingMs, outcome } = await playRequest("question", {
      ...turnRequest(currentQuestion(run).id), maxRemainingMs
    });
    run.deadline = Date.now() + (remainingMs ?? 0);
    if (outcome) return finishRound(outcome);
  } else {
    run.deadline ??= Date.now() + roundSeconds(run) * 1000;
    if (Date.now() >= run.deadline) return finishRound({ kind: "timeout", points: 0 });
  }
  saveDaily();
  showQuestion();
}

async function advance(control) {
  if (opening) return;
  extendEndless(run);
  if (run.rounds.length === run.ids.length) return showResults();

  const status = panel.querySelector("#next-status");
  opening = true;
  control.disabled = true;
  status.textContent = "Opening the next question…";
  try {
    await enterQuestion();
  } catch {
    status.textContent = "Could not open the next question. Try again.";
  } finally {
    opening = false;
    control.disabled = false;
  }
}

function showQuestion() {
  const question = currentQuestion(run);
  if (!question) return;
  setScreen("question");
  panel.innerHTML = '<div class="clue-card"><div class="question-meta"><span>Stop ' +
    (run.rounds.length + 1) + (run.endless ? '' : ' / ' + run.ids.length) +
    (usesCurrentRules(run) ? ' · ' + scoreMode(run.scoring) + ' · ×' + weightFor(run.rounds.length) : '') +
    '</span><span class="timer-label">' + icon("clock") +
    '<strong id="time-label" role="timer" aria-label="Time left">' + roundSeconds(run) + 's</strong></span></div>' +
    '<div class="time-track" aria-hidden="true"><span id="time-fill"></span></div>' +
    '<h2 id="prompt">' + question.title + '</h2></div><form id="answer-form" class="answer-form">' +
    '<label class="sr-only" for="answer">Your answer</label><input id="answer" maxlength="80" placeholder="Type your answer" autocomplete="off" spellcheck="false" enterkeyhint="send" aria-describedby="prompt answer-feedback">' +
    '<div class="answer-controls"><button class="button primary" type="submit">' + icon("check") + 'Submit</button>' +
    button("skip", "skip", "Skip") + '</div></form>' +
    '<p id="answer-feedback" role="status"></p>' +
    (run.endless ? '<div class="question-actions">' + button("end", "back", "End run", "plain") + '</div>' : "");
  input = panel.querySelector("#answer");
  timeLabel = panel.querySelector("#time-label");
  timeBar = panel.querySelector("#time-fill");
  feedback = panel.querySelector("#answer-feedback");
  closeRetry = undefined;
  lastMiss = usesCurrentRules(run) ? run.pendingMiss ?? "" : "";
  input.addEventListener("input", () => {
    if (!feedback.textContent) return;
    feedback.textContent = "";
    delete feedback.dataset.state;
    input.removeAttribute("aria-invalid");
  });
  syncProgress();
  tick();
  focus("#answer");
}

function finishRound(outcome) {
  if (usesCurrentRules(run)) {
    if (!outcome.points && run.pendingMiss) outcome.missed = run.pendingMiss;
    delete run.pendingMiss;
  }
  if (!recordRound(run, outcome)) return;
  saveDaily();
  showRound();
}

function showRound() {
  setScreen("round");
  const round = run.rounds.at(-1);
  stage.dataset.result = round.kind;
  const title = round.kind === "match" ? round.answer : (round.kind === "timeout" ? "Time’s up" : "Stop skipped");
  const tierName = round.kind === "match" ? round.band ?? TIER_NAMES[round.tier] : "No score";
  const question = questionById(run.ids[run.rounds.length - 1]);
  const draft = !usesCurrentRules(run) && !round.points && lastMiss ? answerFeedbackDraft("missing", question, run, lastMiss) : null;
  const canReport = usesCurrentRules(run) && round.source && round.missed && !round.reported;
  const next = button("next", "arrow", !run.endless && run.rounds.length === run.ids.length ? "See results" : "Next stop", "primary");
  const extra = [
    canReport ? button("report", "mail", "Report answer") : "",
    draft ? '<a class="button secondary" id="report-answer">' + icon("mail") + 'Report by email</a>' : "",
    run.endless ? button("end", "back", "End run") : ""
  ].filter(Boolean);
  const resultIcon = icon(round.kind === "match" ? "snow" : round.kind === "timeout" ? "clock" : "skip");
  panel.innerHTML = '<div class="round-detail"><div class="answer-reveal">' +
    '<span class="reveal-icon">' + resultIcon + '</span><div><p class="question-meta">' + tierName +
    '</p><h2>' + escapeText(title) + '</h2></div><div class="round-points"' +
    (round.kind === "match" ? ' data-tier="' + (round.tier ?? (round.base >= 75 ? 3 : 1)) + '"' : '') +
    '><strong>' + (round.points ? "+" : "") + round.points + '</strong><span> pts</span></div></div>' +
    (round.weight ? '<p>' + round.base + ' base points × ' + round.weight +
      (round.source === "players" ? ' · Player rankings' : ' · Estimated ranking') + '</p>' : '') +
    (round.readAs ? '<p>We read “' + escapeText(round.readAs) + '” as “' + escapeText(round.answer) + '”.</p>' : '') +
    '<p class="revealed-clue">' + question.title + '</p>' +
    (extra.length ? '<div class="action-group round-actions">' + next + extra.join("") + '</div>' : next) +
    '<p id="report-status" role="status">' + (round.reported ? 'Answer reported for review.' : '') + '</p>' +
    '<p id="next-status" role="status"></p></div>';
  lastMiss = "";
  if (draft) panel.querySelector("#report-answer").href = draft.href;
  syncProgress();
  focus('[data-action="next"]');
}

function trialQuestion(active) {
  if (!usesCurrentRules(active)) return surveyQuestion(active.day);
  const seen = new Set(active.ids.slice(0, active.rounds.length));
  const offset = Math.floor(Date.parse(active.day + "T00:00:00Z") / (7 * 86_400_000));
  for (let index = 0; index < QUESTIONS.length; index++) {
    const question = QUESTIONS[(offset + index) % QUESTIONS.length];
    if (!seen.has(question.id)) return question;
  }
  return null;
}

function scoreLabel(active) {
  const maximum = maxScoreForRun(active);
  return maximum ? ' / ' + maximum + ' points' : ' points';
}

function showResults() {
  setScreen("results");
  const score = scoreRun(run);
  const survey = run.trialSubmitted ? null : trialQuestion(run);
  const current = usesCurrentRules(run);
  panel.innerHTML = '<div class="result-top"><div><p class="eyebrow">' + scoreMode(run.scoring) + ' · ' + (run.mode === "daily" ? "Daily journey" : "Practice journey") +
    '</p><h2>Journey complete</h2><p><strong class="big-score">' + score + '</strong>' + scoreLabel(run) + '</p></div></div>' +
    '<div class="action-group round-result-actions">' + button("share", "share", "Copy result", "primary") + button("home", "back", "Back to start") + '<div id="round-feedback"></div></div>' +
    '<p id="copy-status" role="status"></p><textarea id="share-text" aria-label="Result to copy" readonly hidden></textarea>' +
    (run.trialSubmitted ? '<p class="trial-question">Your optional response was recorded.</p>' : '') +
    (survey ? '<section class="trial-question" aria-labelledby="trial-title"><h3 id="trial-title">Try a new clue</h3>' +
    '<p>Give the first answer that comes to mind. This optional question has no score.' +
    (current ? '' : ' Your email app opens and you choose whether to send.') + '</p>' +
    '<label for="trial-answer">' + survey.title + '</label><form class="answer-form" id="trial-form">' +
    '<input id="trial-answer" name="answer" maxlength="80" enterkeyhint="send" required>' +
    '<button class="button secondary" type="submit">' + icon(current ? "check" : "mail") +
    (current ? 'Send answer' : 'Email answer') + '</button></form>' +
    '<p id="trial-status" role="status"></p><textarea id="trial-draft" aria-label="Trial answer to copy" readonly hidden></textarea></section>' : '') +
    '<h3>Review your answers</h3><ol class="review-list">' + run.rounds.map((round, index) => {
      const question = questionById(run.ids[index]);
      const mark = round.kind === "match" ? round.answer : (round.kind === "skip" ? "Skipped" : "Timed out");
      return '<li><div><span class="review-number">' + (index + 1) + '</span> ' + question.title +
        '<small>' + escapeText(mark) + '</small></div><strong>' + round.points + ' pts</strong></li>';
    }).join("") + '</ol>';
  mountRoundFeedback(panel.querySelector("#round-feedback"), {
    game: "Christmas Krillion",
    site: "https://xmasillion.com/play/",
    day: run.day,
    mode: run.mode + " / " + scoreMode(run.scoring),
    version: "Rules " + run.version,
    rounds: run.rounds.map((round, index) => {
      const question = questionById(run.ids[index]);
      return {
        id: question.id,
        prompt: question.title,
        answer: round.readAs || round.missed || round.answer,
        points: round.points
      };
    })
  }, 'button secondary');
  syncProgress();
  focus('[data-action="share"]');
}

function tick() {
  if (screen !== "question") return;
  const remaining = Math.max(0, Math.min(roundSeconds(run) * 1000, run.deadline - Date.now()));
  const text = Math.ceil(remaining / 1000) + "s";
  if (timeLabel.textContent !== text) timeLabel.textContent = text;
  if (remaining <= 5000) panel.dataset.urgent = "true";
  else delete panel.dataset.urgent;
  timeBar.style.transform = "scaleX(" + (remaining / (roundSeconds(run) * 1000)) + ")";
  if (remaining === 0 && !pending && !closeRetry) void settle("", "timeout");
}

let sceneProgress = 0;
let sceneScore = 0;
let sceneStep = 0;
let sceneVisible = true;
let boardingSince = 0;
let lastSceneScreen;
let lastReducedMotion;
const reduced = matchMedia("(prefers-reduced-motion: reduce)");
let lastFrame = 0;

function animate(timestamp) {
  if (context && sceneVisible && (timestamp - lastFrame >= 42 || lastFrame === 0)) {
    const progress = run?.endless ? Math.min(run.rounds.length / ROUNDS, 1) : run ? run.rounds.length / run.ids.length : 0;
    const target = Math.min(progress + (run && screen === "question" ? 0.02 : 0), 1);
    const targetScore = run ? Math.min(scoreRun(run) / (maxScoreForRun(run) ?? MAX_SCORE), 1) : 0;
    const reducedMotion = reduced.matches;
    const shouldDraw = !reducedMotion || sceneProgress !== target || sceneScore !== targetScore ||
      screen !== lastSceneScreen || reducedMotion !== lastReducedMotion;
    if (shouldDraw) {
      sceneProgress = reducedMotion ? target : sceneProgress + (target - sceneProgress) * 0.18;
      if (Math.abs(target - sceneProgress) < 0.002) sceneProgress = target;
      sceneScore = targetScore;
      const boardingElapsed = screen === "home" ? (reducedMotion ? 0 : timestamp - boardingSince) : undefined;
      drawScene((x, y, width, height, color, opacity) => {
        if (context.globalAlpha !== opacity) context.globalAlpha = opacity;
        context.fillStyle = color;
        context.fillRect(x, y, width, height);
      }, { progress: sceneProgress, score: sceneScore, maxScore: 1, frame: reducedMotion ? 0 : ++sceneStep, boardingElapsed });
      frame.dataset.rendered = "true";
      lastSceneScreen = screen;
      lastReducedMotion = reducedMotion;
    }
    lastFrame = timestamp;
  }
  requestAnimationFrame(animate);
}

async function copyResult() {
  const copiedRun = run;
  const symbols = new Map([[0, "▫"], [10, "▧"], [25, "◈"], [50, "✧"], [75, "✦"], [100, "★"]]);
  const stars = copiedRun.rounds.map((round) => symbols.get(round.base ?? round.points)).join(" ");
  const max = maxScoreForRun(copiedRun);
  const text = "Xmasillion · " + scoreMode(copiedRun.scoring) + " · " + (copiedRun.mode === "daily" ? copiedRun.day : "Practice") + "\n" +
    scoreRun(copiedRun) + (max ? "/" + max : "") + " points\n" + stars + "\n" + new URL(location.pathname, location.origin).href;
  try {
    await navigator.clipboard.writeText(text);
    if (run === copiedRun) panel.querySelector("#copy-status").textContent = "Result copied.";
  } catch {
    if (run !== copiedRun) return;
    const box = panel.querySelector("#share-text");
    box.hidden = false;
    box.value = text;
    box.focus();
    box.select();
    panel.querySelector("#copy-status").textContent = "Select and copy this result.";
  }
}

function showMiss(outcome, answer) {
  if (outcome.kind === "miss") {
    if (usesCurrentRules(run)) {
      const key = feedbackKey(answer);
      if (key) {
        lastMiss = key;
        run.pendingMiss = key;
        saveDaily();
      }
    } else {
      lastMiss = answer;
    }
    if (!reduced.matches) {
      input.animate?.([{ transform: "translateX(0)" }, { transform: "translateX(-4px)" },
        { transform: "translateX(4px)" }, { transform: "translateX(0)" }], { duration: 170 });
    }
  }
  input.setAttribute("aria-invalid", "true");
  feedback.dataset.state = "retry";
  feedback.textContent = outcome.kind === "empty"
    ? "Type an answer first."
    : "“" + answer + "” isn’t on this question’s answer list. Try a different answer.";
  if (!input.readOnly) focusAnswer();
}

async function settle(answer, close) {
  if (screen !== "question" || pending) return;
  const active = run;
  const currentRules = usesCurrentRules(active);
  close = closeRetry ?? close;
  if (!currentRules && Date.now() >= active.deadline) close = "timeout";
  if (!close && !answer) {
    showMiss({ kind: "empty" }, answer);
    return;
  }
  if (!currentRules && close) return finishRound({ kind: close, points: 0 });
  const submit = panel.querySelector('#answer-form button[type="submit"]');
  const pass = panel.querySelector('[data-action="skip"]');
  pending = true;
  input.readOnly = true;
  submit.disabled = true;
  pass.disabled = true;
  if (close === "timeout") {
    timeLabel.textContent = "0s";
    timeBar.style.transform = "scaleX(0)";
  }
  delete feedback.dataset.state;
  input.removeAttribute("aria-invalid");
  feedback.textContent = close ? "Closing this question…" : "Checking your answer…";
  try {
    const request = turnRequest(currentQuestion(active).id, answer);
    const { board, examples, ...outcome } = currentRules
      ? await playRequest("answer", { ...request, close })
      : await playRequest("legacy-answer", { ...request, version: active.version });
    if (run !== active || screen !== "question") return;
    closeRetry = undefined;
    if (outcome.kind === "active") {
      run.deadline = Date.now() + outcome.remainingMs;
      feedback.textContent = "";
      saveDaily();
    } else if (outcome.kind === "match") {
      if (outcome.corrected && outcome.submitted) {
        outcome.readAs = feedbackKey(answer) === outcome.submitted ? answer : outcome.submitted;
      }
      finishRound(outcome);
    } else if (outcome.kind === "timeout" || outcome.kind === "skip") {
      finishRound(outcome);
    } else {
      showMiss(outcome, answer);
    }
  } catch {
    if (run !== active || screen !== "question") return;
    if (close) {
      closeRetry = close;
      pass.innerHTML = icon("arrow") + "Retry";
      feedback.textContent = "The service could not close this question. Retry to keep the recorded result.";
    } else feedback.textContent = "Could not check that answer. Try again while time remains.";
  } finally {
    pending = false;
    input.readOnly = false;
    submit.disabled = false;
    pass.disabled = false;
    if (screen === "question") {
      if (closeRetry) focus('[data-action="skip"]');
      else focusAnswer();
    }
    tick();
  }
}

async function sendReport(control) {
  const active = run;
  const round = active.rounds.at(-1);
  const index = active.rounds.length - 1;
  const status = panel.querySelector("#report-status");
  control.disabled = true;
  try {
    await playRequest("report", turnRequest(active.ids[index], round.missed, index));
    round.reported = true;
    if (run === active) saveDaily();
    status.textContent = "Answer reported for review.";
    control.innerHTML = icon("check") + "Reported";
  } catch (error) {
    status.textContent = error.message;
    control.disabled = false;
  }
}

async function sendTrial(form) {
  const active = run;
  const question = trialQuestion(run);
  const value = form.elements.answer.value.trim();
  const status = panel.querySelector("#trial-status");
  if (!usesCurrentRules(run)) {
    const draft = answerFeedbackDraft("survey", question, run, value);
    const copy = panel.querySelector("#trial-draft");
    if (!draft) {
      status.textContent = "Type one answer first.";
      copy.hidden = true;
      return;
    }
    copy.value = draft.body;
    copy.hidden = false;
    status.textContent = "If your email app does not open, copy this text and send it to the address on our Contact page.";
    location.href = draft.href;
    return;
  }
  const control = form.querySelector("button");
  if (control.disabled) return;
  control.disabled = true;
  try {
    await playRequest("survey", turnRequest(question.id, value, 0));
    active.trialSubmitted = true;
    if (run === active) saveDaily();
    status.textContent = "Thanks. Your response was recorded.";
    form.hidden = true;
    form.previousElementSibling.hidden = true;
  } catch (error) {
    status.textContent = error.message;
    control.disabled = false;
  }
}

stage.addEventListener("submit", (event) => {
  if (event.target.id === "trial-form" && screen === "results") {
    event.preventDefault();
    void sendTrial(event.target);
  } else if (event.target.id === "answer-form") {
    event.preventDefault();
    if (screen === "question") void settle(input.value.trim());
  }
});

stage.addEventListener("click", (event) => {
  const control = event.target.closest("[data-action]");
  const action = control?.dataset.action;
  if (action === "scoring" && screen === "home" && !opening && isScoring(control.dataset.scoring)) {
    scoring = control.dataset.scoring;
    updateHomeOptions();
  }
  if (action === "daily" || action === "practice") void goTo(action);
  if (action === "skip" && screen === "question") void settle("", "skip");
  if (action === "next" && screen === "round") void advance(control);
  if (action === "end" && run?.endless && !pending && !opening && ["question", "round"].includes(screen)) showResults();
  if (action === "report" && screen === "round" && !control.disabled) void sendReport(control);
  if (action === "share" && screen === "results") void copyResult();
  if (action === "home") {
    showHome();
    dailyButton.focus();
  }
});

document.addEventListener("visibilitychange", tick);
window.addEventListener("pageshow", tick);
if ("IntersectionObserver" in window) {
  new IntersectionObserver(([entry]) => { sceneVisible = entry.isIntersecting; }).observe(frame);
}

showHome();
// Signal only after the controls are bound. The partner response restricts frame ancestors.
if (document.body.classList.contains("play-partner")) {
  if (parent === window) {
    document.body.classList.remove("play-partner");
    document.querySelector(".partner-banner").hidden = true;
  } else if (document.referrer) {
    const source = new URL(document.referrer);
    if (source.origin !== "null") parent.postMessage("xmasillion:ready", source.origin);
  }
}
setInterval(tick, 100);
requestAnimationFrame(animate);
