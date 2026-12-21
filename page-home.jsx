/* global React, ReactDOM */
function HeroSlider() {
  // Auto-advancing cross-fade slider. Each slide is its own <image-slot>:
  // drop your own image onto any of them and it persists.
  const slides = [
    { id: 'hero-slide-1', src: 'assets/hero-1.jpeg' },
    { id: 'hero-slide-2', src: 'assets/hero-2.jpeg' },
    { id: 'hero-slide-3', src: 'assets/hero-3.jpeg' },
  ];
  const [active, setActive] = React.useState(0);
  React.useEffect(() => {
    const id = setInterval(() => setActive((i) => (i + 1) % slides.length), 5000);
    return () => clearInterval(id);
  }, []);
  return (
    <div style={{ position: 'absolute', inset: 0 }}>
      {slides.map((s, i) => (
        <div key={s.id} style={{
          position: 'absolute', inset: 0,
          opacity: i === active ? 1 : 0,
          transition: 'opacity 1.4s ease',
        }}>
          <image-slot
            id={s.id}
            fit="cover"
            src={s.src}
            placeholder={t('Bild hier ablegen', 'Drop image here')}
            style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', borderRadius: 0, background: 'var(--canvas-soft)' }}
          ></image-slot>
        </div>
      ))}
      {/* dots */}
      <div style={{ position: 'absolute', bottom: 20, left: '50%', transform: 'translateX(-50%)', display: 'flex', gap: 8, zIndex: 2 }}>
        {slides.map((s, i) => (
          <button key={s.id} onClick={() => setActive(i)} aria-label={'Slide ' + (i + 1)} style={{
            width: i === active ? 26 : 9, height: 9, borderRadius: 9999, border: 'none', cursor: 'pointer',
            background: i === active ? 'var(--primary)' : 'rgba(14,15,12,0.25)', transition: 'all .3s ease', padding: 0,
          }}></button>
        ))}
      </div>
    </div>
  );
}

function Hero() {
  return (
    <section id="top" style={{ position: 'relative', overflow: 'hidden' }}>
      <HeroSlider />
      {/* Light sage scrim keeps the image subtle so dark text stays legible */}
      <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(105deg, rgba(232,235,230,0.90) 0%, rgba(232,235,230,0.82) 50%, rgba(232,235,230,0.74) 100%)', pointerEvents: 'none' }}></div>

      <div style={{ position: 'relative', maxWidth: 'var(--container-max)', margin: '0 auto', padding: '88px 24px 96px' }}>
        <div style={{ maxWidth: 660 }}>
          <span style={{
            display: 'inline-flex', alignItems: 'center', gap: 8, background: 'var(--primary-pale)',
            color: 'var(--positive-deep)', borderRadius: 9999, padding: '6px 14px', fontSize: 14, fontWeight: 600, marginBottom: 24,
          }}>
            <Icon name="badge-check" size={16} /> {t('Technische Projektmanagerin & Agile Coach', 'Technical Project Manager & Agile Coach')}
          </span>
          <h1 style={{
            fontFamily: 'var(--font-display)', fontWeight: 900, fontSize: 'clamp(44px, 7vw, 84px)',
            lineHeight: 0.98, color: 'var(--ink)', margin: '0 0 22px', letterSpacing: '-0.02em',
          }}>
            {t('Agile, die', 'Agile that')}<br/>{t('wirklich liefert.', 'actually ships.')}
          </h1>
          <p style={{ fontSize: 20, lineHeight: '30px', color: 'var(--ink)', margin: '0 0 30px', maxWidth: 540, fontWeight: 500 }}>
            {t(
              'Ich begleite Engineering-Teams von der Discovery bis zum Launch und richte Entwicklung, QA und Stakeholder auf gemeinsame Ziele aus. Scrum, agile Transformationen und Leadership-Coaching für Unternehmen.',
              'I guide engineering teams from discovery to launch and align development, QA and stakeholders around shared goals. Scrum, agile transformations and leadership coaching for companies.'
            )}
          </p>
          <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap' }}>
            <a href="kontakt.html" style={{
              background: 'var(--primary)', color: 'var(--on-primary)', borderRadius: 'var(--radius-xl)',
              padding: '14px 28px', fontWeight: 600, fontSize: 16, textDecoration: 'none', display: 'inline-flex', alignItems: 'center', gap: 8,
            }}>{t('Transformation starten', 'Start a transformation')} <Icon name="arrow-right" size={18} /></a>
            <a href="angebot.html" style={{
              background: 'var(--canvas)', color: 'var(--ink)', border: '1px solid var(--ink)', borderRadius: 'var(--radius-xl)',
              padding: '14px 28px', fontWeight: 600, fontSize: 16, textDecoration: 'none',
            }}>{t('So arbeite ich', 'How I work')}</a>
          </div>
          <div style={{ display: 'flex', gap: 36, marginTop: 44, flexWrap: 'wrap' }}>
            {[['7+', t('Jahre in Softwarelieferung', 'years in software delivery')], ['5+', t('begleitete Teams', 'teams guided')], [t('München', 'Munich'), t('remote oder vor Ort', 'remote or on-site')]].map(([n, l]) => (
              <div key={l}>
                <div style={{ fontFamily: 'var(--font-display)', fontWeight: 900, fontSize: 32, color: 'var(--ink)' }}>{n}</div>
                <div style={{ fontSize: 14, color: 'var(--body)', maxWidth: 130 }}>{l}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function ServicesPreview() {
  const items = [
    ['user', t('Individuelles Coaching', 'One-on-one Coaching'), t('1:1-Begleitung für deinen nächsten Schritt: Frauen in Tech, KI für Projektmanagement und agile Praxis.', '1:1 guidance for your next step: women in tech, AI for project management and agile practice.')],
    ['refresh-cw', t('Agile Transformation', 'Agile Transformation'), t('Für Teams, die ihre Prozesse schärfen und verlässlicher liefern wollen. Welches Framework passt, finden wir gemeinsam heraus.', 'For teams that want to sharpen their processes and deliver more reliably. We figure out together which framework fits.')],
    ['compass', t('Agile Leadership', 'Agile Leadership'), t('Coaching für Engineering-Führungskräfte: Ausrichtung, Priorisierung und gesunde Lieferung im Maßstab.', 'Coaching for engineering leaders: alignment, prioritization and healthy delivery at scale.')],
  ];
  return (
    <section style={{ background: 'var(--canvas)' }}>
      <div style={{ maxWidth: 'var(--container-max)', margin: '0 auto', padding: '72px 24px' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', flexWrap: 'wrap', gap: 16, marginBottom: 40 }}>
          <div style={{ maxWidth: 620 }}>
            <div style={{ fontSize: 12, fontWeight: 600, letterSpacing: '.06em', textTransform: 'uppercase', color: 'var(--mute)', marginBottom: 12 }}>{t('Was ich tue', 'What I do')}</div>
            <h2 style={{ fontFamily: 'var(--font-display)', fontWeight: 900, fontSize: 'clamp(32px, 4.5vw, 48px)', lineHeight: 1.02, color: 'var(--ink)', margin: 0, letterSpacing: '-0.02em' }}>
              {t('Drei Wege, mit mir zu arbeiten.', 'Three ways to work with me.')}
            </h2>
          </div>
          <a href="angebot.html" style={{ fontSize: 15, fontWeight: 600, color: 'var(--ink)', textDecoration: 'none', display: 'inline-flex', alignItems: 'center', gap: 6, whiteSpace: 'nowrap' }}>
            {t('Ganzes Angebot ansehen', 'See full services')} <Icon name="arrow-right" size={16} />
          </a>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: 16 }}>
          {items.map(([icon, title, desc]) => (
            <div key={title} style={{
              background: 'var(--canvas)', border: '1px solid var(--canvas-soft)',
              borderRadius: 'var(--radius-xl)', padding: 28, display: 'flex', flexDirection: 'column', gap: 14,
            }}>
              <span style={{
                width: 48, height: 48, borderRadius: 12, display: 'inline-flex', alignItems: 'center', justifyContent: 'center',
                background: 'var(--primary-pale)', color: 'var(--positive-deep)',
              }}><Icon name={icon} size={24} /></span>
              <h3 style={{ fontFamily: 'var(--font-display)', fontWeight: 900, fontSize: 22, margin: 0, color: 'var(--ink)' }}>{title}</h3>
              <p style={{ fontSize: 15, lineHeight: '22px', margin: 0, color: 'var(--body)' }}>{desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function CtaBand() {
  return (
    <section style={{ background: 'var(--canvas-soft)' }}>
      <div style={{ maxWidth: 'var(--container-max)', margin: '0 auto', padding: '72px 24px' }}>
        <div style={{ background: 'var(--ink)', borderRadius: 'var(--radius-xl)', padding: 'clamp(32px, 5vw, 56px)', textAlign: 'center' }}>
          <h2 style={{ fontFamily: 'var(--font-display)', fontWeight: 900, fontSize: 'clamp(30px, 4.5vw, 48px)', lineHeight: 1.02, color: '#fff', margin: '0 0 16px', letterSpacing: '-0.02em' }}>
            {t('Bringen wir deine ', 'Let’s get your ')}<span style={{ color: 'var(--primary)' }}>{t('Lieferung', 'delivery')}</span>{t(' in Bewegung.', ' moving.')}
          </h2>
          <p style={{ fontSize: 18, lineHeight: '27px', color: 'rgba(255,255,255,0.75)', margin: '0 auto 28px', maxWidth: 540 }}>
            {t('Erzähl mir von deinem Team und wo es feststeckt. Ich melde mich mit einer ehrlichen Ersteinschätzung.', 'Tell me about your team and where it’s stuck. I’ll get back to you with an honest first assessment.')}
          </p>
          <a href="kontakt.html" style={{
            background: 'var(--primary)', color: 'var(--on-primary)', borderRadius: 'var(--radius-xl)',
            padding: '14px 30px', fontWeight: 600, fontSize: 16, textDecoration: 'none', display: 'inline-flex', alignItems: 'center', gap: 8,
          }}>{t('Termin buchen', 'Book a call')} <Icon name="arrow-right" size={18} /></a>
        </div>
      </div>
    </section>
  );
}

function Page() {
  React.useEffect(() => { window.mountIcons(); });
  return (<div><NavBar active="index.html" /><Hero /><ServicesPreview /><CtaBand /><Footer /></div>);
}
ReactDOM.createRoot(document.getElementById('root')).render(<Page />);
