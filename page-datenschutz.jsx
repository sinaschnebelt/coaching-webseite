/* global React, ReactDOM */
// ENTWURF. Muss vor dem Livegang an Hosting, Formular-Dienst und Calendly angepasst
// und am besten mit einem Datenschutz-Generator oder einer Fachperson geprüft werden.
function Datenschutz() {
  return (
    <LegalPage title={t('Datenschutzerklärung', 'Privacy policy')}>
      <p style={{ background: 'var(--primary-pale)', padding: 14, borderRadius: 12, color: 'var(--ink)' }}>[[Entwurf: wird angepasst, sobald Hosting, Formular-Dienst und Terminbuchung feststehen.]]</p>
      <H>1. Verantwortliche</H>
      <p>Sina Schnebelt, [[Anschrift]], E-Mail: [[E-Mail-Adresse]]</p>
      <H>2. Hosting</H>
      <p>Diese Website wird bei [[Hosting-Anbieter]] gehostet. Beim Aufruf werden technisch notwendige Daten (z. B. IP-Adresse, Zeitpunkt, aufgerufene Seite) in Server-Logfiles verarbeitet. Rechtsgrundlage ist Art. 6 Abs. 1 lit. f DSGVO.</p>
      <H>3. Kontaktformular und E-Mail</H>
      <p>Wenn du mir über das Formular oder per E-Mail schreibst, verarbeite ich deine Angaben (Name, E-Mail, Nachricht), um deine Anfrage zu beantworten (Art. 6 Abs. 1 lit. b DSGVO). Das Formular wird über [[Formular-Dienst]] übermittelt.</p>
      <H>4. Terminbuchung</H>
      <p>Für die Terminbuchung nutze ich [[Calendly / anderer Dienst]]. Wenn du dort einen Termin buchst, gelten zusätzlich die Datenschutzhinweise des Anbieters.</p>
      <H>5. Schriftarten und Icons</H>
      <p>[[Vor Livegang: Schriften und Icons lokal einbinden, damit keine Daten an Google Fonts oder unpkg übertragen werden.]]</p>
      <H>6. Deine Rechte</H>
      <p>Du hast das Recht auf Auskunft, Berichtigung, Löschung, Einschränkung der Verarbeitung, Datenübertragbarkeit und Widerspruch sowie das Recht auf Beschwerde bei einer Datenschutz-Aufsichtsbehörde, z. B. dem Bayerischen Landesamt für Datenschutzaufsicht.</p>
    </LegalPage>
  );
}
function App() { React.useEffect(() => { mountIcons(); }, []); return (<><NavBar active="" /><Datenschutz /><Footer /></>); }
ReactDOM.createRoot(document.getElementById('root')).render(<App />);
