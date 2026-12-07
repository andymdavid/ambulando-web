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
};
