// The home page and preview use the same rendering functions.
const t = (nb, en) => state.language === 'en' ? en : nb;
function iconButton(action, label, glyph, attrs = '') {
  return `<button type="button" class="icon-button" data-do="${action}" aria-label="${label}" title="${label}" ${attrs}>${icon(glyph)}</button>`;
}
function external(url, label, cls='') {
  return `<a class="${cls}" href="${url}" target="_blank" rel="noopener noreferrer">${label}</a>`;
}
function wordmark() {
  return `<a class="wordmark" data-do="home" href="#forside">${logo()}Designsystemet</a>`;
}
function siteHeader() {
  const base = t(docs,'https://designsystemet.no/en');
  const menu = [
    external(base+'/intro/about-the-design-system','Intro'),
    `<a href="#kom-i-gang" data-do="start">${t('Kom i gang','Get started')}</a>`,
    external(base+'/components',t('Komponenter','Components')),
    external(base+'/patterns',t('Mønstre','Patterns')),
    external(base+'/blog',t('Blogg','Blog')),
    `<a data-do="builder" href="#temabygger">${t('Temabygger','Theme builder')}</a>`
  ].join('');
  const mode = state.dark ? t('Lys modus','Light mode') : t('Mørk modus','Dark mode');
  return `<header class="masthead">
    ${wordmark()}
    <nav class="main-links" aria-label="${t('Hovedmeny','Main navigation')}">${menu}</nav>
    <div class="utility">
      ${iconButton('mode',mode,state.dark ? 'sun':'moon')}
      <button data-do="language" class="language" aria-label="${t('Switch to English','Bytt til norsk')}">${icon('language',19)} ${t('English','Norsk')}</button>
      <button data-do="menu" class="mobile-menu" aria-label="${t('Meny','Menu')}" aria-expanded="${state.menu}">${icon(state.menu?'close':'menu')} ${t('Meny','Menu')}</button>
    </div>
    ${state.menu ? `<nav class="flyout">${menu}</nav>` : ''}
  </header>`;
}
function themesPanel() {
  return `<section class="switcher wrap" aria-labelledby="identity">
    <h2 id="identity">${t('Bygg med din identitet','Make it yours')}</h2>
    <p>${t('Samme byggeklosser, ulike uttrykk. Velg et tema og se hvordan siden forandrer seg.',
      'The same building blocks, four distinct looks. Choose a theme to see this page change.')}</p>
    <div class="choices" role="group" aria-labelledby="identity">
      ${Object.entries(presets).map(([id, theme])=>`
        <button class="choice ${id}" data-do="theme" data-id="${id}" aria-pressed="${state.id===id}">
          ${emblem(id)}<span>${theme.name}</span><i>${icon('check',15)}</i>
        </button>`).join('')}
    </div>
  </section>`;
}
function buildingBlocks() {
  return [
    { id:'tokens', name:'Design tokens', path:'/fundamentals/theme/variables',
      intro:t('Del verdier mellom Figma og kode.','Share values between Figma and code.'),
      body:t('Start med farger, avstander og typografi. Du kan koble disse verdiene til komponentene dere allerede har, og endre dem på ett sted.',
        'Connect colours, spacing and typography to your existing components and update them in one place.'),
      art:`<div class="swatch-book">${['#553f9a','#ec5960','#eda72d','#026bc3'].map(c=>`<i style="--sample:${c}"></i>`).join('')}</div>` },
    { id:'components', name:t('Komponenter','Components'), path:'/components',
      intro:t('Begynn med én knapp eller et helt skjema.','Start with one button or a complete form.'),
      body:t('Trenger dere en datovelger eller en knapp? Hent bare komponentene dere trenger. Bruk dem i Figma, med CSS, som webkomponenter eller i React.',
        'Use a single button alongside your own components. Work in Figma, CSS, Web Components or React.'),
      art:`<div class="ui-sample"><i>${icon('check',17)}</i><b></b><em></em></div>` },
    { id:'style', name:'CSS', path:'/fundamentals/code/css',
      intro:t('Gi egne komponenter riktig stil.','Style the components you already have.'),
      body:t('Behold rammeverket dere bruker i dag. Ta i bruk CSS for én komponent, eller la hele løsningen hente farger og former fra samme tema.',
        'Keep your current framework. Use CSS for one component or apply a shared theme across your service.'),
      art:`<div class="letter-sample">Aa</div>` },
    { id:'patterns', name:t('Mønstre','Patterns'), path:'/patterns',
      intro:t('Se hvordan andre løser vanlige oppgaver.','See how others solve common tasks.'),
      body:t('Bruk et mønster som oppskrift når dere designer en brukerreise. Du kan følge rådene selv om dere lager alle komponentene selv.',
        'Use a pattern as a guide for a user journey, even when you build every component yourself.'),
      art:`<div class="pattern-sample">${'<i></i>'.repeat(8)}</div>` }
  ];
}
function modularSection() {
  return `<section id="byggeklosser" class="modules wrap" tabindex="-1">
    <div>
      <h2>${t('Bruk det du trenger','Use what you need')}</h2>
      <p>${t('Velg én byggekloss, kombiner flere eller bruk hele Designsystemet som grunnlag for ditt eget.',
        'Pick a single building block, mix several, or use the whole system as your foundation.')}</p>
      <ul>${[
        t('<strong>Har dere et designsystem?</strong> Prøv én komponent dere mangler, og gi den deres egne farger.',
          '<strong>Already have a design system?</strong> Add a missing component in your own colours.'),
        t('<strong>Skal dere bygge noe nytt?</strong> Sett opp et tema som designerne og utviklerne kan dele.',
          '<strong>Starting from scratch?</strong> Set up a theme your designers and developers can share.'),
        t('<strong>Trenger dere bare råd?</strong> Bruk mønstrene og veiledningen uten å installere en eneste pakke.',
          '<strong>Just looking for advice?</strong> Use the patterns and guidance without installing a package.')
      ].map(line=>`<li><i>${icon('check',16)}</i><span>${line}</span></li>`).join('')}</ul>
    </div>
    <div class="tiles">${buildingBlocks().map(b=>`<button class="tile ${b.id}" data-do="block" data-id="${b.id}">
      <strong>${b.name}</strong><span>${b.intro}</span><div aria-hidden="true">${b.art}</div></button>`).join('')}
    </div>
  </section>`;
}
function homepage(inPreview=false) {
  const label = t('Åpne temabygger','Open theme builder');
  const heading = t('<span>Fleksible</span> byggeklosser til ditt designsystem',
    '<span>Flexible</span> building blocks for your design system');
  return `<div lang="${state.language}" class="home ${state.id} ${state.dark?'night':''}">
    <div class="sky">
      ${siteHeader()}
      <section class="hero wrap">
        <div class="intro">
          <h1 tabindex="-1">${heading}</h1>
          <p>${t('Lag digitale tjenester med byggeklosser som passer sammen. Helt gratis. Helt åpent. Helt ditt.',
            'Build digital services with pieces that fit together. Free, open and entirely yours.')}</p>
          <div class="actions">
            <a href="#temabygger" data-do="builder" class="action primary">${icon('palette',21)}${label}</a>
            <a href="#byggeklosser" data-do="blocks" class="action secondary">${t('Se byggeklossene','Explore building blocks')}</a>
          </div>
        </div>
        ${illustration()}
      </section>
    </div>
    ${themesPanel()}
    ${modularSection()}
    <section class="start" id="kom-i-gang" tabindex="-1"><div class="wrap">
      <h2>${t('Kom i gang med ditt designsystem','Get started with your design system')}</h2>
      <p>${t('Velg hvor du vil begynne.','Choose where you want to start.')}</p>
      <div class="actions">
        <button data-do="builder" class="action primary">${label}</button>
        ${external(t(docs,'https://designsystemet.no/en')+'/fundamentals',t('Les dokumentasjonen','Read the documentation'),'action secondary')}
      </div>
    </div></section>
    <footer class="wrap">${wordmark()}${external('https://github.com/digdir/designsystemet','GitHub')}</footer>
    ${inPreview ? '' : '<span class="sr" role="status" id="theme-announcement"></span>'}
  </div>`;
}
