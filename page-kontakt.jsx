/* global React, ReactDOM */
const { useState } = React;

function Contact() {
  const [sent, setSent] = useState(false);
  return (
    <section style={{ background: 'var(--canvas-soft)' }}>
      <div style={{ maxWidth: 'var(--container-max)', margin: '0 auto', padding: '64px 24px 80px' }}>
        <div style={{ background: 'var(--canvas)', borderRadius: 'var(--radius-xl)', padding: 'clamp(28px, 5vw, 56px)', display: 'flex', gap: 48, flexWrap: 'wrap', justifyContent: 'space-between' }}>
          <div style={{ flex: '1 1 360px', maxWidth: 460 }}>
            <div style={{ fontSize: 12, fontWeight: 600, letterSpacing: '.06em', textTransform: 'uppercase', color: 'var(--mute)', marginBottom: 14 }}>{t('Kontakt', 'Contact')}</div>
            <h1 style={{ fontFamily: 'var(--font-display)', fontWeight: 900, fontSize: 'clamp(34px, 5vw, 56px)', lineHeight: 1, color: 'var(--ink)', margin: '0 0 18px', letterSpacing: '-0.02em' }}>
              {t('Bringen wir deine', 'Let’s get your')}<br/>{t('Lieferung in Bewegung.', 'delivery moving.')}
            </h1>
            <p style={{ fontSize: 18, lineHeight: '27px', color: 'var(--body)', margin: '0 0 24px' }}>
              {t(
                'Erzähl mir von deinem Team und wo es feststeckt. Ich melde mich mit einer ehrlichen Ersteinschätzung und ob ich helfen kann.',
                'Tell me about your team and where it’s stuck. I’ll get back with an honest first assessment and whether I can help.'
              )}
            </p>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
              {[['map-pin', t('München · vor Ort oder remote', 'Munich · on-site or remote')], ['clock', t('Antwort innerhalb von 1 Werktag', 'Reply within 1 business day')]].map(([ic, label]) => (
                <div key={label} style={{ display: 'flex', alignItems: 'center', gap: 12, fontSize: 15, color: 'var(--ink)', fontWeight: 600 }}>
                  <span style={{ width: 36, height: 36, borderRadius: 9999, background: 'var(--primary-pale)', display: 'inline-flex', alignItems: 'center', justifyContent: 'center', color: 'var(--positive-deep)' }}><Icon name={ic} size={18} /></span>
                  {label}
                </div>
              ))}
            </div>
            <div style={{ marginTop: 24, padding: 20, background: 'var(--primary-pale)', borderRadius: 'var(--radius-lg)' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 6 }}>
                <span style={{ color: 'var(--positive-deep)', display: 'inline-flex' }}><Icon name="gift" size={18} /></span>
                <span style={{ fontFamily: 'var(--font-display)', fontWeight: 900, fontSize: 17, color: 'var(--ink)' }}>{t('Lieber direkt einen Termin?', 'Prefer to book directly?')}</span>
              </div>
              <p style={{ fontSize: 14, lineHeight: '21px', color: 'var(--body)', margin: '0 0 14px' }}>
                {t('Buch dir ein unverbindliches Kennenlernen. Das erste Gespräch ist gratis.', 'Book a no-strings intro call. The first conversation is free.')}
              </p>
              <a href="https://calendly.com/" target="_blank" rel="noopener" style={{ display: 'inline-flex', alignItems: 'center', gap: 8, background: 'var(--primary)', color: 'var(--on-primary)', textDecoration: 'none', borderRadius: 'var(--radius-xl)', padding: '12px 22px', fontWeight: 600, fontSize: 15 }}>
                <Icon name="calendar" size={17} /> {t('Termin buchen', 'Book a call')}
              </a>
            </div>
          </div>
          <div style={{ flex: '1 1 320px', maxWidth: 420 }}>
            {sent ? (
              <div style={{ background: 'var(--primary-pale)', borderRadius: 'var(--radius-lg)', padding: 32, textAlign: 'center', height: '100%', boxSizing: 'border-box', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 12 }}>
                <span style={{ width: 56, height: 56, borderRadius: 9999, background: 'var(--primary)', display: 'inline-flex', alignItems: 'center', justifyContent: 'center', color: 'var(--on-primary)' }}><Icon name="check" size={28} /></span>
                <div style={{ fontFamily: 'var(--font-display)', fontWeight: 900, fontSize: 24, color: 'var(--ink)' }}>{t('Danke, angekommen!', 'Thanks, received!')}</div>
                <div style={{ fontSize: 15, color: 'var(--body)' }}>{t('Ich melde mich innerhalb von 1 Werktag. Das erste Gespräch ist gratis.', 'I’ll be in touch within 1 business day. The first conversation is free.')}</div>
              </div>
            ) : (
              <form onSubmit={(e) => { e.preventDefault(); setSent(true); }} style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
                <Input label={t('Name', 'Name')} placeholder={t('Dein Name', 'Your name')} required />
                <Input label={t('E-Mail', 'Email')} type="email" placeholder={t('du@beispiel.de', 'you@example.com')} required />
                <label style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
                  <span style={{ fontSize: 14, fontWeight: 600, color: 'var(--ink)' }}>{t('Worum geht es?', 'What’s it about?')}</span>
                  <select defaultValue="" style={{
                    background: 'var(--canvas)', color: 'var(--ink)', border: '1px solid var(--ink)',
                    borderRadius: 'var(--radius-md)', padding: '12px 16px', fontSize: 16, fontFamily: 'var(--font-sans)', appearance: 'none',
                  }}>
                    <option value="" disabled>{t('Bitte wählen', 'Please choose')}</option>
                    <option>{t('Individuelles Coaching', 'One-on-one Coaching')}</option>
                    <option>{t('Agile Transformation', 'Agile Transformation')}</option>
                    <option>{t('Agile Leadership', 'Agile Leadership')}</option>
                    <option>{t('Etwas anderes', 'Something else')}</option>
                  </select>
                </label>
                <label style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
                  <span style={{ fontSize: 14, fontWeight: 600, color: 'var(--ink)' }}>{t('Deine Anfrage', 'Your message')}</span>
                  <textarea rows={3} placeholder={t('Ein paar Zeilen zu deinem Team und euren Zielen', 'A few lines about your team and your goals')} style={{
                    background: 'var(--canvas)', color: 'var(--ink)', border: '1px solid var(--ink)',
                    borderRadius: 'var(--radius-md)', padding: '12px 16px', fontSize: 16, fontFamily: 'var(--font-sans)', resize: 'vertical',
                  }} />
                </label>
                <Button variant="primary" type="submit" fullWidth>{t('Nachricht senden', 'Send message')}</Button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

function Page() {
  React.useEffect(() => { window.mountIcons(); });
  return (
    <div>
      <NavBar active="kontakt.html" />
      <Contact />
      <Footer />
    </div>
  );
}
ReactDOM.createRoot(document.getElementById('root')).render(<Page />);
