/* global React, ReactDOM */
const { useState } = React;

function PageHeader({ eyebrow, title, sub }) {
  return (
    <section style={{ background: 'var(--canvas-soft)' }}>
      <div style={{ maxWidth: 'var(--container-max)', margin: '0 auto', padding: '64px 24px 56px' }}>
        <div style={{ fontSize: 12, fontWeight: 600, letterSpacing: '.06em', textTransform: 'uppercase', color: 'var(--mute)', marginBottom: 14 }}>{eyebrow}</div>
        <h1 style={{ fontFamily: 'var(--font-display)', fontWeight: 900, fontSize: 'clamp(40px, 6vw, 72px)', lineHeight: 1, color: 'var(--ink)', margin: '0 0 18px', letterSpacing: '-0.02em', maxWidth: 820 }}>{title}</h1>
        {sub && <p style={{ fontSize: 20, lineHeight: '30px', color: 'var(--body)', margin: 0, maxWidth: 640 }}>{sub}</p>}
      </div>
    </section>
  );
}

/* ── Three offerings, side by side ── */
const OFFERS = [
  {
    icon: 'user', tag: t('Einzelbegleitung', 'One-on-one'), title: t('Individuelles Coaching', 'One-on-one Coaching'),
    desc: t('1:1-Begleitung für deinen nächsten Schritt: vertraulich, praxisnah und ganz auf dich zugeschnitten.', '1:1 guidance for your next step: confidential, hands-on and fully tailored to you.'),
    listLabel: t('Schwerpunkte', 'Focus areas'),
    list: [t('Frauen in Tech', 'Women in Tech'), t('KI für Projektmanagement', 'AI for project management'), t('Agile Transformation', 'Agile transformation')],
  },
  {
    icon: 'refresh-cw', tag: t('Für Teams', 'For teams'), title: t('Agile Transformation', 'Agile Transformation'),
    desc: t('Für Teams, die ihre Prozesse schärfen und verlässlicher liefern wollen. Ich sehe mir eure Abläufe genau an und sorge für eine stabilere Auslieferung. Welches Framework passt, finden wir gemeinsam heraus: nicht nach Namen, sondern nach Wirkung.', 'For teams that want to sharpen their processes and deliver more reliably. I take a close look at how you work and make delivery more stable. Which framework fits, we find out together: not by name, but by impact.'),
    listLabel: t('Mögliche Wege', 'Possible paths'),
    list: ['OKRs', 'Scrum', 'SAFe', 'Kanban'],
  },
  {
    icon: 'compass', tag: t('Für Führungskräfte', 'For leaders'), title: t('Agile Leadership', 'Agile Leadership'),
    desc: t('Coaching für Engineering-Führungskräfte, die ihre Teams klar ausrichten und nachhaltig liefern lassen wollen.', 'Coaching for engineering leaders who want to align their teams clearly and deliver sustainably.'),
    listLabel: t('Im Fokus', 'In focus'),
    list: [t('Ausrichtung über mehrere Teams', 'Alignment across teams'), t('Priorisierung & Fokus', 'Prioritization & focus'), t('Gesunde Lieferung im Maßstab', 'Healthy delivery at scale')],
  },
];

function OfferCard({ o }) {
  return (
    <div style={{ background: 'var(--canvas)', border: '1px solid var(--canvas-soft)', borderRadius: 'var(--radius-xl)', padding: 30, display: 'flex', flexDirection: 'column' }}>
      <span style={{ width: 52, height: 52, borderRadius: 13, display: 'inline-flex', alignItems: 'center', justifyContent: 'center', background: 'var(--primary-pale)', color: 'var(--positive-deep)', marginBottom: 20 }}><Icon name={o.icon} size={24} /></span>
      <div style={{ fontFamily: 'var(--font-display)', fontWeight: 900, fontSize: 13, color: 'var(--positive-deep)', letterSpacing: '.04em', marginBottom: 6 }}>{o.tag}</div>
      <h3 style={{ fontFamily: 'var(--font-display)', fontWeight: 900, fontSize: 24, lineHeight: 1.1, color: 'var(--ink)', margin: '0 0 12px', letterSpacing: '-0.01em' }}>{o.title}</h3>
      <p style={{ fontSize: 15, lineHeight: '23px', color: 'var(--body)', margin: '0 0 22px' }}>{o.desc}</p>
      <div style={{ marginTop: 'auto' }}>
        <div style={{ fontSize: 12, fontWeight: 600, letterSpacing: '.05em', textTransform: 'uppercase', color: 'var(--mute)', marginBottom: 12 }}>{o.listLabel}</div>
        <ul style={{ listStyle: 'none', margin: 0, padding: 0, display: 'flex', flexDirection: 'column', gap: 9 }}>
          {o.list.map((item) => (
            <li key={item} style={{ display: 'flex', gap: 10, alignItems: 'center', fontSize: 14, fontWeight: 600, color: 'var(--ink)' }}>
              <span style={{ color: 'var(--positive-deep)', flex: '0 0 auto' }}><Icon name="check" size={16} /></span>{item}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

function Offerings() {
  return (
    <section style={{ background: 'var(--canvas)' }}>
      <div style={{ maxWidth: 'var(--container-max)', margin: '0 auto', padding: '72px 24px' }}>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(290px, 1fr))', gap: 16, alignItems: 'stretch' }}>
          {OFFERS.map((o) => <OfferCard key={o.title} o={o} />)}
        </div>
      </div>
    </section>
  );
}

/* ── How a transformation runs ── */
function Approach() {
  const steps = [
    ['01', t('Entdecken', 'Discover'), t('Ich setze mich mit Teams, Leads und Stakeholdern zusammen und kartiere, wie Lieferung heute wirklich funktioniert.', 'I sit down with teams, leads and stakeholders and map how delivery really works today.')],
    ['02', t('Ausrichten', 'Align'), t('Wir definieren gemeinsame Ziele und die kleinste Menge an Änderungen, die sie bewegt. Alle committen sich auf dasselbe Ergebnis.', 'We define shared goals and the smallest set of changes that moves them. Everyone commits to the same outcome.')],
    ['03', t('Coachen', 'Coach'), t('Praxisnah mit dem Team: Ceremonies, QA-Routinen, Schätzung und Flow. Ich arbeite mit.', 'Hands-on with the team: ceremonies, QA routines, estimation and flow. I work alongside you.')],
    ['04', t('Verankern', 'Embed'), t('Ich übergebe an eure Scrum Master und Leads, mit Playbook, Metriken und dem Selbstvertrauen, ohne mich weiterzumachen.', 'I hand over to your Scrum Masters and leads, with a playbook, metrics and the confidence to carry on without me.')],
  ];
  return (
    <section style={{ background: 'var(--canvas-soft)' }}>
      <div style={{ maxWidth: 'var(--container-max)', margin: '0 auto', padding: '72px 24px' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', flexWrap: 'wrap', gap: 16, marginBottom: 44 }}>
          <h2 style={{ fontFamily: 'var(--font-display)', fontWeight: 900, fontSize: 'clamp(30px, 4.5vw, 48px)', lineHeight: 1.02, color: 'var(--ink)', margin: 0, letterSpacing: '-0.02em', maxWidth: 560 }}>
            {t('So läuft eine Transformation mit mir.', 'How a transformation runs with me.')}
          </h2>
          <span style={{ display: 'inline-flex', alignItems: 'center', gap: 8, background: 'var(--primary)', color: 'var(--on-primary)', borderRadius: 9999, padding: '8px 16px', fontSize: 14, fontWeight: 600 }}>
            <Icon name="git-branch" size={16} /> {t('In vier Schritten', 'In four steps')}
          </span>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: 16 }}>
          {steps.map(([n, title, d]) => (
            <div key={n} style={{ background: 'var(--canvas)', borderRadius: 'var(--radius-xl)', padding: 24 }}>
              <div style={{ fontFamily: 'var(--font-display)', fontWeight: 900, fontSize: 40, color: 'var(--primary)', lineHeight: 1, marginBottom: 14 }}>{n}</div>
              <h3 style={{ fontFamily: 'var(--font-display)', fontWeight: 900, fontSize: 20, color: 'var(--ink)', margin: '0 0 8px' }}>{title}</h3>
              <p style={{ fontSize: 14, lineHeight: '21px', color: 'var(--body)', margin: 0 }}>{d}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ── Reviews from colleagues (anonymous) ── */
function Reviews() {
  const filler = t('Platzhalter für eine Bewertung. Hier steht bald ein O-Ton aus der Zusammenarbeit.', 'Placeholder for a review. A quote from the collaboration will go here soon.');
  const reviews = [filler, filler, filler];
  return (
    <section style={{ background: 'var(--canvas)' }}>
      <div style={{ maxWidth: 'var(--container-max)', margin: '0 auto', padding: '72px 24px' }}>
        <div style={{ fontSize: 12, fontWeight: 600, letterSpacing: '.06em', textTransform: 'uppercase', color: 'var(--mute)', marginBottom: 14 }}>{t('Stimmen aus dem Team', 'Voices from the team')}</div>
        <h2 style={{ fontFamily: 'var(--font-display)', fontWeight: 900, fontSize: 'clamp(30px, 4.5vw, 48px)', lineHeight: 1.02, color: 'var(--ink)', margin: '0 0 44px', letterSpacing: '-0.02em', maxWidth: 620 }}>
            {t('Was Kolleg:innen über die Zusammenarbeit sagen.', 'What colleagues say about working together.')}
        </h2>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(290px, 1fr))', gap: 16 }}>
          {reviews.map((quote, i) => (
            <figure key={i} style={{ margin: 0, background: 'var(--canvas-soft)', borderRadius: 'var(--radius-xl)', padding: 30, display: 'flex', flexDirection: 'column' }}>
              <span style={{ color: 'var(--primary)', marginBottom: 16 }}><Icon name="quote" size={26} /></span>
              <blockquote style={{ margin: 0, fontSize: 16, lineHeight: '25px', color: 'var(--ink)', flex: 1 }}>{quote}</blockquote>
              <figcaption style={{ display: 'flex', alignItems: 'center', gap: 10, marginTop: 24, fontSize: 13, fontWeight: 600, color: 'var(--mute)' }}>
                <span style={{ color: 'var(--positive-deep)', display: 'inline-flex' }}><Icon name="user" size={16} /></span>
                {t('Anonyme Bewertung', 'Anonymous review')}
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ── Which offering fits, simple role-based finder ── */
function OfferFinder() {
  const roles = [
    { key: t('Einzelperson', 'Individual'), offer: t('Individuelles Coaching', 'One-on-one Coaching'), desc: t('1:1-Begleitung: Frauen in Tech, KI im PM oder agile Praxis.', '1:1 guidance: women in tech, AI in PM or agile practice.') },
    { key: t('Team', 'Team'), offer: t('Agile Transformation', 'Agile Transformation'), desc: t('Prozess-Audit, Best Practices und eine stabilere Auslieferung.', 'Process audit, best practices and more stable delivery.') },
    { key: t('Führungskraft', 'Leader'), offer: t('Agile Leadership', 'Agile Leadership'), desc: t('Coaching für Engineering-Leads: Ausrichtung und gesunde Lieferung.', 'Coaching for engineering leads: alignment and healthy delivery.') },
  ];
  const [role, setRole] = useState(roles[1].key);
  const r = roles.find((x) => x.key === role);
  const chip = (active) => ({
    border: `1px solid ${active ? 'var(--ink)' : 'var(--canvas-soft)'}`,
    background: active ? 'var(--ink)' : 'var(--canvas)',
    color: active ? '#fff' : 'var(--ink)',
    borderRadius: 'var(--radius-pill)', padding: '10px 18px', fontSize: 15, fontWeight: 600,
    cursor: 'pointer', transition: 'all .12s ease', fontFamily: 'var(--font-sans)',
  });
  return (
    <section style={{ background: 'var(--canvas-soft)' }}>
      <div style={{ maxWidth: 'var(--container-max)', margin: '0 auto', padding: '72px 24px 80px', display: 'flex', gap: 48, flexWrap: 'wrap', alignItems: 'center', justifyContent: 'space-between' }}>
        <div style={{ flex: '1 1 360px', maxWidth: 480 }}>
          <h2 style={{ fontFamily: 'var(--font-display)', fontWeight: 900, fontSize: 'clamp(28px, 4vw, 40px)', lineHeight: 1.05, color: 'var(--ink)', margin: '0 0 16px', letterSpacing: '-0.02em' }}>
            {t('Was passt zu dir?', 'What fits you?')}
          </h2>
          <p style={{ fontSize: 18, lineHeight: '27px', color: 'var(--body)', margin: 0 }}>
            {t('Sag mir, für wen du suchst, und du siehst, mit welchem Format wir am besten starten.', 'Tell me who you’re looking for, and you’ll see which format we’d best start with.')}
          </p>
        </div>
        <div style={{ flex: '0 1 380px', background: 'var(--canvas)', border: '1px solid var(--ink)', borderRadius: 'var(--radius-xl)', padding: 24, width: '100%', maxWidth: 380, boxSizing: 'border-box' }}>
          <div style={{ fontSize: 12, fontWeight: 600, letterSpacing: '.04em', textTransform: 'uppercase', color: 'var(--mute)', marginBottom: 14 }}>{t('Ich suche für …', 'I’m looking for …')}</div>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, marginBottom: 20 }}>
            {roles.map((x) => <button key={x.key} style={chip(role === x.key)} onClick={() => setRole(x.key)}>{x.key}</button>)}
          </div>
          <div style={{ background: 'var(--primary-pale)', borderRadius: 'var(--radius-lg)', padding: 18, marginBottom: 16 }}>
            <div style={{ fontFamily: 'var(--font-display)', fontWeight: 900, fontSize: 19, color: 'var(--ink)', marginBottom: 6 }}>{r.offer}</div>
            <div style={{ fontSize: 14, lineHeight: '21px', color: 'var(--body)' }}>{r.desc}</div>
          </div>
          <a href="kontakt.html" style={{ width: '100%', background: 'var(--primary)', color: 'var(--on-primary)', textDecoration: 'none', borderRadius: 'var(--radius-xl)', padding: '14px', fontWeight: 600, fontSize: 16, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8, boxSizing: 'border-box' }}>
            {t('Gespräch vereinbaren', 'Arrange a call')} <Icon name="arrow-right" size={18} />
          </a>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8, marginTop: 14, fontSize: 14, fontWeight: 600, color: 'var(--positive-deep)' }}>
            <Icon name="gift" size={16} /> {t('Das erste Gespräch ist kostenlos.', 'The first conversation is free.')}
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
      <NavBar active="angebot.html" />
      <PageHeader
        eyebrow={t('Angebot', 'Services')}
        title={t('Coaching, gebaut für Lieferung.', 'Coaching, built for delivery.')}
        sub={t('Drei Wege, mit mir zu arbeiten: von der persönlichen 1:1-Begleitung bis zur agilen Transformation ganzer Teams.', 'Three ways to work with me: from personal 1:1 guidance to the agile transformation of whole teams.')}
      />
      <Offerings />
      <Approach />
      <Reviews />
      <OfferFinder />
      <Footer />
    </div>
  );
}
ReactDOM.createRoot(document.getElementById('root')).render(<Page />);
