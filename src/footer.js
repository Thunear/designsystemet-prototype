// Adapted from the shared footer in digdir/designsystemet.
function siteFooter() {
  const about = [
    [docsUrl('/intro/about-the-design-system'),t('Om designsystemet','About Designsystemet')],
    [docsUrl('/changelog'),t('Endringslogg','Changelog')],
    [docsUrl('/intro/privacy-policy'),t('Personvernerklæring','Privacy policy')],
    ['https://uustatus.no/nb/erklaringer/publisert/faeb324d-9b3f-40b0-b715-92cac356a916',
      t('Tilgjengelighetserklæring','Accessibility statement')]
  ];
  const contacts = [
    ['email','mailto:designsystem@digdir.no','designsystem@digdir.no'],
    ['slack',slackUrl,t('Bli med på Slack','Join us on Slack')],
    ['github','https://github.com/digdir/designsystemet','GitHub'],
    ['figma','https://www.figma.com/@designsystemet','Figma']
  ];
  return `<footer class="site-footer">
    <div class="footer-columns">
      <div>
        <a href="#forside" data-do="home" aria-label="${t('Designsystemet, forside','Designsystemet home')}">
          ${mark('193 28',neutralWordmark,'footer-mark',193)}
        </a>
        <p>${t('Designsystemet er en felles verktøykasse med grunnleggende UI-komponenter, retningslinjer og mønstre du kan bruke når du utvikler digitale løsninger. Det er åpent og gratis for alle.',
          'Designsystemet is a shared toolbox of basic UI components, guidelines, and patterns that you can use when developing digital solutions. It is open and free for everyone.')}</p>
      </div>
      <div>
        <h2>${t('Om nettstedet','About this site')}</h2>
        <ul>
          ${about.map(([url,label])=>`<li>${external(url,label)}</li>`).join('')}
          <li><button data-do="storage">${t('Administrer lokal lagring','Manage local storage')}</button></li>
        </ul>
      </div>
      <div>
        <h2>${t('Kom i kontakt med oss','Get in touch with us')}</h2>
        <ul>${contacts.map(([id,url,label])=>`<li>
          <a href="${url}">${mark('24 24',contactMarks[id],'contact-mark',24)}${label}</a>
        </li>`).join('')}</ul>
      </div>
    </div>
    <div class="footer-bottom">
      <div>
        <p>© ${new Date().getFullYear()} Designsystemet</p>
        <a href="https://www.digitalpublicgoods.net/r/designsystemet"
          aria-label="${t('Designsystemet i registeret for digitale fellesgoder','Designsystemet in the Digital Public Goods registry')}">
          ${mark('1188 520',publicGoodsBadge,'dpg-badge',60)}
        </a>
      </div>
    </div>
  </footer>`;
}

// The prototype only stores preferences locally. It has no consent endpoint.
function storageDialog() {
  openDialog(t('Lokal lagring','Local storage'),`
    <p>${t('Prototypen kan huske temaendringer, språk og lys eller mørk modus i denne nettleseren.',
      'This prototype can remember theme edits, language and light or dark mode in this browser.')}</p>
    <p>${t('Slår du av lagring, slettes de lagrede innstillingene. Du kan fortsatt arbeide med temaet til du laster siden på nytt.',
      'Turning storage off removes saved settings. You can keep editing until the page reloads.')}</p>
    <div class="actions">
      <button class="button solid" data-do="toggle-storage">${state.remember?
        t('Slå av og slett lagrede innstillinger','Turn off and remove saved settings'):
        t('Husk innstillingene mine','Remember my settings')}</button>
      <button class="button" data-do="close">${t('Avbryt','Cancel')}</button>
    </div>`);
}
