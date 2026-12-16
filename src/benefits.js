function benefitsByRole() {
  return {
    leaders: {
      label:t('Ledere','Leaders'),
      items:[
        [t('Mer tid til fagoppgavene','More time for the service'),t('Når team deler skjemafelt og feilmeldinger, kan de bruke mer tid på det folk trenger hjelp til.',
          'Sharing form fields and error messages leaves teams more time to work on what people need help with.')],
        [t('Felles vedlikehold','Shared maintenance'),t('En forbedring av tastaturnavigasjonen i en meny kan komme flere tjenester til gode når de oppdaterer samme komponent.',
          'An improvement to keyboard navigation can benefit several services when they update the same menu component.')],
        [t('Et kjent møte med tjenesten','Familiar interactions'),t('Folk som har søkt om barnehageplass, kan kjenne igjen hvordan de laster opp vedlegg når de søker om skoleplass.',
          'People who have applied for childcare can recognise how to attach a file when they apply for a school place.')]
      ]
    },
    designers: {
      label:t('Designere','Designers'),
      items:[
        [t('Fra skisse til test','From sketch to test'),t('Sett sammen et skjema i Figma og test rekkefølgen på spørsmålene mens det er lett å gjøre endringer.',
          'Assemble a form in Figma and test the order of questions while changes are still easy.')],
        [t('Din visuelle profil','Your visual identity'),t('Prøv ut farger og typografi på de samme komponentene som utviklerne skal bruke.',
          'Try colours and type on the same components the developers will use.')],
        [t('Mønstre å bygge på','Patterns to build on'),t('Se hvordan andre har løst en oppgave, og bruk innsikten når du tester med egne brukere.',
          'See how others solved a task and use that insight when testing with your own users.')]
      ]
    },
    developers: {
      label:t('Utviklere','Developers'),
      items:[
        [t('Start med én komponent','Start with one component'),t('Prøv en knapp i en eksisterende løsning. Ta i bruk resten når dere trenger det.',
          'Try a button in an existing service. Add other components as you need them.')],
        [t('Del verdier med designere','Share values with designers'),t('Hent fargene fra samme tema som i Figma. Når profilen endres, kan dere oppdatere verdiene ett sted.',
          'Use colours from the same theme as Figma. Update shared values in one place when the brand changes.')],
        [t('Behold teknologien din','Keep your stack'),t('Bruk CSS og webkomponenter i løsningen dere har fra før, eller hent komponentene for React.',
          'Bring CSS and Web Components into your existing application or use the React components.')]
      ]
    }
  };
}

// Same assumptions as designsystemet.no/no/intro/gains.
const hoursPerYear = 1695;
const rates = { own:0.35, direct:0.25 };

function savings({solutions, people, usage}) {
  const years = solutions * people * rates[usage];
  return {hours: Math.round(years * hoursPerYear), years};
}
function estimateText(inputs) {
  const {hours,years} = savings(inputs);
  const locale = state.language==='nb'?'nb-NO':'en-GB';
  const total = hours.toLocaleString(locale);
  const fte = years.toLocaleString(locale,{maximumFractionDigits:1});
  return `<strong>${total} ${t(hours===1?'time':'timer',hours===1?'hour':'hours')}</strong>
    ${t(`per år · ${fte} årsverk`,`per year · ${fte} FTE`)}`;
}

function calculator() {
  const inputs = state.estimate;
  return `<div class="calculator">
    <h3>${t('Hvor mye tid kan dere frigjøre?','How much time could you free up?')}</h3>
    <div class="estimate-fields">
      <label>${t('Nye løsninger per år','New services per year')}
        <input type="number" min="0" step="1" required data-calc="solutions" value="${inputs.solutions}">
      </label>
      <label>${t('Årsverk per løsning','FTEs per service')}
        <input type="number" min="0" step="0.1" required data-calc="people" value="${inputs.people}">
      </label>
      <label>${t('Bruk av Designsystemet','Use of Designsystemet')}
        <select data-calc="usage">
          <option value="own" ${inputs.usage==='own'?'selected':''}>${t('Bygge eget system','Build our own system')}</option>
          <option value="direct" ${inputs.usage==='direct'?'selected':''}>${t('Bruke direkte','Use directly')}</option>
        </select>
      </label>
      <output aria-live="polite" aria-atomic="true">${estimateText(inputs)}</output>
    </div>
    <details>
      <summary>${t('Slik beregner vi anslaget','How we calculate the estimate')}</summary>
      <p>${t('Vi ganger antall løsninger med årsverk til design og frontend per løsning og 1 695 timer per årsverk. Vi anslår at dere kan frigjøre 35 % av tiden hvis dere bygger et eget designsystem på toppen, og 25 % ved direkte bruk. Gevinsten vil variere.',
        'We multiply the number of services by the design and frontend effort per service and 1,695 hours per full-time year. The estimated savings are 35% for building your own system on top and 25% for direct use. Actual savings will vary.')}</p>
      ${moreLink('/intro/gains',t('Les om grunnlaget for anslaget','See the basis for the estimate'))}
    </details>
  </div>`;
}

function updateCalculator(node) {
  const calculator = node.closest('.calculator');
  const output = calculator.querySelector('output');
  const inputs = {};
  for (const field of calculator.querySelectorAll('[data-calc]')) {
    if (!field.validity.valid) {
      output.textContent = t('Sjekk verdiene i feltene.','Check the values in the fields.');
      return;
    }
    inputs[field.dataset.calc] = field.type==='number' ? field.valueAsNumber : field.value;
  }
  if (!Number.isSafeInteger(savings(inputs).hours)) {
    output.textContent = t('Prøv mindre tall.','Try smaller numbers.');
    return;
  }
  state.estimate = inputs;
  output.innerHTML = estimateText(inputs);
}

function benefitCards(role) {
  return role.items.map(([title,body],i)=>`<article>
    <span aria-hidden="true" class="motif motif-${i}"></span>
    <h3>${title}</h3><p>${body}</p>
  </article>`).join('');
}

function benefitsSection() {
  const roles = benefitsByRole();
  return `<section class="benefits">
    <div class="section-row">
      <h2>${t('Hva får du igjen?','What’s in it for you?')}</h2>
      <select aria-label="${t('Vis fordeler for','Show benefits for')}" data-field="audience">
        ${Object.entries(roles).map(([key,role])=>`
          <option value="${key}" ${key===state.audience?'selected':''}>${role.label}</option>`).join('')}
      </select>
    </div>
    <div class="three-up" aria-live="polite">
      ${benefitCards(roles[state.audience])}
    </div>
    ${calculator()}
  </section>`;
}
