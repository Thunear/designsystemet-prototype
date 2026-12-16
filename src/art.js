// Small line icons share a 24-unit grid, independent of the theme.
const icons = {
  moon: 'M21 13a9 9 0 1 1-10-10 7 7 0 0 0 10 10Z',
  sun: 'M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.4 1.4m11.2 11.2L19 19M5 19l1.4-1.4M17.6 6.4 19 5M17 12a5 5 0 1 1-10 0 5 5 0 1 1 10 0',
  language: 'M2 5h12M8 2v3M12 5Q11 13 3 17M5 8q1 4 6 7m1 6 5-12 5 12m-8-4h6',
  menu: 'M3 5h18M3 12h18M3 19h18', close: 'M5 5l14 14M5 19 19 5',
  check: 'm4 12 5 5L20 6', add: 'M12 4v16M4 12h16', down:'m6 9 6 6 6-6',
  palette: 'M12 3A9 9 0 1 0 12 21c4 0-1-6 3-6h2c6 0 5-12-5-12ZM7 11h.6M10 7.5h.6M15 8h.6M17 11h.6',
  type: 'M4 7V4h16v3M12 4v16m-4 0h8', ruler:'M2 7h20v10H2zM6 7v4m4-4v3m4-3v4m4-4v3',
  corner:'M4 20v-8a8 8 0 0 1 8-8h8M9 20h1m4 0h1m5 0v-1m0-5v-1m0-4V8',
  code:'m8 6-6 6 6 6m8-12 6 6-6 6', download:'M12 3v12m-5-5 5 5 5-5M4 16v4h16v-4',
  desktop:'M3 4h18v13H3zM12 17v4m-4 0h8', phone:'M6 2h12v20H6zM11 19h2',
  right:'m9 6 6 6-6 6', left:'m15 6-6 6 6 6', panel:'M3 4h18v16H3zM9 4v16',
  reset:'M4 11a8 8 0 1 1 2 7M4 4v7h7', file:'M5 3h9l5 5v13H5zM14 3v6h5M9 13h6m-6 4h6',
  search:'M17 10a7 7 0 1 1-14 0 7 7 0 0 1 14 0Zm-2 5 6 6', trash:'M3 6h18m-12 0V3h6v3M6 6l1 15h10l1-15m-8 4v7m4-7v7',
  copy:'M8 8h12v13H8zM4 16V3h12', settings:'M3 7h4m4 0h10M3 17h10m4 0h4M7 5h4v4H7zM13 15h4v4h-4z',
  undo:'m8 4-5 5 5 5M3 9h12a6 6 0 0 1 0 12h-4', redo:'m16 4 5 5-5 5m5-5H9a6 6 0 0 0 0 12h4'
};
function icon(name, size=20) {
  return `<svg class="ds-icon" width="${size}" height="${size}" viewBox="0 0 24 24" aria-hidden="true"
    fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="${icons[name]}"/></svg>`;
}
function logo() {
  return `<svg viewBox="0 0 36 36" width="34" height="34" aria-hidden="true">
    <g transform="translate(18 18) rotate(45)">
      <rect x="-12.5" y="-12.5" width="12" height="12" rx="1.3" fill="#f45f63"/>
      <rect x=".5" y="-12.5" width="12" height="12" rx="1.3" fill="#1e98f5"/>
      <rect x="-12.5" y=".5" width="12" height="12" rx="1.3" fill="#efb22c"/>
      <rect x=".5" y=".5" width="12" height="12" rx="1.3" fill="#616976"/>
    </g></svg>`;
}
function emblem(id) {
  if (id === 'digdir') return logo();
  const paths = {
    fjellskog: '<circle cx="23" cy="8" r="5" fill="#fdbd39"/><path d="M0 27 12 6l6 11 4-6 10 16Z" fill="#157448"/><path d="m9 27 9-10 6 10Z" fill="#7ABC51"/>',
    laser: '<path d="M16 1H30L18 13H28L5 32l7-15H3Z" fill="#C90046"/>',
    agency: '<g fill="#6243A9">'+Array.from({length:8},(_,i)=>`<ellipse cx="16" cy="8" rx="4" ry="8" transform="rotate(${45*i} 16 16)"/>`).join('')+'</g><circle cx="16" cy="16" r="4" fill="#ffb547"/>'
  };
  return `<svg aria-hidden="true" viewBox="0 0 32 32" width="28" height="28">${paths[id]}</svg>`;
}

// Original vector scenes for the same hero slot, with a common baseline.
function walkers() {
  return `<g fill="var(--person)">
    <ellipse cx="253" cy="331" rx="236" ry="8" opacity=".07"/>
    <path d="M375 63c-12-22 7-45 28-39 16 5 18 23 38 16 30-10 38 19 20 32-18 14-34 2-44 14-13 15-31 6-28-11Z" fill="#F3AE19"/>
    <path d="M378 55c3-12 22-8 22 6 0 9-4 13 3 23l-15 5-1-13c-7 2-12-2-11-9l-4-1q-1-2 6-11"/>
    <path d="M379 56q6 6 17 1l6 11" stroke="#F3AE19" stroke-width="3" fill="none"/>
    <path d="M135 66c0-13 23-16 25-3 2 7-1 11-9 14l5 12-13 4-1-13q-9 1-9-8l-3-1Z"/>
    <circle cx="142" cy="56" r="11"/>
    <path d="M159 177c-30 61-65 108-111 119l-13-12q-8-5-12 0l18 45c66-10 112-61 158-137Z"/>
    <path d="M124 194c26 37 60 89 106 105l-4 19q0 10 8 11l34-46c-36-24-68-58-97-109Z"/>
    <path d="M381 166c-31 70-62 114-92 125l-16-10q-9-4-10 2l19 45c50-8 110-71 139-123Z"/>
    <path d="M367 198c30 41 60 80 107 98l-3 21q0 10 8 11l35-49c-39-24-69-54-93-109Z"/>
    <path d="M60 157q-11 3-21 12l-8 9 9-1-4 8 11-6 9-5 11 3 6-11 40-6-4-29Z"/>
    <path d="M130 103q-31 35-71 50l7 22q46-3 80-25"/>
    <path d="M364 118q-20 22-63 32l-15 11-7 8q1 4 8-1l-2 6 13-6 7 3 7-6 64-4Z"/>
    <circle cx="152" cy="162" r="75" fill="#199BF3"/>
    <path d="M90 205q53 45 122-2a75 75 0 0 1-122 2Z" fill="#0079d4"/>
    <path d="M312 116 441 67l51 128-132 49Z" fill="#F75F67"/>
    <path d="m312 116 15 5 45 109-12 14Z" fill="#E84552"/>
    <path d="M150 82c-14 2-16 12-11 28q26 64 14 105l4 12 2 9 6-2 2-8 4 9q9-3 8-17 13-58-9-118-6-21-20-18Z"/>
    <path d="M394 80c-19 5-13 24-7 44q17 53 7 90l-1 15 4 8 5-8 3 10 6-4 5-11q16-67-4-127-5-21-18-17Z"/>
    <g fill="none" stroke="var(--hero)" stroke-width="1.6" stroke-linecap="round">
      <path d="m141 94 6 28q19 51 10 87m-2 7 18-1m212-119q24 72 13 113m-1 6 17-1M134 73l4 1m240-6h5"/>
      <path d="m43 304 7 1m-5 4h7m186-5 5 3m-1-8 5 3m40-1 6 1m-4 4h7m185-3 6 3m-3-9 6 3"/>
    </g>
    <path d="m36 155-11-5m22-5-4-11m238 15-10-5m19-7-2-9" stroke="var(--person)" stroke-width="3" stroke-linecap="round"/>
  </g>`;
}
function landscape() {
  const trees = [[74,245,1.1],[115,263,.7],[461,290,1.5],[492,311,1],[232,300,.66],[39,297,.7]];
  const turbine = (x,y,k) => `<g transform="translate(${x} ${y}) scale(${k})">
    <path fill="#689F90" d="M-2 0 2 0 5 120H-5Z"/>
    ${[20,140,260].map(a=>`<path transform="rotate(${a})" fill="#367864" d="M0 0Q-12-13 0-77L4-5Z"/>`).join('')}
    <circle r="6" fill="#FFFCEB"/></g>`;
  return `<circle cx="360" cy="103" r="67" fill="#FFC853"/>
    <path d="M14 250 169 132l65 41 103-75 170 155Z" fill="#9CCFB1"/>
    ${turbine(123,129,.72)}${turbine(239,99,1)}
    <path d="M12 252Q260 167 525 231L493 294H33Z" fill="#6BB367"/>
    <path d="M7 240q185-55 506 61l-10 20H26Z" fill="#A9D966"/>
    <path d="M69 321q240-60 379-109l59 109Z" fill="#409464"/>
    <path d="M345 233h54v41h-54z" fill="#ffecd0"/><path d="M334 235l36-35 38 35Z" fill="#df6335"/>
    <path d="M368 275v-27h13v27Z" fill="#254d48"/>
    ${trees.map(([x,y,s])=>`<g transform="translate(${x} ${y}) scale(${s})">
      <path d="M-3 0v-30h6V0" fill="#715038"/><path d="m0-87-29 69h58Z" fill="#105743"/><path d="M0-87v69h29Z" fill="#207551"/></g>`).join('')}`;
}
function arcade() {
  return `<path fill="#291249" d="M16 293 92 61h413l-81 232Z"/>
    <circle fill="#ff654b" cx="363" cy="145" r="65"/>
    <path d="m35 236 123-108 117 91 66-38 79 32 57-69-53 149H16Z" fill="#7345EE"/>
    <path d="M16 293h408l26-74H40Z" fill="#31156b"/>
    <path d="M39 225h406M35 236h406M30 253h406M22 276h407M51 293l150-74m-54 74 72-74m24 74-7-74m106 74-84-74m166 74-141-74" stroke="#FF65BA" stroke-width="2"/>
    <path d="M222 23h110l-99 119h86L123 331l59-151h-63Z" fill="#FF1952"/>
    <path d="M224 23h53L171 158h-43Z" fill="#FF84AE"/>`;
}
function studio() {
  return `<path d="M23 309V191a118 118 0 0 1 236 0v118h-61V191a57 57 0 0 0-114 0v118Z" fill="#7949CB"/>
    <circle cx="143" cy="264" r="44" fill="#f6ae35"/>
    <path d="M260 309h237V190Q354 178 260 309Z" fill="#ff785e"/>
    <path d="M260 309H147V195q96 0 113 114Z" fill="#E8A5FB"/>
    <g transform="translate(373 132)" fill="#FF7158">
      ${Array.from({length:10},(_,i)=>`<ellipse cy="-60" rx="26" ry="57" transform="rotate(${i*36})"/>`).join('')}
      <circle r="35" fill="#432971"/></g>`;
}
function illustration() {
  const scene = {digdir:walkers, fjellskog:landscape, laser:arcade, agency:studio}[state.id];
  return `<svg class="art" viewBox="0 0 540 360" aria-hidden="true">${scene()}</svg>`;
}
