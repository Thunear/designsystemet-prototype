// Curated snapshot. Each slug matches an article and its local WebP cover.
function caseStudies() {
  return [
    {
      slug:'mattilsynet', name:'Mattilsynet',
      description:t('Slik deler Mattilsynet komponenter mellom team som bruker ulike rammeverk.',
        'How the Norwegian Food Safety Authority shares components across teams that use different frameworks.')
    },
    {
      slug:'kystverket', name:'Kystverket',
      description:t('Kystverket har bygget sitt eget designsystem, Styrbord, på de samme byggeklossene.',
        'The Norwegian Coastal Administration built its own design system, Styrbord, with the same building blocks.')
    },
    {
      slug:'avinor', name:'Avinor',
      description:t('Avinor bruker Designsystemet både på avinor.no og i de interne verktøyene sine.',
        'Avinor uses Designsystemet on avinor.no and in its internal tools.')
    }
  ];
}

function cover(slug) {
  return `<img src="articles/${slug}.webp" alt="" loading="lazy" decoding="async">`;
}
function examplesSection() {
  const all = state.allExamples;
  const cases = caseStudies().map(({slug,name,description},i)=>`
    <article class="case-study" ${i>=2 && !all?'hidden':''}>
      ${cover(slug)}
      <h3>${name}</h3>
      <p>${description}</p>
      ${moreLink('/blog/'+slug,t('Les om ','Read about ')+name)}
    </article>`).join('');
  return `<section>
    <div class="section-row">
      <h2>${t('Se hva andre har fått til','See what others have built')}</h2>
      <button class="more-link" data-do="examples" aria-expanded="${all}" aria-controls="case-list">
        <span>${all?t('Vis færre','Show fewer'):t('Vis alle tre','Show all three')}</span>${icon('down')}
      </button>
    </div>
    <div id="case-list" class="${all?'three-up':'two-up'}">${cases}</div>
  </section>`;
}

function newsSection() {
  const articles = [
    ['tolletaten','2026-11-24',t('Fra Material UI til Designsystemet i Tolletaten','From Material UI to Designsystemet at Norwegian Customs')],
    ['innovasjonnorge','2026-11-23',t('Innovasjon Norge bygger Koble på Designsystemet','Innovation Norway builds Koble on Designsystemet')],
    ['v2-preparing','2026-11-18',t('V2 er på vei – slik forbereder du deg','V2 is on its way – here is how to prepare')]
  ];
  const date = new Intl.DateTimeFormat(state.language==='nb'?'nb-NO':'en-GB', {dateStyle:'long',timeZone:'UTC'});
  return `<section>
    <div class="section-row">
      <h2>${t('Nytt fra oss','News')}</h2>
      ${moreLink('/blog',t('Gå til bloggen','Visit the blog'))}
    </div>
    <div class="three-up">${articles.map(([slug,iso,title])=>`
      <article class="news-story">
        ${cover(slug)}
        <time datetime="${iso}">${date.format(new Date(iso))}</time>
        <h3>${external(docsUrl('/blog/'+slug),title)}</h3>
      </article>`).join('')}
    </div>
  </section>`;
}
