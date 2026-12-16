// Native dialogs handle keyboard focus, dismissal and focus trapping.
const root = document.getElementById('ds-app');
const dialog = document.getElementById('ds-dialog');
const find = selector => root.querySelector(selector);
function openDialog(title, content) {
  dialog.lang = state.editing && state.view !== 'page' ? 'nb' : state.language;
  dialog.innerHTML = `<div class="between"><h2 id="ds-dialog-title">${title}</h2>
    ${iconButton('close',dialog.lang==='en'?'Close':'Lukk','close')}</div>${content}`;
  if (!dialog.open) dialog.showModal();
}
function blockDetails(id) {
  const item = buildingBlocks().find(b=>b.id===id);
  openDialog(item.name,`<p>${item.body}</p>
    <div class="actions">${external(t(docs,'https://designsystemet.no/en')+item.path,t('Les dokumentasjonen','Read documentation'),'action primary')}
      <button class="action secondary" data-do="builder">${t('Åpne temabygger','Open theme builder')}</button></div>`);
}
function addColor() {
  openDialog('Ny fargeskala',`<form id="add-color">
    <label class="setting">Navn<input name="name" maxlength="40" placeholder="brand3" required></label>
    <p>Start med en liten bokstav. Bruk a–z, tall og enkle bindestreker.</p>
    <label class="setting">Grunnfarge<input type="color" name="hex" value="#AD376C"></label>
    <p role="alert"></p><button class="button solid">Legg til fargeskala</button></form>`);
}
function importTheme() {
  openDialog('Importer config', `<p>Lim inn en konfigurasjon eller velg en JSON-fil. Farger og hjørneradius fra det første temaet oppdaterer temaet du jobber med.</p>
    <form id="import-theme">
      <input type="file" id="local-json" accept=".json,application/json" aria-label="Velg konfigurasjonsfil">
      <textarea required aria-label="Konfigurasjon" name="json" placeholder="Lim inn designsystemet.config.json"></textarea>
      <p role="alert"></p><button class="button solid">Importer tema</button>
    </form>`);
}
function exportFile(format) {
  const theme = current();
  if (format==='css') {
    return {name:'theme.css', text:`/* Forenklede variabler for prototypen */\n:root {\n  ${variableText(theme,false)}\n}\n\n[data-color-scheme="dark"] {\n  ${variableText(theme,true)}\n}\n`};
  }
  const data = { themes:{ [state.id]: {colors:theme.colors, borderRadius:theme.radius} } };
  return {name:'designsystemet.config.json', text:JSON.stringify(data,null,2)};
}
function exportTheme(format='json') {
  const file = exportFile(format);
  openDialog('Ta i bruk tema',`
    ${segments('Filformat','format',[['json','Config-fil'],['css','CSS-fil']],format)}
    <p>${format==='css'?'CSS-en inneholder prototypens variabler for lys og mørk modus. Last inn skrifttypen separat.':
    'Config-filen inneholder grunnfargene og hjørneradiusen fra temaet ditt. Typografi og avstand er foreløpig bare med i CSS-filen.'}</p>
    <textarea readonly aria-label="${file.name}" id="export-text">${escapeHtml(file.text)}</textarea>
    <div class="actions">
      <button class="button solid" data-do="download" data-id="${format}">${icon('download',17)}Last ned ${format==='css'?'CSS':'config'}</button>
      <button class="button" data-do="copy-file">${icon('copy',17)}Kopier</button>
    </div>
    <small>Forenklet eksport for utprøving. ${external(themeGuide,'Les om tema i Figma og kode.')}</small>`);
}
function download(file) {
  const type = file.name.endsWith('css') ? 'text/css':'application/json';
  const url = URL.createObjectURL(new Blob([file.text], {type}));
  const a = document.createElement('a');
  a.href = url;
  a.download = file.name;
  a.click();
  setTimeout(()=>URL.revokeObjectURL(url),3000);
}
async function copyValue(value, button) {
  try {
    await navigator.clipboard.writeText(value);
    if (button.dataset.do==='copy-file') button.textContent = 'Kopiert';
    else toast('Kopiert '+value);
  } catch {
    if (button.dataset.do==='copy-file') {
      dialog.querySelector('textarea').select();
      button.textContent='Kopier med Ctrl/Cmd + C';
    } else {
      openDialog('Fargekode',`<input readonly aria-label="Fargekode" value="${value}">`);
      dialog.querySelector('input').select();
    }
  }
}
dialog.addEventListener('change', async event=>{
  if (event.target.id!=='local-json') return;
  const file = event.target.files[0];
  if (!file) return;
  const form = event.target.form;
  if (file.size>500000) {
    form.querySelector('[role=alert]').textContent='Velg en fil under 500 kB.';
    return;
  }
  form.elements.json.value = await file.text();
});
dialog.addEventListener('submit',event=>{
  event.preventDefault();
  const form = event.target;
  const data = new FormData(form);
  try {
    if (form.id==='add-color') {
      const name = data.get('name').trim();
      if (!isName(name) || Object.hasOwn(current().colors,name)) throw Error('Velg et gyldig og unikt navn.');
      if (Object.keys(current().colors).length>=80) throw Error('Du kan ha opptil 80 skalaer.');
      checkpoint();
      current().colors[name] = data.get('hex').toUpperCase();
      state.color=name;
    } else if (form.id==='import-theme') {
      const json = JSON.parse(data.get('json'));
      const dataTheme = Object.values(json.themes || {})[0] || json;
      const imported = readTheme(dataTheme,current());
      checkpoint();
      state.themes[state.id] = imported;
      state.color = null;
      state.panel = 'colors';
    }
    dialog.close();
    persist();
    render();
    toast(form.id==='add-color'?'Fargeskala lagt til':'Tema importert');
  } catch(error) {
    form.querySelector('[role=alert]').textContent = error instanceof SyntaxError ? 'Sjekk at konfigurasjonen er gyldig JSON.' : error.message;
  }
});
