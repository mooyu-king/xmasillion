const contact = "marlonqiu2027@gmail.com";
const dayMs = 86_400_000;
const firstSurveyDay = Date.UTC(2026, 11, 4);
const surveyQuestions = [
  { id: "S01", title: "Name something a family might do just before opening Christmas presents." },
  { id: "S02", title: "Name something a shop window might show to tell a Christmas story." },
  { id: "S03", title: "Name something someone might borrow from a neighbor while preparing for Christmas dinner." },
  { id: "S04", title: "Name a sound that reminds you of Christmas morning." }
];

export function surveyQuestion(day) {
  const elapsedDays = (Date.parse(day + "T00:00:00Z") - firstSurveyDay) / dayMs;
  if (!Number.isFinite(elapsedDays)) return surveyQuestions[0];
  const week = Math.floor(Math.max(0, elapsedDays) / 7);
  return surveyQuestions[week % surveyQuestions.length];
}

export function answerFeedbackDraft(kind, question, run, input) {
  const answer = input.trim();
  if (!/^[^\r\n]{1,80}$/u.test(answer) || !/[\p{L}\p{N}]/u.test(answer)) return null;
  const subject = "Xmasillion " + (kind === "survey" ? "trial answer " : "missing answer ") + question.id;
  const body = [
    "Question: " + question.id + " · " + question.title,
    "Answer: " + answer.toWellFormed(),
    "UTC date: " + run.day,
    kind === "survey" ? "Source: optional trial prompt" : "Mode: " + run.mode + " · bank v" + run.version
  ].join("\r\n");
  const href = "mailto:" + contact + "?subject=" + encodeURIComponent(subject) + "&body=" + encodeURIComponent(body);
  return { href, body };
}
