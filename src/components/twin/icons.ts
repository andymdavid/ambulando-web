// Line icons for the twin, close to the SF Symbols the app uses. 16px grid, currentColor strokes.
const svg = (d: string) =>
  `<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${d}</svg>`;

export const icons = {
  home: svg('<path d="M2.5 7.2 8 2.8l5.5 4.4V13a.5.5 0 0 1-.5.5H9.5V10h-3v3.5H3a.5.5 0 0 1-.5-.5z"/>'),
  activity: svg('<path d="M1.8 8h2.6l1.8-4.5 3.4 9 1.8-4.5h2.8"/>'),
  apps: svg('<rect x="2.5" y="2.5" width="4.2" height="4.2" rx="1"/><rect x="9.3" y="2.5" width="4.2" height="4.2" rx="1"/><rect x="2.5" y="9.3" width="4.2" height="4.2" rx="1"/><rect x="9.3" y="9.3" width="4.2" height="4.2" rx="1"/>'),
  scope: svg('<path d="M4 4.5h8a1 1 0 0 1 1 1v7a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1v-7a1 1 0 0 1 1-1zM5.5 4.5v-1a1 1 0 0 1 1-1h3a1 1 0 0 1 1 1v1"/>'),
  doc: svg('<path d="M4.5 1.8h4.8l2.7 2.7v9a.7.7 0 0 1-.7.7H4.5a.7.7 0 0 1-.7-.7V2.5a.7.7 0 0 1 .7-.7z"/><path d="M9.2 1.8v2.8H12M5.8 7.5h4.4M5.8 9.8h4.4M5.8 12h2.6"/>'),
  folder: svg('<path d="M2 4.5a1 1 0 0 1 1-1h3.2l1.4 1.5H13a1 1 0 0 1 1 1V12a1 1 0 0 1-1 1H3a1 1 0 0 1-1-1z"/>'),
  key: svg('<circle cx="5.2" cy="10.8" r="2.7"/><path d="M7.2 8.8 13 3M11 5l1.6 1.6M9.4 6.6l1.3 1.3"/>'),
  task: svg('<circle cx="8" cy="8" r="5.6"/><path d="m5.6 8.1 1.7 1.7 3.2-3.4"/>'),
  globe: svg('<circle cx="8" cy="8" r="5.8"/><path d="M2.2 8h11.6M8 2.2c1.6 1.6 2.4 3.6 2.4 5.8S9.6 12.2 8 13.8C6.4 12.2 5.6 10.2 5.6 8S6.4 3.8 8 2.2z"/>'),
  compose: svg('<path d="M13.5 8.5v4a1 1 0 0 1-1 1h-9a1 1 0 0 1-1-1v-9a1 1 0 0 1 1-1h4"/><path d="M12.2 2.3a1.1 1.1 0 0 1 1.5 1.5L8.4 9.1 6.5 9.5l.4-1.9z"/>'),
  bell: svg('<path d="M4 11.5V7.2a4 4 0 0 1 8 0v4.3l1.2 1.2H2.8z"/><path d="M6.6 13.8a1.5 1.5 0 0 0 2.8 0"/>'),
  pin: svg('<path d="M5.5 2h5M6.3 2v4.2L4.2 9.3h7.6L9.7 6.2V2M8 9.3V14"/>'),
  sidebar: svg('<rect x="1.8" y="3" width="12.4" height="10" rx="1.6"/><path d="M6 3v10M3.4 5.4h1M3.4 7.2h1"/>'),
  refresh: svg('<path d="M13 8a5 5 0 1 1-1.6-3.7"/><path d="M11.6 1.8v2.7H8.9"/>'),
  chat: svg('<path d="M2 3.6a1 1 0 0 1 1-1h6.6a1 1 0 0 1 1 1V8a1 1 0 0 1-1 1H5.2L2.8 10.8V9H3a1 1 0 0 1-1-1z"/><path d="M10.6 5.6h2.4a1 1 0 0 1 1 1V11a1 1 0 0 1-1 1h-.2v1.8L10.4 12H7.4a1 1 0 0 1-1-1V9"/>'),
  people: svg('<circle cx="6" cy="5.6" r="2.3"/><path d="M1.8 13c.4-2.3 2.1-3.6 4.2-3.6s3.8 1.3 4.2 3.6"/><path d="M10.4 3.4a2.2 2.2 0 0 1 0 4.3M11.8 9.6c1.3.5 2.1 1.6 2.4 3.4"/>'),
  updown: svg('<path d="M5.2 6 8 3.2 10.8 6M5.2 10 8 12.8l2.8-2.8"/>'),
  down: svg('<path d="M4.5 6.3 8 9.8l3.5-3.5"/>'),
  sliders: svg('<path d="M2.5 4.5h11M2.5 8h11M2.5 11.5h11"/><circle cx="10.5" cy="4.5" r="1.3" fill="var(--chrome)"/><circle cx="5.5" cy="8" r="1.3" fill="var(--chrome)"/><circle cx="9" cy="11.5" r="1.3" fill="var(--chrome)"/>'),
  plus: svg('<path d="M8 3v10M3 8h10"/>'),
  search: svg('<circle cx="7" cy="7" r="4.3"/><path d="m10.2 10.2 3.3 3.3"/>'),
  more: svg('<circle cx="3.5" cy="8" r=".9" fill="currentColor"/><circle cx="8" cy="8" r=".9" fill="currentColor"/><circle cx="12.5" cy="8" r=".9" fill="currentColor"/>'),
  expand: svg('<path d="M9.5 2.5h4v4M6.5 13.5h-4v-4M13.5 2.5 9.4 6.6M2.5 13.5l4.1-4.1"/>'),
  close: svg('<path d="m3.5 3.5 9 9M12.5 3.5l-9 9"/>'),
  image: svg('<rect x="2" y="3" width="12" height="10" rx="1.5"/><circle cx="5.8" cy="6.4" r="1.1"/><path d="m2.5 11.5 3.4-3 2.4 2 2.2-1.8 3 2.6"/>'),
  clip: svg('<path d="m13 7.6-5 5a3 3 0 0 1-4.3-4.2l5.3-5.3a2 2 0 0 1 2.9 2.8l-5.2 5.2a1 1 0 0 1-1.4-1.4L10 4.9"/>'),
  at: svg('<circle cx="8" cy="8" r="2.4"/><path d="M10.4 8v.9a1.7 1.7 0 0 0 3.4 0V8a5.8 5.8 0 1 0-2.3 4.6"/>'),
  send: svg('<path d="M8 13V3M4 7l4-4 4 4"/>'),
};
