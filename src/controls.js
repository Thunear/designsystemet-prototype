// Theme editor. Each panel renders controls for one family of design tokens.
const historyByTheme = {};
function timeline() {
  return historyByTheme[state.id] ??= {past:[], future:[]};
}
function checkpoint() {
  const history = timeline();
  history.past.push(copy(current()));
  if (history.past.length > 50) history.past.shift();
  history.future.length = 0;
}
function stepHistory(direction) {
  const { past, future } = timeline();
  const [source, target] = direction === 'undo' ? [past,future] : [future,past];
  if (!source.length) return;
  target.push(current());
  state.themes[state.id] = source.pop();
  if (!current().colors[state.primary]) state.primary = 'accent';
  if (!current().colors[state.color]) state.color = null;
  persist();
}
function selectControl(label, key, choices, value) {
  const options = Object.entries(choices).map(([id,name]) =>
    `<option value="${id}" ${value===id?'selected':''}>${name}</option>`).join('');
  return `<label class="select-box"><span class="sr">${label}</span>
    <select data-field="${key}" aria-label="${label}">${options}</select>${icon('down',16)}</label>`;
}
function segments(label, action, options, value) {
  return `<div class="segments" role="group" aria-label="${label}">${options.map(([id,name,glyph]) =>
    `<button data-do="${action}" data-id="${id}" aria-pressed="${value===id}" aria-label="${name}" title="${name}">
      ${glyph ? icon(glyph,18) : name}</button>`).join('')}</div>`;
}
function rangeControl(label, field, min, max, unit) {
  const value = current()[field];
  return `<label class="setting"><span class="between">${label}<output id="value-${field}">${value}${unit}</output></span>
    <input type="range" data-field="${field}" data-unit="${unit}" value="${value}" min="${min}" max="${max}">
  </label>`;
}
function miniScale(hex) {
  return `<span class="mini-scale" aria-hidden="true">${scale(hex,state.dark).map(c=>`<i style="background:${c}"></i>`).join('')}</span>`;
}
function palettePanel() {
  if (state.color) return colorDetail(state.color);
  const entries = Object.entries(current().colors);
  function rows(status) {
    return entries.filter(([name])=>Object.hasOwn(statuses,name)===status).map(([name,hex])=>
      `<button data-do="color" data-id="${name}" class="color-row">
        <span class="swatch" style="background:${hex}"></span><strong>${name}</strong>
        <code>${hex}</code>${icon('right',16)}${miniScale(hex)}
      </button>`).join('');
  }
  return `<h2>Farger</h2>
    <p>Velg en grunnfarge for å justere hele skalaen.</p>
    <h3>Fargeskalaer</h3>${rows(false)}
    <button class="button add" data-do="new-color">${icon('add',19)}Legg til fargeskala</button>
    <h3>Statusfarger</h3>${rows(true)}`;
}
function tokenGrid(hex, name) {
  let index = 0;
  const colors = scale(hex,state.dark);
  return Object.entries(groups).map(([group, variants]) =>
    `<div class="token-row"><span>${group}</span>${variants.map(variant=>{
      const color = colors[index++];
      const title = `${name} ${group} ${variant} · ${color}`;
      return `<button data-do="copy-token" data-id="${color}" aria-label="Kopier ${title}" title="${title}" style="background:${color}"></button>`;
    }).join('')}</div>`).join('');
}
function colorDetail(name) {
  const hex = current().colors[name];
  const custom = !Object.hasOwn(presets[state.id].colors,name);
  return `<div class="detail-heading">${iconButton('back','Alle fargeskalaer','left')}<h2>${name}</h2></div>
    <label class="setting">Grunnfarge
      <input aria-label="Velg grunnfarge" data-field="color" type="color" value="${hex}">
    </label>
    <label class="setting">Hex
      <input data-field="hex" type="text" maxlength="7" spellcheck="false" value="${hex}" aria-describedby="hex-hint">
    </label>
    <small id="hex-hint">Skriv seks tegn, for eksempel #0062BA.</small>
    <h3>Kontrast mot hvitt og svart</h3>
    <div class="contrast" id="contrast">${contrastSample(hex)}</div>
    <h3>${state.dark?'Mørk':'Lys'} fargeskala</h3>
    <p>Trykk på en farge for å kopiere hex-koden.</p>
    <div id="detail-grid">${tokenGrid(hex,name)}</div>
    ${custom ? '<button class="button danger" data-do="delete-color">'+icon('trash',17)+'Slett skala</button>' : ''}
    <button class="button solid wide" data-do="back">Ferdig</button>`;
}
function contrastSample(hex) {
  return [white,'#000000'].map(c=>`<span style="color:${c};background:${hex}">Aa · ${ratio(hex,c).toFixed(2)}:1</span>`).join('');
}
function typographyPanel() {
  const names = { Inter:'Inter', Nunito:'Nunito', Space:'Space Grotesk', Fraunces:'Fraunces' };
  return `<h2>Typografi</h2><p>Velg skrifttype og størrelse på brødteksten. Overskriftene skaleres i samme forhold.</p>
    <h3>Skrifttype</h3>${Object.entries(fonts).map(([id,font])=>
      `<button class="font-row" data-do="font" data-id="${id}" aria-pressed="${current().font===id}">
        <span style='font-family:${font}'>Aa</span>${names[id]}${current().font===id?icon('check'):''}</button>`).join('')}
    ${rangeControl('Grunnstørrelse','size',14,22,' px')}
    <button class="button" data-do="view" data-id="type">Se typeskalaen</button>`;
}
function sizePanel() {
  return `<h2>Størrelse</h2><p>Tilpass avstanden mellom elementene i temaet.</p>
    ${rangeControl('Avstand','spacing',75,135,' %')}
    ${segments('Avstand','spacing',[['80','Tett'],['100','Standard'],['125','Luftig']],String(current().spacing))}
    <h3>Avstandsskala</h3>
    <div id="spacing-demo">${sizeDemo()}</div>`;
}
function sizeDemo() {
  return [4,8,12,16,24,32,48,64].map(x=>{
    const n = Math.round(x*current().spacing/100);
    return `<div class="size-row"><code>${n} px</code><i style="width:${n}px"></i></div>`;
  }).join('');
}
function radiusPanel() {
  return `<h2>Hjørner</h2><p>Juster avrundingen på knapper, felter og kort.</p>
    ${rangeControl('Hjørneradius','radius',0,32,' px')}
    <div class="radius-options">${[0,4,8,12,16,24].map(n=>
      `<button data-do="radius" data-id="${n}" aria-pressed="${current().radius===n}"><i style="border-top-left-radius:${n}px"></i>${n} px</button>`).join('')}</div>
    <button class="button" data-do="view" data-id="components">Se komponenter</button>`;
}
function advancedPanel() {
  return `<h2>Avansert</h2>
    <p>Endringer lagres i denne nettleseren når lokal lagring er tilgjengelig.</p>
    <h3>Konfigurasjon</h3>
    <button class="button wide" data-do="import">${icon('file',18)}Importer config</button>
    <button class="button wide" data-do="export">${icon('download',18)}Ta i bruk tema</button>
    <h3>Gjenopprett</h3>
    <button class="button wide" data-do="reset">${icon('reset',18)}Tilbakestill dette temaet</button>
    <h3>Om prototypen</h3><p>Fargeskalaene er forenklede. Bruk ${external('https://theme.designsystemet.no/no','den offisielle temabyggeren')} for å generere endelige verdier.</p>`;
}
const panelViews = { colors:palettePanel, type:typographyPanel, size:sizePanel, radius:radiusPanel, tools:advancedPanel };
function builder() {
  const themes = Object.fromEntries(Object.entries(presets).map(([id,x])=>[id,x.name]));
  const colors = Object.fromEntries(Object.keys(current().colors).map(key=>[key,key]));
  const open = state.mobileEditor ? 'mobile-edit' : '';
  const collapsed = state.collapsed ? 'is-collapsed' : '';
  return `<div class="editor ${open} ${collapsed}">
    <header class="appbar">
      ${wordmark(true)}<span class="crumb">/ &nbsp; Temabygger</span>
      <div class="theme-dropdown">${emblem(state.id)}${selectControl('Velg tema','theme',themes,state.id)}</div>
      <div class="editor-end">
        ${iconButton('undo','Angre','undo',timeline().past.length?'':'disabled')}
        ${iconButton('redo','Gjør om','redo',timeline().future.length?'':'disabled')}
        ${external(themeGuide,'Dokumentasjon','docs')}
        <button class="button solid" data-do="export" aria-label="Ta i bruk tema">${icon('download',18)}<span>Ta i bruk tema</span></button>
      </div>
    </header>
    <div class="workspace">
      <nav class="rail" aria-label="Temainnstillinger">
        ${panels.map(([id,label,glyph])=>`<button data-do="panel" data-id="${id}" aria-pressed="${state.panel===id&&!state.collapsed}">${icon(glyph,22)}${label}</button>`).join('')}
      </nav>
      <aside aria-label="Innstillinger" class="inspector">
        ${iconButton('collapse','Skjul innstillinger','panel')}
        ${panelViews[state.panel]()}
        <button class="button solid mobile-only" data-do="show-preview">Vis resultat</button>
      </aside>
      <section class="work-area" aria-label="Forhåndsvisning">
        <div class="toolbar">
          ${state.collapsed ? iconButton('collapse','Vis innstillinger','panel') : ''}
          <button class="button mobile-only" data-do="show-editor">${icon('settings',17)}Rediger</button>
          ${selectControl('Visning','view',views,state.view)}
          <div class="main-color"><i style="background:${current().colors[state.primary]}"></i>${selectControl('Hovedfarge','primary',colors,state.primary)}</div>
          <div class="toolbar-end">
            ${segments('Modus','appearance',[['light','Lys','sun'],['dark','Mørk','moon']],state.dark?'dark':'light')}
            ${segments('Skjerm','device',[['desktop','Stor skjerm','desktop'],['phone','Mobil','phone']],state.phone?'phone':'desktop')}
          </div>
        </div>
        <div class="canvas"><div class="preview themed ${state.phone?'phone':''}"></div></div>
      </section>
    </div>
  </div>`;
}
