// Keep focus and the independent inspector/canvas scroll positions across updates.
function toast(message) {
  const item = document.getElementById('ds-toast');
  item.textContent = message;
  clearTimeout(toast.timer);
  toast.timer = setTimeout(()=>item.textContent='',2500);
}
function refreshPreview() {
  const preview = find('.preview');
  if (!preview) return;
  preview.style.cssText = variableText(current(), state.dark, state.primary);
  preview.innerHTML = previewViews[state.view]();
}
function render({resetPanel=false, resetCanvas=false}={}) {
  const focus = document.activeElement;
  const action = focus?.dataset.do;
  const sameAction = action ? `[data-do="${action}"]${focus.dataset.id?`[data-id="${focus.dataset.id}"]`:''}` : '';
  const sameField = focus?.dataset.field ? `[data-field="${focus.dataset.field}"]` : '';
  const top = find('.inspector')?.scrollTop || 0;
  const scroll = find('.canvas')?.scrollTop || 0;
  if (state.editing) {
    root.innerHTML = builder();
    refreshPreview();
    if (!resetPanel) find('.inspector').scrollTop = top;
    if (!resetCanvas) find('.canvas').scrollTop = scroll;
  } else {
    root.innerHTML = `<main class="themed">${homepage()}</main>`;
    find('main').style.cssText = variableText(current(), state.dark);
  }
  root.lang = state.editing ? 'nb' : state.language;
  document.documentElement.lang = root.lang;
  if (sameAction || sameField) find(sameAction || sameField)?.focus({preventScroll:true});
}
function toSection(selector) {
  const target = find(selector);
  if (!target) return;
  if (state.editing) {
    const canvas = find('.canvas');
    canvas.scrollTop += target.getBoundingClientRect().top - canvas.getBoundingClientRect().top - 16;
  } else target.scrollIntoView({block:'start'});
  target.focus({preventScroll:true});
}
function navigate(editing, updateUrl=true) {
  if (dialog.open) dialog.close();
  state.editing = editing;
  state.menu = state.mobileEditor = false;
  if (updateUrl) {
    try { history.pushState({},'',editing?'#temabygger':'#forside'); } catch { /* embedded preview */ }
  }
  render({resetCanvas:true,resetPanel:true});
  if (root.getBoundingClientRect().top < 0) root.scrollIntoView({block:"start"});
  find(editing?'.rail button':'h1')?.focus({preventScroll:true});
}
function chooseTheme(id) {
  state.id = id;
  state.color = null;
  state.primary = 'accent';
  persist();
  render({resetPanel:true});
  const status = find('#theme-announcement');
  if (status) status.textContent = t('Valgt tema ','Selected theme ')+current().name;
}
function chooseView(view) {
  state.view = view;
  state.mobileEditor = state.menu = false;
  render({resetCanvas:true});
}
function setValue(field, value) {
  if (current()[field] === value) return;
  checkpoint();
  current()[field] = value;
  persist();
  render();
}
function handleClick(event) {
  const button = event.target.closest('[data-do]');
  if (!button || event.ctrlKey || event.metaKey || event.shiftKey) return;
  event.preventDefault();
  const {do:action,id} = button.dataset;
  switch (action) {
    case 'home': navigate(false); return;
    case 'builder':
      if (state.editing) {
        if (dialog.open) dialog.close();
        state.collapsed = false;
        state.mobileEditor = true;
        state.menu = false;
        render();
        find('.inspector button')?.focus();
      } else navigate(true);
      return;
    case 'theme': chooseTheme(id); return;
    case 'menu': state.menu=!state.menu; break;
    case 'language': state.language=t('en','nb'); state.menu=false; break;
    case 'mode': state.dark=!state.dark; break;
    case 'start': case 'blocks':
      state.menu=false;
      render();
      toSection(action==='start'?'#kom-i-gang':'#byggeklosser');
      return;
    case 'examples': {
      state.allExamples = !state.allExamples;
      const list = find('#case-list');
      list.className = state.allExamples ? 'three-up' : 'two-up';
      list.lastElementChild.hidden = !state.allExamples;
      button.setAttribute('aria-expanded',String(state.allExamples));
      button.querySelector("span").textContent = state.allExamples ? t('Vis færre','Show fewer') : t('Vis alle tre','Show all three');
      return;
    }
    case 'storage': storageDialog(); return;
    case 'toggle-storage':
      state.remember = !state.remember;
      if (!persist()) {
        state.remember = !state.remember;
        openDialog(t('Lokal lagring','Local storage'), t('Nettleseren blokkerer lagring.','This browser blocks storage.'));
        return;
      }
      dialog.close();
      toast(state.remember ? t('Innstillingene er lagret.','Settings saved.') : t('Lagring er slått av.','Storage disabled.'));
      return;
    case 'block': blockDetails(id); return;
    case 'panel':
      state.panel = id;
      state.collapsed = false;
      state.mobileEditor = true;
      state.color = null;
      render({resetPanel:true});
      return;
    case 'collapse': state.collapsed=!state.collapsed; state.mobileEditor=false; break;
    case 'show-preview': state.mobileEditor=false; break;
    case 'show-editor': state.mobileEditor=true; state.collapsed=false; break;
    case 'appearance': state.dark=id==='dark'; break;
    case 'device': state.phone=id==='phone'; break;
    case 'view': chooseView(id); return;
    case 'color': case 'back':
      state.panel='colors';
      state.color = id || null;
      state.collapsed=false;
      state.mobileEditor=true;
      render({resetPanel:true});
      find(id?'[data-do=back]':'.color-row')?.focus({preventScroll:true});
      return;
    case 'new-color': addColor(); return;
    case 'delete-color':
      checkpoint();
      delete current().colors[state.color];
      if (state.primary===state.color) state.primary='accent';
      state.color = null;
      break;
    case 'font': setValue('font',id); return;
    case 'spacing': case 'radius': setValue(action,Number(id)); return;
    case 'undo': case 'redo': stepHistory(action); break;
    case 'reset':
      checkpoint();
      state.themes[state.id]=copy(presets[state.id]);
      state.primary='accent';
      state.color=null;
      toast('Temaet er tilbakestilt. Du kan angre.');
      break;
    case 'close': dialog.close(); return;
    case 'import': importTheme(); return;
    case 'export': exportTheme(); return;
    case 'format': exportTheme(id); dialog.querySelector('[aria-pressed=true]').focus(); return;
    case 'download': download(exportFile(id)); return;
    case 'copy-file': copyValue(dialog.querySelector('textarea').value, button); return;
    case 'copy-token': copyValue(id,button); return;
    case 'city-services': toSection('#services'); return;
    case 'city-contact': openDialog('Kontakt Fjellfjord kommune','<p>Eksempel på kontaktinformasjon i temaet.</p><p>Servicetorget er åpent mandag til fredag kl. 09–15.</p>'); return;
    case 'service': openDialog(services[id][0],`<p>${services[id][1]}</p><p>Dette er en eksempeltjeneste i forhåndsvisningen.</p>`); return;
    case 'sample': toast('Eksempel lagret i forhåndsvisningen'); return;
    case 'clear': find('#sample-form').reset(); return;
  }
  persist();
  render();
}
root.addEventListener('click',handleClick);
dialog.addEventListener('click',handleClick);
root.addEventListener('submit',event=>{
  event.preventDefault();
  if (event.target.id==='city-search') {
    find('.services').innerHTML = serviceCards(new FormData(event.target).get('search'));
    toSection('#services');
  }
});
root.addEventListener('keydown',event=>{
  if (event.key==='Escape' && state.menu) { state.menu=false; render(); find('.mobile-menu')?.focus(); }
  if (event.key==='Enter' && event.target.dataset.field==='hex') event.target.blur();
});
root.addEventListener('input',event=>{
  const input = event.target;
  if (input.dataset.calc) return updateCalculator(input);
  const field = input.dataset.field;
  if (!['color','hex','radius','spacing','size'].includes(field)) return;
  const colorField = field==='color'||field==='hex';
  let value = input.value;
  if (colorField) {
    if (!value.startsWith('#')) value='#'+value;
    const valid = isHex(value);
    input.setAttribute('aria-invalid',String(!valid));
    if (!valid) return;
    value = value.toUpperCase();
  }
  if (!input.dataset.editing) {
    checkpoint();
    input.dataset.editing='true';
  }
  if (colorField) {
    current().colors[state.color] = value;
    find('[data-field=color]').value=value;
    if (field!=='hex') find('[data-field=hex]').value=value;
    find('#contrast').innerHTML=contrastSample(value);
    find('#detail-grid').innerHTML=tokenGrid(value,state.color);
    find('.main-color i').style.background=current().colors[state.primary];
  } else {
    current()[field]=Number(value);
    find('#value-'+field).textContent=value+input.dataset.unit;
    if (field==='spacing') find('#spacing-demo').innerHTML=sizeDemo();
    root.querySelectorAll('[data-do="'+field+'"]').forEach(el=>el.setAttribute('aria-pressed',String(el.dataset.id===value)));
  }
  find('[data-do=undo]').disabled=false;
  find('[data-do=redo]').disabled=true;
  persist();
  refreshPreview();
});
root.addEventListener('change',event=>{
  const input=event.target;
  const field=input.dataset.field;
  delete input.dataset.editing;
  if (field==='audience') {
    state.audience=input.value;
    const cards = input.closest('.benefits').querySelector('.three-up');
    cards.innerHTML = benefitCards(benefitsByRole()[state.audience]);
  }
  if (field==='theme') chooseTheme(input.value);
  if (field==='view') chooseView(input.value);
  if (field==='primary') { state.primary=input.value; render(); }
  if (field==='hex') {
    if (input.getAttribute('aria-invalid')==='true') toast('Ugyldig farge. Siste gyldige verdi er beholdt.');
    input.value=current().colors[state.color];
    input.removeAttribute('aria-invalid');
  }
});
window.addEventListener('popstate',()=>navigate(location.hash==='#temabygger',false));
restore();
state.editing = location.hash==='#temabygger';
render();
