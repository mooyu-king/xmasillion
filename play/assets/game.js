import { DATED_SETS, DAILY_SETS, LEGACY_QUESTIONS, POINTS, QUESTIONS, VERSION_2_QUESTIONS } from "./questions.js";
import { bandName, isScoring, normalize, weightFor, WEIGHTS } from "./round-rules.js";

export { normalize };

export const ROUNDS = 10;
export const SECONDS = 30;
export const MAX_SCORE = WEIGHTS.reduce((sum, weight) => sum + weight * 100, 0);
export const RULES_VERSION = 4;
const DAY = 86_400_000;
const FIRST_CYCLE_DAY = Date.UTC(2026, 11, 4) / DAY;
const LEGACY_ROUNDS = 7;
const byId = new Map([...LEGACY_QUESTIONS, ...QUESTIONS, ...Object.values(DATED_SETS).flatMap(Object.values)].map((question) => [question.id, question]));

export function dateKey(now = Date.now()) {
  return new Date(now).toISOString().slice(0, 10);
}

export function localDateKey(now = Date.now()) {
  const date = new Date(now);
  return [date.getFullYear(), date.getMonth() + 1, date.getDate()]
    .map((part, index) => String(part).padStart(index === 0 ? 4 : 2, "0")).join("-");
}

export function dailyQuestions(day, version = RULES_VERSION) {
  const date = Date.parse(day + "T00:00:00Z");
  if (!Number.isFinite(date) || dateKey(date) !== day) return [];
  const utcDay = date / DAY;
  if (version === 3 || version === RULES_VERSION) {
    return DAILY_SETS[cycleIndex(utcDay - FIRST_CYCLE_DAY, DAILY_SETS.length)].map((q, i) =>
      version === RULES_VERSION ? DATED_SETS[day]?.[i] ?? (day === "2026-12-30" ? byId.get({"0":337,"1":338,"2":339,"3":340,"4":341,"7":342,"9":343}[i]) : null) ?? (day === "2026-12-29" ? byId.get({"0":330,"1":331,"2":332,"4":333,"5":334,"6":335,"7":336}[i]) : null) ?? (day === "2026-12-28" ? byId.get({"0":323,"1":324,"3":325,"5":326,"6":327,"8":328,"9":329}[i]) : null) ?? (day === "2026-12-27" ? byId.get({"0":305,"1":306,"2":313,"4":316,"5":317,"7":321,"8":322}[i]) : null) ?? (day === "2026-12-26" ? byId.get({"1":282,"2":285,"4":289,"5":295,"6":296,"8":297,"9":304}[i]) : null) ?? q : q);
  }
  if (version !== 1 && version !== 2) return [];
  const bank = version === 1 ? LEGACY_QUESTIONS : VERSION_2_QUESTIONS;
  const start = cycleIndex(utcDay, bank.length / LEGACY_ROUNDS) * LEGACY_ROUNDS;
  return bank.slice(start, start + LEGACY_ROUNDS);
}

function cycleIndex(day, length) {
  return ((day % length) + length) % length;
}

const tokenPattern = /^[0-9a-f]{8}(?:-[0-9a-f]{4}){3}-[0-9a-f]{12}$/i;

// The last local Christmas day ends at noon UTC on the following date (UTC-12).
export function practiceBank(now = Date.now()) {
  return QUESTIONS.concat(Object.entries(DATED_SETS)
    .filter(([day]) => Date.parse(day) + DAY * 1.5 <= now)
    .flatMap(([, questions]) => Object.values(questions)));
}
export function practiceQuestions(random = Math.random, length = ROUNDS, now = Date.now()) {
  const pool = practiceBank(now);
  return Array.from({ length }, () => {
    const index = Math.floor(random() * pool.length);
    return pool.splice(index, 1)[0];
  });
}

function withoutArticle(text) {
  return text.replace(/^(the|a|an) /, "");
}

function distance(a, b) {
  let previous = Array.from({ length: b.length + 1 }, (_, index) => index);
  for (let i = 1; i <= a.length; i++) {
    const next = [i];
    for (let j = 1; j <= b.length; j++) {
      next[j] = Math.min(previous[j] + 1, next[j - 1] + 1, previous[j - 1] + Number(a[i - 1] !== b[j - 1]));
    }
    previous = next;
  }
  return previous[b.length];
}

export function judge(question, value) {
  const typed = normalize(value);
  if (!typed || value.length > 80) return { kind: "empty" };

  let closest = null;
  let nearest = typed.length >= 8 ? 2 : 1;
  let tied = false;
  let articleMatch = null;
  let articleConflict = false;
  const core = withoutArticle(typed);
  for (const [tier, options] of question.answers.entries()) {
    for (const option of options) {
      const match = { kind: "match", answer: option.label, tier, points: POINTS[tier] };
      for (const alias of [option.label, ...option.aliases]) {
        const key = normalize(alias);
        if (key === typed) return match;
        if (question.id >= 101 && withoutArticle(key) === core) {
          if (articleMatch && articleMatch.answer !== match.answer) articleConflict = true;
          articleMatch = match;
        }
        if (typed.length < 4 || Math.abs(typed.length - key.length) > nearest) continue;
        const edits = distance(typed, key);
        if (edits > nearest) continue;
        if (closest && edits === nearest) {
          if (closest.answer !== match.answer) tied = true;
        } else {
          closest = match;
          nearest = edits;
          tied = false;
        }
      }
    }
  }
  if (articleMatch) return articleConflict ? { kind: "miss" } : articleMatch;
  if (closest && !tied) return { kind: "suggest", answer: closest.answer };
  return { kind: "miss" };
}

export function startRun(mode, now = Date.now(), { scoring = "crowd", length = ROUNDS, revision = 0, id } = {}) {
  const day = localDateKey(now);
  const endless = mode === "practice" && length === "endless";
  const questions = mode === "daily" ? dailyQuestions(day) : practiceQuestions(Math.random, endless ? practiceBank(now).length : length, now);
  return { version: RULES_VERSION, mode, scoring, revision, id, day, endless,
    ids: questions.map(({ id: questionId }) => questionId), rounds: [], deadline: now + SECONDS * 1000 };
}

export function roundSeconds(run) {
  return run.version === RULES_VERSION ? SECONDS : 25;
}

export function extendEndless(run, now = Date.now()) {
  if (run.endless && run.rounds.length === run.ids.length) {
    const next = practiceQuestions(Math.random, practiceBank(now).length, now).map(({ id }) => id);
    if (next[0] === run.ids.at(-1)) [next[0], next[1]] = [next[1], next[0]];
    run.ids.push(...next);
  }
}

export function currentQuestion(run) {
  return byId.get(run.ids[run.rounds.length]);
}

export function questionById(id) {
  return byId.get(id);
}

export function scoreRun(run) {
  return run.rounds.reduce((total, round) => total + round.points, 0);
}

export function maxScoreForRun(run) {
  if (run.endless) return null;
  if (run.version !== RULES_VERSION) return run.ids.length * POINTS.at(-1);
  return run.ids.reduce((total, _, index) => total + weightFor(index) * 100, 0);
}

export function canSaveDaily(previous, candidate) {
  if (!previous) return true;
  if (previous.version !== candidate.version || previous.day !== candidate.day ||
      previous.scoring !== candidate.scoring || previous.revision !== candidate.revision ||
      previous.id !== candidate.id ||
      previous.ids.length !== candidate.ids.length ||
      previous.ids.some((id, index) => id !== candidate.ids[index])) return false;
  if (previous.rounds.length > candidate.rounds.length) return false;
  const samePrefix = previous.rounds.every((round, index) => {
    const current = candidate.rounds[index];
    return round.kind === current.kind && round.answer === current.answer && round.points === current.points;
  });
  if (!samePrefix) return false;
  return previous.rounds.length !== candidate.rounds.length ||
    previous.deadline === null || previous.deadline === candidate.deadline ||
    (typeof previous.id === "string" && previous.id === candidate.id);
}

export function recordRound(run, outcome) {
  if (!currentQuestion(run) || run.deadline === null) return false;
  run.rounds.push(outcome);
  run.deadline = null;
  delete run.pausedRemaining;
  return true;
}

export function acceptAnswer(run, value, now = Date.now()) {
  const question = currentQuestion(run);
  if (!question || run.deadline === null) return { kind: "closed" };
  if (now >= run.deadline) {
    recordRound(run, { kind: "timeout", points: 0 });
    return { kind: "timeout" };
  }
  const outcome = judge(question, value);
  if (outcome.kind === "match") recordRound(run, outcome);
  return outcome;
}

export function isSavedRun(value, day) {
  if (!value || ![1, 2, 3, RULES_VERSION].includes(value.version) ||
      value.mode !== "daily" || value.day !== day) return false;
  const current = value.version === RULES_VERSION;
  if (current && (!isScoring(value.scoring) || !Number.isSafeInteger(value.revision) || value.revision < 0 ||
      typeof value.id !== "string" || !tokenPattern.test(value.id) || value.endless)) return false;
  const expected = dailyQuestions(day, value.version);
  const rounds = expected.length;
  if (!rounds || !Array.isArray(value.ids) || value.ids.length !== rounds ||
      !expected.every(({ id }, index) => value.ids[index] === id)) return false;
  if (!Array.isArray(value.rounds) || value.rounds.length > rounds) return false;
  if (value.deadline === null && value.rounds.length === 0) return false;
  if (value.deadline !== null && (!Number.isFinite(value.deadline) || value.rounds.length === rounds)) return false;
  if (value.pausedRemaining !== undefined && (!current || value.deadline === null ||
      !Number.isFinite(value.pausedRemaining) || value.pausedRemaining <= 0 || value.pausedRemaining > SECONDS * 1000)) return false;
  if (value.pendingMiss !== undefined && (!current || value.deadline === null ||
      typeof value.pendingMiss !== "string" || value.pendingMiss.length > 80)) return false;
  return value.rounds.every((round, index) => {
    if (!round) return false;
    if (round.kind === "timeout" || round.kind === "skip") return round.points === 0;
    if (round.kind !== "match" || typeof round.answer !== "string") return false;
    if (current) {
      return typeof round.base === "number" && bandName(value.scoring, round.base) === round.band &&
        typeof round.band === "string" && round.weight === weightFor(index) &&
        round.points === round.base * round.weight &&
        ["estimate", "players"].includes(round.source);
    }
    const question = byId.get(value.ids[index]);
    // The browser receives prompts only. It can display a legacy save without the answer bank.
    if (!question.answers) return Number.isInteger(round.tier) && POINTS.includes(round.points) && round.points === POINTS[round.tier];
    const match = judge(question, round.answer);
    return match.kind === "match" && match.answer === round.answer &&
      match.points === round.points && match.tier === round.tier;
  });
}
