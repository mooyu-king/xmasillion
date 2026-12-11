const official = 'https://marvelillion.com';
const playerUrl = official + '/play/?embed=1&partner=1';

export function bindMarvelillionPage(root = document) {
  const lifecycle = new AbortController();
  const events = { signal: lifecycle.signal };
  const timers = [];
  for (const region of root.querySelectorAll('[data-mvl-player]')) {
  const launch = region.querySelector('[data-mvl-launch]');
  const expand = region.querySelector('[data-mvl-expand]');
  const stage = region.querySelector('[data-mvl-viewport]');
  const cover = region.querySelector('[data-mvl-cover]');
  const status = region.querySelector('[data-mvl-status]');
  let frame;
  let probe;
  let timeout;

  const clear = () => {
    clearInterval(probe);
    clearTimeout(timeout);
  };
  timers.push(clear);
  const ping = () => frame?.contentWindow?.postMessage({ type: 'marvelillion:ping' }, official);
  window.addEventListener('message', event => {
    if (!frame || event.origin !== official || event.source !== frame.contentWindow ||
        event.data?.type !== 'marvelillion:ready') return;
    clear();
    launch.disabled = false;
    status.hidden = true;
    frame.hidden = false;
    cover.hidden = true;
    frame.focus({ preventScroll: true });
  }, events);

  launch.addEventListener('click', () => {
    clear();
    frame?.remove();
    frame = document.createElement('iframe');
    frame.title = 'Play Marvelillion, a six-question Marvel trivia game';
    frame.src = playerUrl;
    frame.allow = 'fullscreen; clipboard-write';
    frame.allowFullscreen = true;
    frame.referrerPolicy = 'strict-origin-when-cross-origin';
    frame.hidden = true;
    frame.addEventListener('load', ping);
    stage.append(frame);
    launch.disabled = true;
    status.hidden = false;
    status.textContent = 'Opening the Marvelillion player…';
    probe = setInterval(ping, 400);
    timeout = setTimeout(() => {
      clear();
      frame?.remove();
      frame = undefined;
      launch.disabled = false;
      status.textContent = 'The embedded game could not start. Retry here, or use Open official site.';
    }, 16000);
  }, events);

  const updateFullscreen = () => {
    const active = document.fullscreenElement === region;
    expand.querySelector('span').textContent = active ? 'Exit fullscreen' : 'Fullscreen';
    expand.setAttribute('aria-pressed', String(active));
  };
  document.addEventListener('fullscreenchange', updateFullscreen, events);
  expand.addEventListener('click', async () => {
    try {
      if (document.fullscreenElement === region) await document.exitFullscreen();
      else await region.requestFullscreen();
    } catch {
      status.hidden = false;
      status.textContent = 'Fullscreen is unavailable. Open the official site for a larger player.';
    }
  }, events);
}

for (const ticker of root.querySelectorAll('[data-mvl-ticker]')) {
  const pause = ticker.querySelector('button');
  pause.addEventListener('click', () => {
    const paused = ticker.toggleAttribute('data-paused');
    const label = paused ? 'Resume announcements' : 'Pause announcements';
    pause.setAttribute('aria-pressed', String(paused));
    pause.setAttribute('aria-label', label);
    pause.title = label;
  }, events);
}

for (const guide of root.querySelectorAll('[data-mvl-guide]')) {
  const options = [...guide.querySelectorAll('[data-mvl-option]')];
  const panels = [...guide.querySelectorAll('[data-mvl-panel]')];
  for (const [index, option] of options.entries()) {
    option.addEventListener('click', () => {
      options.forEach((button, i) => button.setAttribute('aria-pressed', String(i === index)));
      panels.forEach((panel, i) => { panel.hidden = i !== index; });
    }, events);
  }
}
  return () => {
    lifecycle.abort();
    timers.forEach(clear => clear());
  };
}

if (document.querySelector('script[data-mvl-page-script]')) bindMarvelillionPage();
