const paths = {
  train: '<rect x="5" y="3" width="14" height="14" rx="4"/><path d="M5 10h14M12 3v7m-4 4h.01m8 0h.01M7 17l-2 4m12-4 2 4"/>',
  play: '<path d="m9 5 11 7-11 7V5Z"/>',
  pause: '<path d="M9 5v14m6-14v14"/>',
  arrow: '<path d="M4 12h15m-6-6 6 6-6 6"/>',
  back: '<path d="M20 12H5m6 6-6-6 6-6"/>',
  practice: '<path d="M3 7h3c4 0 7 10 11 10h4m-4-4 4 4-4 4M3 17h3c4 0 7-10 11-10h4m-4-4 4 4-4 4"/>',
  crowd: '<circle cx="9" cy="8" r="3"/><path d="M3 20v-2a5 5 0 0 1 5-5h2a5 5 0 0 1 5 5v2m2-15a3 3 0 0 1 0 6m2 3a4 4 0 0 1 2 4v2"/>',
  clock: '<circle cx="12" cy="12" r="8"/><path d="M12 7v5l3 2"/>',
  book: '<path d="M12 5v15m0-15c-3-2-6-2-9-1v14c3-1 6-1 9 2 3-3 6-3 9-2V4c-3-1-6-1-9 1Z"/>',
  help: '<circle cx="12" cy="12" r="9"/><path d="M9 9a3 3 0 1 1 4.5 2.6c-1.3.7-1.5 1.2-1.5 2.4m0 3h.01"/>',
  share: '<path d="M12 15V3m-4 4 4-4 4 4M7 10H5v11h14V10h-2"/>',
  expand: '<path d="M9 4H4v5m11-5h5v5M4 15v5h5m11-5v5h-5"/>',
  shrink: '<path d="M4 9h5V4m11 5h-5V4M9 20v-5H4m11 5v-5h5"/>',
  close: '<path d="m6 6 12 12M18 6 6 18"/>',
  link: '<path d="M10 13a4 4 0 0 0 6 .5l4-4a4 4 0 0 0-6-5l-2 2m2 4a4 4 0 0 0-6-.5l-4 4a4 4 0 0 0 6 5l2-2"/>',
  camera: '<rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><path d="M17.5 6.5h.01"/>',
  music: '<path d="M9 17V5l10-2v12M9 17a3 3 0 1 1-3-3h3m10 1a3 3 0 1 1-3-3h3"/>',
  video: '<rect x="3" y="5" width="18" height="14" rx="3"/><path d="m10 9 5 3-5 3z"/>',
  chat: '<path d="M6 18H4l1-4a8 8 0 1 1 3 3l-4 1m4-6h.01m4 0h.01m4 0h.01"/>',
  sliders: '<path d="M4 6h16M4 12h16M4 18h16M8 4v4m8 2v4m-6 2v4"/>',
  skip: '<path d="m6 6 9 6-9 6V6Zm12 0v12"/>',
  check: '<path d="m5 12 4 4L19 6"/>',
  mail: '<rect x="3" y="5" width="18" height="14" rx="3"/><path d="m4 7 8 6 8-6"/>',
  download: '<path d="M12 3v12m-4-4 4 4 4-4M5 17v4h14v-4"/>',
  snow: '<path d="M12 2v20M3.3 7l17.4 10M3.3 17 20.7 7M9 4l3 3 3-3M9 20l3-3 3 3"/>'
};

export function icon(name) {
  return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + paths[name] + '</svg>';
}
