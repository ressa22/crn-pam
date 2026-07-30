// Lightweight inline SVG icon set (stroke-based, currentColor)
const ICONS = {
  droplet: '<path d="M12 2.5s7 8 7 12.5a7 7 0 1 1-14 0C5 10.5 12 2.5 12 2.5Z"/>',
  home: '<path d="M3 10.5 12 3l9 7.5"/><path d="M5 9.5V20a1 1 0 0 0 1 1h4v-6h4v6h4a1 1 0 0 0 1-1V9.5"/>',
  users: '<circle cx="9" cy="8" r="3.2"/><path d="M2.5 20c.6-3.6 3.2-5.8 6.5-5.8s5.9 2.2 6.5 5.8"/><circle cx="17" cy="8.5" r="2.6"/><path d="M15.5 14.3c2.6.3 4.6 2.3 5 5.3"/>',
  gauge: '<circle cx="12" cy="13" r="8.5"/><path d="M12 13 16 9"/><path d="M8 6.5 6.8 4.7M16 6.5l1.2-1.8M5 13H3M21 13h-2"/>',
  doc: '<path d="M6 2.5h8l4.5 4.5V20a1 1 0 0 1-1 1H6a1 1 0 0 1-1-1V3.5a1 1 0 0 1 1-1Z"/><path d="M14 2.5V7h4.5"/><path d="M8 12.5h8M8 15.8h8M8 9.2h4"/>',
  cardPay: '<rect x="2.5" y="5.5" width="19" height="13" rx="2.3"/><path d="M2.5 10h19"/><path d="M6 14.5h4"/>',
  report: '<path d="M6 2.5h8l4.5 4.5V20a1 1 0 0 1-1 1H6a1 1 0 0 1-1-1V3.5a1 1 0 0 1 1-1Z"/><path d="M14 2.5V7h4.5"/><path d="M8.5 17v-4M12 17v-6.5M15.5 17v-2.5"/>',
  megaphone: '<path d="M3 10.5v3a1.3 1.3 0 0 0 1.3 1.3H6l1 4.7 2.2-.6-.8-4.1 8.1 3V6.7l-8.1 3H4.3A1.3 1.3 0 0 0 3 10.5Z"/><path d="M19.5 9.3a3.6 3.6 0 0 1 0 5.4"/>',
  settings: '<circle cx="12" cy="12" r="3"/><path d="M19.4 13.5a1.7 1.7 0 0 0 .3 1.9l.1.1a2 2 0 1 1-2.9 2.9l-.1-.1a1.7 1.7 0 0 0-1.9-.3 1.7 1.7 0 0 0-1 1.6v.2a2 2 0 1 1-4 0v-.1a1.7 1.7 0 0 0-1.1-1.6 1.7 1.7 0 0 0-1.9.3l-.1.1a2 2 0 1 1-2.9-2.9l.1-.1a1.7 1.7 0 0 0 .3-1.9 1.7 1.7 0 0 0-1.6-1h-.2a2 2 0 1 1 0-4h.1A1.7 1.7 0 0 0 4.1 7.5a1.7 1.7 0 0 0-.3-1.9l-.1-.1a2 2 0 1 1 2.9-2.9l.1.1a1.7 1.7 0 0 0 1.9.3h.1a1.7 1.7 0 0 0 1-1.6v-.2a2 2 0 1 1 4 0v.1a1.7 1.7 0 0 0 1 1.6h.1a1.7 1.7 0 0 0 1.9-.3l.1-.1a2 2 0 1 1 2.9 2.9l-.1.1a1.7 1.7 0 0 0-.3 1.9v.1a1.7 1.7 0 0 0 1.6 1h.2a2 2 0 1 1 0 4h-.1a1.7 1.7 0 0 0-1.6 1Z"/>',
  logout: '<path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/><path d="M16 17l5-5-5-5"/><path d="M21 12H9"/>',
  burger: '<path d="M3 6h18M3 12h18M3 18h18"/>',
  bell: '<path d="M12 3a5.5 5.5 0 0 0-5.5 5.5v3.2c0 .6-.2 1.2-.6 1.6L4.5 15h15l-1.4-1.7a2.4 2.4 0 0 1-.6-1.6V8.5A5.5 5.5 0 0 0 12 3Z"/><path d="M9.5 18a2.5 2.5 0 0 0 5 0"/>',
  chevdown: '<path d="M6 9l6 6 6-6"/>',
  chevleft: '<path d="M15 18l-6-6 6-6"/>',
  close: '<path d="M6 6l12 12M18 6 6 18"/>',
  search: '<circle cx="11" cy="11" r="7"/><path d="m21 21-4.3-4.3"/>',
  plus: '<path d="M12 5v14M5 12h14"/>',
  edit: '<path d="M4 20h4.2L19.5 8.7a1.7 1.7 0 0 0 0-2.4l-1.8-1.8a1.7 1.7 0 0 0-2.4 0L4 15.8V20Z"/><path d="M13.5 6.5l4 4"/>',
  trash: '<path d="M4 7h16"/><path d="M9.5 7V4.8c0-.4.4-.8.9-.8h3.2c.5 0 .9.4.9.8V7"/><path d="M6.5 7l.8 12.1c0 .5.5.9 1 .9h7.4c.5 0 .9-.4 1-.9L17.5 7"/><path d="M10 11v6M14 11v6"/>',
  eye: '<path d="M2.5 12S6 5.5 12 5.5 21.5 12 21.5 12 18 18.5 12 18.5 2.5 12 2.5 12Z"/><circle cx="12" cy="12" r="2.8"/>',
  check: '<path d="M4 12.5l5 5L20 6.5"/>',
  checkCircle: '<circle cx="12" cy="12" r="9.5"/><path d="m8 12.5 2.5 2.5L16 9.5"/>',
  arrowRight: '<path d="M5 12h14M13 6l6 6-6 6"/>',
  print: '<path d="M6 9V3.5h12V9"/><rect x="4.5" y="9" width="15" height="8" rx="1.5"/><path d="M6 15h12v5.5H6Z"/>',
  download: '<path d="M12 3v12"/><path d="m7 10 5 5 5-5"/><path d="M4 20h16"/>',
  filter: '<path d="M4 5h16l-6 8v6l-4-2v-4L4 5Z"/>',
  phone: '<path d="M5.5 3.5h3l1.5 4-2 1.5a12 12 0 0 0 6 6l1.5-2 4 1.5v3a1.5 1.5 0 0 1-1.6 1.5A16 16 0 0 1 4 5.1 1.5 1.5 0 0 1 5.5 3.5Z"/>',
  mapPin: '<path d="M12 21s7-6.3 7-11.5A7 7 0 0 0 5 9.5C5 14.7 12 21 12 21Z"/><circle cx="12" cy="9.5" r="2.3"/>',
  clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3.5 2"/>',
  info: '<circle cx="12" cy="12" r="9.5"/><path d="M12 11v6"/><circle cx="12" cy="8" r="1" fill="currentColor" stroke="none"/>',
  send: '<path d="m3 11 18-8-8 18-2.5-7.5L3 11Z"/>',
  wrench: '<path d="M14.7 6.3a4 4 0 0 0-5.4 4.9L3 17.5 6.5 21l6.3-6.3a4 4 0 0 0 4.9-5.4l-2.9 2.9-2.4-2.4Z"/>',
  lock: '<rect x="4.5" y="10.5" width="15" height="10" rx="2"/><path d="M7.5 10.5v-3a4.5 4.5 0 0 1 9 0v3"/>',
  wallet2: '<rect x="2.5" y="6" width="19" height="13" rx="2.5"/><path d="M2.5 10h19"/><circle cx="17" cy="14.2" r="1.3" fill="currentColor" stroke="none"/>',
  mail: '<rect x="2.5" y="5" width="19" height="14" rx="2.3"/><path d="m3 6.5 9 6.5 9-6.5"/>',
  building: '<path d="M4 21V5.5A1.5 1.5 0 0 1 5.5 4h9A1.5 1.5 0 0 1 16 5.5V21"/><path d="M16 10h2.5A1.5 1.5 0 0 1 20 11.5V21"/><path d="M4 21h16"/><path d="M7.5 8h1.5M11 8h1.5M7.5 12h1.5M11 12h1.5M7.5 16h1.5M11 16h1.5"/>',
  leaf: '<path d="M4 20C4 10 12 4 20 4c0 8-6 16-16 16Z"/><path d="M6 18C10 14 14 10 18 6"/>',
  shieldCheck: '<path d="M12 2.5 20 6v6c0 5.2-3.4 8.6-8 9.5-4.6-.9-8-4.3-8-9.5V6l8-3.5Z"/><path d="m8.5 12 2.4 2.4L15.5 10"/>',
  handshake: '<path d="M2.5 12.5 6 9l3.5 2.5 3-2.5 3 2.5 3-3"/><path d="M6 9v9M18 8.5V18"/><path d="M9.5 11.5 6 15l3.5 3.5M14.5 11.5 18 15l-3.5 3.5"/>',
  calendar: '<rect x="3" y="5" width="18" height="16" rx="2.5"/><path d="M3 9.5h18"/><path d="M8 3v4M16 3v4"/>',
  export: '<path d="M12 3v12"/><path d="m7 10 5 5 5-5"/><path d="M4 20h16"/>',
  filePdf: '<path d="M6 2.5h8l4.5 4.5V20a1 1 0 0 1-1 1H6a1 1 0 0 1-1-1V3.5a1 1 0 0 1 1-1Z"/><path d="M14 2.5V7h4.5"/><text x="7" y="16" font-size="6" fill="currentColor" stroke="none" font-weight="700">PDF</text>',
  fileExcel: '<path d="M6 2.5h8l4.5 4.5V20a1 1 0 0 1-1 1H6a1 1 0 0 1-1-1V3.5a1 1 0 0 1 1-1Z"/><path d="M14 2.5V7h4.5"/><path d="M8 12l4 6M12 12l-4 6"/>',
  camera: '<path d="M4 8.5A1.5 1.5 0 0 1 5.5 7h1.8l1-2h7.4l1 2h1.8A1.5 1.5 0 0 1 20 8.5v9A1.5 1.5 0 0 1 18.5 19h-13A1.5 1.5 0 0 1 4 17.5Z"/><circle cx="12" cy="12.5" r="3.4"/>',
  palette: '<path d="M12 3a9 9 0 1 0 0 18c1.2 0 2-.8 2-2s-.4-1.1-.4-1.9c0-.9.7-1.6 1.6-1.6H17a4 4 0 0 0 4-4c0-4.7-4-8.5-9-8.5Z"/><circle cx="7.5" cy="11" r="1.1" fill="currentColor" stroke="none"/><circle cx="10.5" cy="7.5" r="1.1" fill="currentColor" stroke="none"/><circle cx="15" cy="8" r="1.1" fill="currentColor" stroke="none"/>',
};

function iconSvg(name, size=18){
  const inner = ICONS[name] || ICONS.info;
  return `<svg width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">${inner}</svg>`;
}
function mountIcons(root=document){
  root.querySelectorAll('[data-icon]').forEach(el=>{
    const name = el.getAttribute('data-icon');
    if(!el.dataset.mounted){
      el.innerHTML = iconSvg(name, el.dataset.size || 18);
      el.dataset.mounted = '1';
    }
  });
}
