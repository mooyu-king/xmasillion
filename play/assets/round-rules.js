export const WEIGHTS = [1, 1, 2, 2, 2, 3, 3, 3, 4, 4];

const crowdBands = {
  10: "Off the board", 25: "Top 10", 50: "Top 5", 75: "Runner-up", 100: "#1 answer"
};
const rareBands = { 25: "Common", 50: "Uncommon", 75: "Hidden gem", 100: "Rarest" };

export function isScoring(value) {
  return value === "crowd" || value === "rare";
}

export function weightFor(index) {
  return WEIGHTS[index % WEIGHTS.length];
}

export function bandName(scoring, base) {
  return (scoring === "crowd" ? crowdBands : rareBands)[base];
}

export function normalize(value) {
  return value.normalize("NFKD").replace(/\p{M}/gu, "").toLowerCase()
    .replace(/['’]/g, "").replace(/[^\p{L}\p{N}]+/gu, " ").trim();
}

export function answerKey(value) {
  return normalize(value).replace(/^(the|a|an) /, "");
}

export function feedbackKey(value) {
  if (/@|https?:|www\.|(?:\d[\s().+-]*){7}/iu.test(value)) return "";
  return normalize(value);
}

const irregularPlurals = new Map([
  ["children", "child"], ["people", "person"], ["men", "man"], ["women", "woman"],
  ["feet", "foot"], ["teeth", "tooth"], ["mice", "mouse"], ["geese", "goose"],
  ["leaves", "leaf"], ["knives", "knife"], ["shelves", "shelf"], ["wolves", "wolf"],
  ["scarves", "scarf"], ["loaves", "loaf"], ["elves", "elf"]
]);

function singularKey(value) {
  const words = value.split(" ");
  const last = words.at(-1);
  let singular = irregularPlurals.get(last) ?? last;
  if (singular === last && last.length > 3) {
    if (/[^aeiou]ies$/.test(last)) singular = last.slice(0, -3) + "y";
    else if (/(ches|shes|xes|sses|zzes|atoes|eroes)$/.test(last)) singular = last.slice(0, -2);
    else if (/[^siua]s$/.test(last) && !["christmas", "hummus", "couscous", "news", "series", "species"].includes(last)) {
      singular = last.slice(0, -1);
    }
  }
  return [...words.slice(0, -1), singular].join(" ");
}

function oneEdit(left, right) {
  const a = [...left];
  const b = [...right];
  if (Math.abs(a.length - b.length) > 1) return false;
  const first = a.findIndex((char, index) => char !== b[index]);
  if (first === -1) return a.length !== b.length;
  if (a.length === b.length) {
    const tailMatches = (start) => a.slice(start).every((char, index) => char === b[start + index]);
    return tailMatches(first + 1) || (
      a[first] === b[first + 1] && a[first + 1] === b[first] && tailMatches(first + 2)
    );
  }
  const [short, long] = a.length < b.length ? [a, b] : [b, a];
  return short.slice(first).every((char, index) => char === long[first + index + 1]);
}

export function matchAnswer(options, value) {
  if (typeof value !== "string" || value.length > 80) return { kind: "empty" };
  const typed = answerKey(value);
  if (!typed) return { kind: "empty" };
  const choices = options.map((option) => ({
    option,
    keys: [option.label, ...option.aliases].map(answerKey)
  }));
  const typedWords = typed.split(" ");
  const withoutOne = typedWords.length >= 4
    ? new Set(typedWords.map((_, index) => typedWords.filter((_, word) => index !== word).join(" ")))
    : new Set();
  const singular = singularKey(typed);
  const rules = [
    (key) => key === typed,
    (key) => singularKey(key) === singular,
    (key) => withoutOne.has(key),
    (key) => [...typed].length >= 5 && [...key].length >= 5 && oneEdit(typed, key)
  ];
  for (const matches of rules) {
    const found = choices.filter(({ keys }) => keys.some(matches));
    if (found.length === 1) return { kind: "match", option: found[0].option, corrected: normalize(value) !== normalize(found[0].option.label) };
    if (found.length > 1) return { kind: "miss" };
  }
  return { kind: "miss" };
}

function baseFor(rank, total, scoring) {
  if (scoring === "crowd") {
    if (rank === 1) return 100;
    if (rank <= 3) return 75;
    if (rank <= 5) return 50;
    return rank <= 10 ? 25 : 10;
  }
  if (rank <= Math.min(5, total - 1)) return 25;
  if (rank === total) return 100;
  return rank >= total - (total > 8 ? 2 : 1) ? 75 : 50;
}

export function answerResult(options, value, scoring, index, source = "estimate") {
  const result = matchAnswer(options, value);
  if (result.kind !== "match") return result;
  const rank = options.indexOf(result.option) + 1;
  const base = baseFor(rank, options.length, scoring);
  const weight = weightFor(index);
  return {
    kind: "match", answer: result.option.label, corrected: result.corrected, base, weight,
    band: bandName(scoring, base), rank, points: base * weight, source
  };
}
