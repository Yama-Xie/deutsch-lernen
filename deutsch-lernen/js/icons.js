/* Inline SVG icons (stroke-based, 24x24 viewBox) */
const ICONS = {
  home: '<path d="M3 10.5 12 3l9 7.5"/><path d="M5.5 9.5V20a1 1 0 0 0 1 1H10v-6h4v6h3.5a1 1 0 0 0 1-1V9.5"/>',
  grammar: '<path d="M4 4.5h16v15H4z"/><path d="M8 9h8M8 12.5h8M8 16h5"/>',
  phrase: '<path d="M20.5 12c0 4.1-3.8 7.4-8.5 7.4a9.9 9.9 0 0 1-2.9-.4L4 21l1.4-3.9A7 7 0 0 1 3.5 12c0-4.1 3.8-7.4 8.5-7.4s8.5 3.3 8.5 7.4Z"/><path d="M8.5 11.5h7M8.5 14h4.5"/>',
  headphones: '<path d="M4 14v-2a8 8 0 0 1 16 0v2"/><path d="M4 14h2.5a1 1 0 0 1 1 1v4a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1v-5Z"/><path d="M20 14h-2.5a1 1 0 0 0-1 1v4a1 1 0 0 0 1 1H19a1 1 0 0 0 1-1v-5Z"/>',
  cards: '<rect x="3" y="7" width="13" height="14" rx="2"/><path d="M7.5 7V5a2 2 0 0 1 2-2H19a2 2 0 0 1 2 2v11a2 2 0 0 1-2 2h-2"/>',
  chart: '<path d="M4 20V4"/><path d="M4 20h16"/><path d="M8 16v-5M12.5 16V7M17 16v-8"/>',
  play: '<path d="M7 4.5 19 12 7 19.5Z" fill="currentColor" stroke-linejoin="round"/>',
  pause: '<rect x="7" y="4.5" width="3.5" height="15" rx="1" fill="currentColor" stroke="none"/><rect x="13.5" y="4.5" width="3.5" height="15" rx="1" fill="currentColor" stroke="none"/>',
  stop: '<rect x="6" y="6" width="12" height="12" rx="1.5" fill="currentColor" stroke="none"/>',
  speaker: '<path d="M11 5 6.5 9H3v6h3.5L11 19Z" fill="currentColor" stroke-linejoin="round"/><path d="M15 9a4 4 0 0 1 0 6"/><path d="M17.8 6.5a8 8 0 0 1 0 11"/>',
  search: '<circle cx="10.5" cy="10.5" r="6.5"/><path d="m20 20-4.6-4.6"/>',
  arrowRight: '<path d="M4 12h15"/><path d="m13 6 6 6-6 6"/>',
  arrowLeft: '<path d="M20 12H4"/><path d="m11 18-6-6 6-6"/>',
  check: '<path d="m5 12.5 5 5L19 6.5"/>',
  x: '<path d="M6 6l12 12M18 6 6 18"/>',
  refresh: '<path d="M20 11a8 8 0 1 0-2.5 6.5"/><path d="M20 5v6h-6"/>',
  eye: '<path d="M2 12s3.6-6.5 10-6.5S22 12 22 12s-3.6 6.5-10 6.5S2 12 2 12Z"/><circle cx="12" cy="12" r="2.8"/>',
  eyeOff: '<path d="M4 4l16 16"/><path d="M9.9 5.7A10.6 10.6 0 0 1 12 5.5c6.4 0 10 6.5 10 6.5a18 18 0 0 1-2.6 3.4M6.4 7.9A17.6 17.6 0 0 0 2 12s3.6 6.5 10 6.5a10.5 10.5 0 0 0 3.4-.55"/><path d="M9.9 9.9a3 3 0 0 0 4.2 4.2"/>',
  clock: '<circle cx="12" cy="12" r="8.5"/><path d="M12 7.5V12l3 2"/>',
  flame: '<path d="M12 3s5 4.5 5 9a5 5 0 0 1-10 0c0-2 1-3.5 1-3.5s.6 1.5 2 2c0-3.5 2-7.5 2-7.5Z"/>',
  book: '<path d="M4 5.5A2 2 0 0 1 6 3.5h5v17H6a2 2 0 0 0-2 2Z"/><path d="M20 5.5a2 2 0 0 0-2-2h-5v17h5a2 2 0 0 1 2 2Z"/>',
  target: '<circle cx="12" cy="12" r="8.5"/><circle cx="12" cy="12" r="4.5"/><circle cx="12" cy="12" r="1" fill="currentColor"/>',
  spark: '<path d="M12 3v4M12 17v4M3 12h4M17 12h4M5.6 5.6l2.8 2.8M15.6 15.6l2.8 2.8M18.4 5.6l-2.8 2.8M8.4 15.6l-2.8 2.8"/>',
  sound: '<path d="M5 10v4M9 7v10M13 5v14M17 8.5v7M21 11v2"/>',
  layers: '<path d="m12 3 9 5-9 5-9-5 9-5Z"/><path d="m3 13 9 5 9-5"/>',
  vocab: '<path d="M3 5.5h7a2 2 0 0 1 2 2V20a2.5 2.5 0 0 0-2.5-2.5H3Z"/><path d="M21 5.5h-7a2 2 0 0 0-2 2V20a2.5 2.5 0 0 1 2.5-2.5H21Z"/>',
  swap: '<path d="M3.5 8.5h13"/><path d="m13 5 3.5 3.5L13 12"/><path d="M20.5 15.5h-13"/><path d="m11 12-3.5 3.5L11 19"/>',
  tree: '<path d="M12 4v6"/><path d="M12 10H6.5v4"/><path d="M12 10h5.5v4"/><path d="M12 10v4"/><circle cx="12" cy="3" r="1.6"/><rect x="4" y="14" width="5" height="4.5" rx="1"/><rect x="9.5" y="14" width="5" height="4.5" rx="1"/><rect x="15" y="14" width="5" height="4.5" rx="1"/>'
};

function icon(name, cls) {
  const path = ICONS[name] || ICONS.spark;
  return `<svg class="${cls || 'ico'}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${path}</svg>`;
}
