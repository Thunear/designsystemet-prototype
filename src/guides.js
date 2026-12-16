// Longer sections share links and layout with the embedded home page preview.
const docsUrl = path => t(docs,'https://designsystemet.no/en') + path;
const moreLink = (path, label) => external(docsUrl(path), `${label}${icon('arrow')}`, 'more-link');
const slackUrl = 'https://designsystemet.no/slack';

function firstSteps() {
  const steps = [
    {
      illustration: `<span class="palette-demo"><i></i><i></i><i></i></span>`,
      title: t('Sett opp temaet ditt','Create your theme'),
      copy: t('Prøv profilfargene dine på siden du ser nå. Juster skrift og hjørner, og se hvordan det fungerer i lys og mørk modus.',
        'Try your brand colours on this page. Adjust the type and corners, then check the result in light and dark modes.'),
      link: `<a href="#temabygger" data-do="builder">${t('Åpne temabygger','Open theme builder')}${icon('arrow')}</a>`
    },
    {
      illustration: `<span class="tools-demo">${mark('24 24',contactMarks.figma,'',28)}${icon('code',30)}</span>`,
      title: t('Bruk det i design og kode','Use it in design and code'),
      copy: t('Del temaet med teamet. Med de samme designvariablene i Figma og i kode får knappen samme farge begge steder.',
        'Share your theme with the team. Using the same tokens in Figma and code gives your buttons the same colour in both places.'),
      link: moreLink('/fundamentals/start-here/own-theme',t('Se oppsett for Figma og kode','Set up Figma and code'))
    },
    {
      illustration: `<span class="extend-demo"><i></i><i></i>${icon('add',27)}</span>`,
      title: t('Utvid med det du trenger','Add what you need'),
      copy: t('Kombiner ferdige komponenter med dine egne. Bruk variablene fra temaet når du lager noe nytt, så følger det med når temaet endres.',
        'Combine existing components with your own. Use theme variables for new components so they change along with your theme.'),
      link: moreLink('/fundamentals/theme/variables',t('Utforsk designvariablene','Explore theme variables'))
    }
  ];
  return `<section class="getting-started" id="kom-i-gang" tabindex="-1">
    <h2>${t('Kom i gang med nytt designsystem','Start a new design system')}</h2>
    <p class="lead">${t('Lag et tema, del det med teamet og bygg videre i ditt eget tempo.',
      'Create a theme, share it with your team and build on it at your own pace.')}</p>
    <div class="three-up">
      ${steps.map(step=>`<article class="first-step">
        <div>
          <div class="step-illustration" aria-hidden="true">${step.illustration}</div>
          <h3>${step.title}</h3>
          <p>${step.copy}</p>
        </div>
        ${step.link}
      </article>`).join('')}
    </div>
  </section>`;
}

function responsibilities() {
  const own = [
    t('Logo, farger og typografi','Your logo, colours and type'),
    t('Ikoner og illustrasjoner','Icons and illustrations'),
    t('Språket dere bruker i tjenestene','The language of your services'),
    t('Komponenter som løser deres faglige behov','Components specific to your domain'),
    t('Hvordan teamene bidrar og tar beslutninger','How teams contribute and make decisions')
  ];
  const shared = [
    t('Komponenter i Figma og kode','Components for Figma and code'),
    t('Mønstre for vanlige oppgaver','Patterns for common tasks'),
    t('Temaer med lys og mørk modus','Themes with light and dark modes'),
    t('Dokumentasjon, testing og vedlikehold','Documentation, testing and maintenance'),
    t('Et fagmiljø som deler erfaringer','A community that shares its experience')
  ];
  const panel = (title, lines) => `<div>
    <h3>${title}</h3>
    <ul>${lines.map(line=>`<li>${icon('check',19)}<span>${line}</span></li>`).join('')}</ul>
  </div>`;
  return `<section class="responsibilities">
    <h2>${t('Du tar deg av det du kan best','Focus on what you know best')}</h2>
    <div class="two-up">
      ${panel(t('Dette tar dere med','What you bring'), own)}
      ${panel(t('Dette får dere fra Designsystemet','What Designsystemet provides'), shared)}
    </div>
    ${moreLink('/fundamentals/start-here/own-theme',t('Les mer om temaer','Learn about themes'))}
  </section>`;
}

function aiSection() {
  const points = [
    [t('Gi KI konkrete byggeklosser','Give AI specific building blocks'),
      t('Be KI bruke radioknapper fra Designsystemet og farger fra temaet deres. Da kan dere kjenne igjen tjenesten allerede i første utkast.',
        'Ask AI to use radio buttons from Designsystemet and colours from your theme. The first draft can already feel like your service.')],
    [t('Bygg på nettstandarder','Build on web standards'),
      t('En radioknapp i HTML har innebygd støtte for tastatur. Når dere gjenbruker komponenten, får dere med den oppførselen.',
        'HTML radio buttons support keyboard navigation. Reusing the component preserves that behaviour.')],
    [t('Test hele oppgaven med mennesker','Test the whole task with people'),
      t('En testet komponent er en god start. Sjekk også om folk forstår valgene og klarer å fullføre oppgaven med hjelpemidlene de bruker.',
        'A tested component is a good start. Check that people understand the choices and can complete the task with their own assistive tools.')]
  ];
  return `<section class="ai-section">
    <h2>${t('Et felles fundament for generativ KI','A shared foundation for generative AI')}</h2>
    <p class="lead">${t('Hva skjer når du ber KI lage et skjema? Med et felles sett med komponenter kan teamene lage skjemaer som fungerer likt på tvers av tjenester.',
      'What happens when you ask AI to draft a form? With shared components, teams can build forms that work the same way across services.')}</p>
    <div class="two-up">
      <figure class="ai-example">
        <figcaption>${t('«La meg velge hvordan jeg vil bli varslet.»','“Let me choose how to get notified.”')}</figcaption>
        <div class="form-example">
          <strong>${t('Hvordan vil du bli varslet?','How should we notify you?')}</strong>
          <span>${t('På e-post','By email')}</span>
          <span>${t('På SMS','By text message')}</span>
        </div>
        <div class="foundation">${logo()} Designsystemet</div>
        <div class="standards">HTML &ensp; CSS &ensp; ARIA</div>
      </figure>
      <ul>${points.map(([title,copy])=>`<li>${icon('check',21)}<div>
        <h3>${title}</h3><p>${copy}</p>
      </div></li>`).join('')}</ul>
    </div>
  </section>`;
}

function community() {
  return `<section class="community two-up">
    <div>
      <h2>${t('Vi gjør dette sammen','We build this together')}</h2>
      <p>${t('Folk fra over 300 virksomheter deler erfaringer på Slack. Still et spørsmål, vis frem noe du har laget eller bli med på en åpen demo.',
        'People from more than 300 organisations share their experiences on Slack. Ask a question, show your work or join an open demo.')}</p>
      ${external(slackUrl,mark('24 24',contactMarks.slack,'',21)+t('Bli med på Slack','Join us on Slack'),'action primary')}
    </div>
    <div>
      <h3>${t('Ett team på tvers av virksomheter','One team across organisations')}</h3>
      <p>${t('Digdir, Udir, Brønnøysundregistrene, Mattilsynet og KS Digital utvikler Designsystemet i fellesskap.',
        'Digdir, Udir, the Brønnøysund Register Centre, the Norwegian Food Safety Authority and KS Digital develop Designsystemet together.')}</p>
      ${moreLink('/intro/collaboration',t('Slik samarbeider vi','How we work together'))}
      <h3>${t('Mønstersamarbeidet','Working together on patterns')}</h3>
      <p>${t('Hvordan gjør vi det enklere å fylle ut et skjema? Vi sammenligner løsninger og deler det som fungerer.',
        'How can we make forms easier to complete? We compare solutions and share what works.')}</p>
      ${moreLink('/patterns',t('Se mønstrene','Explore patterns'))}
    </div>
  </section>`;
}
