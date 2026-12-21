/* global React, ReactDOM */
// Angaben gemäß § 5 DDG. Alles in [[...]] muss Sina noch ausfüllen.
function Impressum() {
  return (
    <LegalPage title={t('Impressum', 'Legal notice')}>
      <H>{t('Angaben gemäß § 5 DDG', 'Information according to § 5 DDG')}</H>
      <p>Sina Schnebelt<br/>[[Straße Hausnummer]]<br/>[[PLZ]] München<br/>Deutschland</p>
      <H>{t('Kontakt', 'Contact')}</H>
      <p>E-Mail: [[E-Mail-Adresse]]<br/>{t('Telefon', 'Phone')}: [[Telefonnummer, optional]]</p>
      <H>{t('Umsatzsteuer', 'VAT')}</H>
      <p>{t('Umsatzsteuer-Identifikationsnummer gemäß § 27a UStG', 'VAT ID according to § 27a UStG')}: [[USt-IdNr. oder Hinweis Kleinunternehmerin]]</p>
      <H>{t('Verantwortlich für den Inhalt', 'Responsible for content')}</H>
      <p>Sina Schnebelt, {t('Anschrift wie oben', 'address as above')}</p>
      <H>{t('Verbraucherstreitbeilegung', 'Consumer dispute resolution')}</H>
      <p>{t('Ich bin nicht bereit oder verpflichtet, an Streitbeilegungsverfahren vor einer Verbraucherschlichtungsstelle teilzunehmen.', 'I am neither willing nor obliged to take part in dispute resolution proceedings before a consumer arbitration board.')}</p>
    </LegalPage>
  );
}
function App() { React.useEffect(() => { mountIcons(); }, []); return (<><NavBar active="" /><Impressum /><Footer /></>); }
ReactDOM.createRoot(document.getElementById('root')).render(<App />);
