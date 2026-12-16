// Theme model. The editor UI keeps its own typography and colour scheme.
const docs = 'https://designsystemet.no/no';
const themeGuide = docs + '/fundamentals/start-here/own-theme';
const fonts = {
  Inter: 'Inter, "Segoe UI", Arial, sans-serif',
  Nunito: 'Nunito, "Trebuchet MS", sans-serif',
  Space: '"Space Grotesk", "Arial Black", Arial, sans-serif',
  Fraunces: 'Fraunces, Georgia, serif'
};
const statuses = { info: '#0A71C0', success: '#068718', warning: '#EA9B1B', danger: '#C01B1B' };
const presets = {
  digdir: {
    name: 'Designsystemet', font: 'Inter', radius: 6, size: 18, spacing: 100,
    colors: { accent: '#0062BA', brand1: '#0D7A5F', brand2: '#5B3FA0', neutral: '#24272B', ...statuses }
  },
  fjellskog: {
    name: 'Fjellskog kommune', font: 'Nunito', radius: 28, size: 18, spacing: 106,
    colors: { accent: '#126744', brand1: '#9DD257', brand2: '#D37726', neutral: '#17382B', ...statuses }
  },
  laser: {
    name: 'Lasertag', font: 'Space', radius: 0, size: 18, spacing: 94,
    colors: { accent: '#D80048', brand1: '#582CFF', brand2: '#ED6329', neutral: '#200F37', ...statuses }
  },
  agency: {
    name: 'Byrået', font: 'Fraunces', radius: 14, size: 18, spacing: 110,
    colors: { accent: '#573596', brand1: '#FF7366', brand2: '#EEA944', neutral: '#211336', ...statuses }
  }
};
const panels = [
  ['colors', 'Farger', 'palette'], ['type', 'Typografi', 'type'],
  ['size', 'Størrelse', 'ruler'], ['radius', 'Hjørner', 'corner'],
  ['tools', 'Avansert', 'code']
];
const views = { page: 'Forside', city: 'Kommune', components: 'Komponenter', scales: 'Fargesystem', type: 'Typeskala' };
const groups = {
  Background: ['default', 'tinted'],
  Surface: ['default', 'tinted', 'hover', 'active'],
  Border: ['subtle', 'default', 'strong'],
  Text: ['subtle', 'default'],
  Base: ['default', 'hover', 'active', 'contrast-subtle', 'contrast-default']
};
const copy = value => JSON.parse(JSON.stringify(value));
const state = {
  id: 'digdir', themes: copy(presets), dark: false, editing: false,
  panel: 'colors', view: 'page', phone: false, color: null, collapsed: false,
  primary: 'accent', mobileEditor: false, menu: false, language: 'nb', remember: true,
  allExamples: false, audience: 'leaders',
  estimate: { solutions: 4, people: 2, usage: 'own' }
};
const current = () => state.themes[state.id];
const isHex = value => typeof value === 'string' && /^#[a-f\d]{6}$/i.test(value);
const isName = name => /^[a-z][a-z0-9]*(-[a-z0-9]+)*$/.test(name) && name.length <= 40;
const escapeHtml = value => String(value).replace(/[&<>"']/g, c => `&#${c.charCodeAt(0)};`);
const storageKey = 'ds-demo-workspace-v1';

// Only import validated primitives. Token names also become CSS identifiers.
function readTheme(data, fallback) {
  if (!data || !data.colors || typeof data.colors !== 'object') throw Error('Fargeverdier mangler.');
  const colors = { ...fallback.colors };
  for (const [key, value] of Object.entries(data.colors)) {
    if (!isName(key) || !isHex(value)) throw Error('Sjekk fargenavn og heksadesimale fargekoder.');
    colors[key] = value.toUpperCase();
  }
  if (Object.keys(colors).length > 80) throw Error('Du kan ha opptil 80 fargeskalaer.');
  const safeNumber = (n, lo, hi, def) => Number.isInteger(n) && n >= lo && n <= hi ? n : def;
  return {
    name: fallback.name, colors,
    font: Object.hasOwn(fonts, data.font) ? data.font : fallback.font,
    radius: safeNumber(data.borderRadius ?? data.radius, 0, 32, fallback.radius),
    size: safeNumber(data.size, 14, 22, fallback.size),
    spacing: safeNumber(data.spacing, 75, 135, fallback.spacing)
  };
}
function restore() {
  try {
    const stored = JSON.parse(localStorage.getItem(storageKey));
    if (!stored) return;
    if (stored.remember === false) {
      state.remember = false;
      return;
    }
    for (const id of Object.keys(presets)) {
      if (stored.themes?.[id]) state.themes[id] = readTheme(stored.themes[id], presets[id]);
    }
    if (Object.hasOwn(presets, stored.id)) state.id = stored.id;
    state.dark = stored.dark === true;
    state.language = stored.language === 'en' ? 'en' : 'nb';
  } catch { /* Private or embedded contexts can disable storage. */ }
}
function persist() {
  const {id, themes, dark, language} = state;
  try {
    const saved = state.remember ? { id, themes, dark, language } : { remember: false };
    localStorage.setItem(storageKey, JSON.stringify(saved));
    return true;
  } catch {
    return false; // The session still works if the browser blocks storage.
  }
}

// Local approximation for layout review. Substitute the official palette generator in production.
const white = '#FFFFFF';
const black = '#090C14';
const channels = color => color.slice(1).match(/../g).map(x => parseInt(x, 16));
function blend(a, b, fraction) {
  const target = channels(b);
  return '#' + channels(a).map((value, i) =>
    Math.round(value + (target[i] - value) * fraction).toString(16).padStart(2, '0')
  ).join('').toUpperCase();
}
function luminance(color) {
  const [r,g,b] = channels(color).map(v => v/255).map(v =>
    v <= .04045 ? v / 12.92 : ((v + .055) / 1.055) ** 2.4);
  return .2126*r + .7152*g + .0722*b;
}
function ratio(a,b) {
  const x = luminance(a) + .05, y = luminance(b) + .05;
  return Math.max(x,y) / Math.min(x,y);
}
function readable(color, background, min = 4.5) {
  const target = ratio(white, background) > ratio('#000000', background) ? white : '#000000';
  for (let i = 0; i <= 20; i++) {
    const shade = blend(color, target, i / 20);
    if (ratio(shade, background) >= min) return shade;
  }
  return target;
}
function scale(color, dark) {
  const bg = dark ? blend(black, color, .09) : white;
  const ink = dark ? white : black;
  const tint = value => blend(bg, color, value);
  const surface = dark ? blend(bg, white, .06) : white;
  const base = dark ? readable(color, bg, 5) : color;
  const onBase = readable(white, base, 4.6);
  return [
    bg, tint(.06), surface, tint(dark ? .23 : .12), tint(.22), tint(.34),
    blend(surface, readable(color,surface), .34), readable(color,surface,3), readable(color,surface),
    readable(color,surface,5), blend(ink,color,.24),
    base, blend(base, bg === white ? black : white, .12), blend(base, bg === white ? black : white, .25),
    blend(onBase,base,.15), onBase
  ];
}
function variables(theme, dark, main = 'accent') {
  const { colors, radius, font, size, spacing } = theme;
  const ink = colors.neutral;
  const bg = dark ? blend(black, ink, .2) : white;
  const text = readable(ink, bg, 12);
  const hero = dark ? blend(bg,colors[main],.19) : blend(bg,colors[main],.069);
  const base = readable(colors[main], hero, 5);
  return {
    '--paper': bg, '--hero': hero, '--ink': text, '--accent': base,
    '--contrast': readable(white,base), '--muted': blend(bg,text,.77),
    '--soft': blend(bg,base,.14), '--line': blend(bg,text,.19),
    '--card-bg': dark ? blend(bg,white,.06) : white,
    '--brand-one': colors.brand1, '--brand-two': colors.brand2,
    '--round': radius+'px', '--frame': Math.min(24,radius+8)+'px',
    '--display': fonts[font], '--body': fonts[font === 'Fraunces' ? 'Inter' : font],
    '--base-size': size/16+'rem', '--space': spacing/100,
    'color-scheme': dark ? 'dark' : 'light'
  };
}
function variableText(theme, dark, main) {
  return Object.entries(variables(theme,dark,main)).map(([name,value]) => `${name}: ${value};`).join('\n  ');
}
