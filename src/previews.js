// Canvas views are presentation only. Editing always goes through the inspector.
const services = [
  ['Parkering og trafikk','Søk om beboerparkering eller finn en ledig plass.','accent'],
  ['Skole og barnehage','Søk om barnehageplass, SFO eller skoleskyss.','brand1'],
  ['Helse og omsorg','Finn fastlege, helsestasjon og hjemmetjenester.','brand2'],
  ['Kultur og fritid','Besøk biblioteket og se hva som skjer i kommunen.','neutral']
];
function serviceCards(query='') {
  return services.map(([title,desc,key],index)=>{
    if (!`${title} ${desc}`.toLowerCase().includes(query.toLowerCase().trim())) return '';
    const hex = current().colors[key === 'accent'? state.primary : key];
    return `<button class="service" data-do="service" data-id="${index}" style="--badge:${hex};--on-badge:${readable(white,hex)}">
      <b>${title[0]}</b><strong>${title}</strong><span>${desc}</span>
    </button>`;
  }).join('') || '<p>Ingen treff. Prøv et annet søkeord.</p>';
}
function cityPreview() {
  return `<div class="sample city">
    <div class="city-mast">
      <strong>${emblem('fjellskog')}Fjellfjord kommune</strong>
      <button data-do="city-services">Tjenester</button>
      <button data-do="city-contact">Kontakt</button>
    </div>
    <div class="city-hero">
      <div><h2>Gode tjenester for alle som bor i Fjellfjord</h2>
        <p>Søk etter tjenester og finn informasjon fra kommunen.</p>
        <form id="city-search"><input type="search" name="search" aria-label="Søk i tjenester" placeholder="Hva leter du etter?">
          <button class="action primary">Søk</button></form>
      </div>
      <svg viewBox="0 0 300 235" aria-hidden="true"><circle cx="231" cy="53" r="38" fill="var(--brand-one)"/>
        <path d="M5 206 115 44 233 206" fill="var(--brand-two)" opacity=".3"/>
        <path d="M78 206 184 86 295 206" fill="var(--accent)"/>
        <rect x="4" y="198" width="292" height="28" rx="12" fill="var(--muted)"/></svg>
    </div>
    <section id="services" tabindex="-1"><h3>Tjenester</h3><div class="services" aria-live="polite">${serviceCards()}</div></section>
  </div>`;
}
function componentPreview() {
  return `<div class="sample gallery">
    <h2>Komponenter</h2>
    <section><h3>Knapper</h3><div class="actions">
      <button class="action primary" data-do="sample">Lagre endringer</button>
      <button class="action secondary" data-do="clear">Avbryt</button>
      <button class="action primary" disabled>Deaktivert</button>
    </div></section>
    <section><h3>Skjemafelt</h3>
      <form id="sample-form">
        <label>Navn<input type="text" placeholder="Skriv inn navn" autocomplete="off"></label>
        <label><input type="checkbox"> Send meg varsler</label>
        <label><input type="radio" name="format" checked> E-post</label>
        <label><input type="radio" name="format"> SMS</label>
      </form>
    </section>
    <section><h3>Varsler</h3>
      ${Object.keys(statuses).map((key,i)=>{
        const bg = blend(variables(current(),state.dark)['--paper'],current().colors[key],.16);
        return `<div class="notice" style="background:${bg};color:${readable(current().colors.neutral,bg)};border-color:${current().colors[key]}">
          ${['Du kan redigere opplysningene senere.','Endringene er lagret.','Du har ulagrede endringer.','Fyll inn alle obligatoriske felt.'][i]}</div>`;
      }).join('')}
    </section>
    <section><h3>Kort</h3><div class="services">${serviceCards()}</div></section>
  </div>`;
}
function scalesPreview() {
  return `<div class="sample gallery"><h2>Fargesystem</h2><p>Trykk på en farge for å kopiere hex-koden.</p>
    <div class="scales">${Object.entries(current().colors).map(([name,hex])=>
      `<section><button class="edit-scale" data-do="color" data-id="${name}">
        <i class="swatch" style="background:${hex}"></i>${name}${icon('right',16)}</button>
        ${tokenGrid(hex,name)}</section>`).join('')}</div></div>`;
}
function typePreview() {
  const sizes = [2.5,2.06,1.72,1.44,1.22,1.12,1,.89,.83];
  const keys = ['heading-xl','heading-lg','heading-md','heading-sm','heading-xs','body-lg','body-md','body-sm','body-xs'];
  return `<div class="sample types">${sizes.map((factor,i)=>{
    const px = Math.round(current().size*factor);
    const line = Math.round(px*(i<5?1.2:1.5));
    return `<div class="type-step"><code>${keys[i]}<small>${px} / ${line} px</small></code>
      <span style="font-size:${px/16}rem;line-height:${line/px};${i<5?'font-weight:650;font-family:var(--display)':''}">
      ${i<5?'Søk om bostedsparkering':'Vi behandler søknaden din innen tre uker.'}</span></div>`;
  }).join('')}</div>`;
}
const previewViews = {
  page: () => homepage(true), city: cityPreview, components: componentPreview,
  scales: scalesPreview, type: typePreview
};
