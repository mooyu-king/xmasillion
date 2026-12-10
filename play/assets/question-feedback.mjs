const recipient = 'marlonqiu2027@gmail.com';
const mailIcon = '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="5" width="18" height="14" rx="3"/><path d="m4 7 8 6 8-6"/></svg>';
const copyIcon = '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><rect x="8" y="8" width="12" height="12" rx="2"/><path d="M16 5a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2"/></svg>';
const closeIcon = '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><path d="m6 6 12 12M18 6 6 18"/></svg>';

export function mountRoundFeedback(host, { game, site, mode, version, day, rounds }, buttonClass = 'button') {
  const doc = host.ownerDocument;
  if (!doc.querySelector('link[data-round-feedback-style]')) {
    const style = doc.createElement('link');
    style.rel = 'stylesheet';
    style.href = '/question-feedback.css?v=2';
    style.dataset.roundFeedbackStyle = '';
    doc.head.append(style);
  }

  host.classList.add('round-feedback');
  host.innerHTML = `
    <button type="button" class="round-feedback-trigger">${mailIcon} Give feedback</button>
    <dialog class="round-feedback-dialog" aria-label="Report a question or answer">
      <header>
        <h2>Report a question or answer</h2>
        <button type="button" class="round-feedback-close" aria-label="Close feedback">${closeIcon}</button>
      </header>
      <form class="round-feedback-form">
        <label>Which question?
          <select name="round" autofocus><option value="">Overall round</option></select>
        </label>
        <label>What happened?
          <select name="kind">
            <option>Question wording</option>
            <option>Missing or incorrect answer</option>
            <option>Scoring</option>
            <option>Other</option>
          </select>
        </label>
        <label>What should we check?
          <textarea name="notes" rows="3" maxlength="400" placeholder="If an answer was missed, tell us what it was and why it fits." required></textarea>
        </label>
        <button type="submit" class="round-feedback-primary">${mailIcon} Prepare email</button>
      </form>
      <section class="round-feedback-draft" hidden>
        <label>Email draft<textarea name="draft" rows="5" readonly></textarea></label>
        <div class="round-feedback-actions">
          <a class="round-feedback-primary">${mailIcon} Open email draft</a>
          <button type="button" class="round-feedback-copy">${copyIcon} Copy report</button>
        </div>
      </section>
      <p role="status" class="round-feedback-status"></p>
    </dialog>`;

  const trigger = host.querySelector('.round-feedback-trigger');
  trigger.classList.add(...buttonClass.split(' '));
  const dialog = host.querySelector('dialog');
  const form = host.querySelector('form');
  const picker = form.elements.namedItem('round');
  const notes = form.elements.namedItem('notes');
  const draft = host.querySelector('.round-feedback-draft');
  const body = draft.querySelector('textarea');
  const link = draft.querySelector('a');
  const status = host.querySelector('[role="status"]');

  for (const [index, round] of rounds.entries()) {
    const option = doc.createElement('option');
    option.value = String(index);
    const prompt = round.prompt.length > 110 ? round.prompt.slice(0, 107) + '…' : round.prompt;
    option.textContent = `Question ${index + 1} · ${prompt}`;
    picker.append(option);
  }
  trigger.addEventListener('click', () => dialog.showModal());
  host.querySelector('.round-feedback-close').addEventListener('click', () => dialog.close());
  form.addEventListener('input', () => {
    notes.setCustomValidity('');
    draft.hidden = true;
    link.removeAttribute('href');
    status.textContent = '';
  });
  form.addEventListener('submit', event => {
    event.preventDefault();
    const details = notes.value.trim();
    if (!details) {
      notes.setCustomValidity('Please describe what we should check.');
      notes.reportValidity();
      return;
    }
    const index = picker.value;
    const round = rounds[index];
    const issue = form.elements.namedItem('kind').value;
    const subject = `[${game}] Round feedback: ${issue}`;
    body.value = [
      `Game: ${game}`, `Website: ${site}`, `Issue: ${issue}`,
      mode && `Mode: ${mode}`, day && `Game day: ${day}`,
      (round?.version || version) && `Version: ${round?.version || version}`,
      round ? `Question ${Number(index) + 1}: ${round.prompt}` : 'Question: Overall round',
      round?.id && `Question ID: ${round.id}`,
      round?.answer && `My answer: ${round.answer}`,
      round?.points != null && `Round points: ${round.points}`,
      '', `Details: ${details}`,
    ].filter(line => line !== false && line != null).join('\n');
    const params = new URLSearchParams({ subject, body: body.value.replace(/\n/g, '\r\n') });
    link.href = `mailto:${recipient}?${params.toString().replace(/\+/g, '%20')}`;
    draft.hidden = false;
    status.textContent = 'Draft ready. Open it in your email app to send, or copy the report.';
    link.focus();
  });
  host.querySelector('.round-feedback-copy').addEventListener('click', async () => {
    try {
      await doc.defaultView.navigator.clipboard.writeText(body.value);
      status.textContent = 'Report copied.';
    } catch {
      body.focus();
      body.select();
      status.textContent = 'The report is selected for you to copy.';
    }
  });
}
