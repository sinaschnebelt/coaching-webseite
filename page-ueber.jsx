/* global React, ReactDOM */

/* ── shared section heading ── */
function Eyebrow({ children }) {
  return <div style={{ fontSize: 12, fontWeight: 600, letterSpacing: '.08em', textTransform: 'uppercase', color: 'var(--mute)', marginBottom: 14 }}>{children}</div>;
}
function SectionTitle({ children, style = {} }) {
  return <h2 style={{ fontFamily: 'var(--font-display)', fontWeight: 900, fontSize: 'clamp(28px, 4vw, 42px)', lineHeight: 1.04, color: 'var(--ink)', margin: 0, letterSpacing: '-0.02em', ...style }}>{children}</h2>;
}

function PageHeader() {
  return (
    <section style={{ background: 'var(--canvas-soft)' }}>
      <div style={{ maxWidth: 'var(--container-max)', margin: '0 auto', padding: '64px 24px 56px' }}>
        <Eyebrow>{t('Über mich', 'About')}</Eyebrow>
        <h1 style={{ fontFamily: 'var(--font-display)', fontWeight: 900, fontSize: 'clamp(40px, 6vw, 72px)', lineHeight: 1, color: 'var(--ink)', margin: '0 0 18px', letterSpacing: '-0.02em', maxWidth: 760 }}>{t('Hallo, ich bin Sina.', 'Hi, I’m Sina.')}</h1>
        <p style={{ fontSize: 20, lineHeight: '30px', color: 'var(--body)', margin: 0, maxWidth: 620 }}>
          {t('Technische Projektmanagerin und Agile Coach. Ich führe komplexe Softwareprojekte von der Discovery bis zum Launch und richte Engineering, QA und Stakeholder auf gemeinsame Ziele aus.', 'Technical project manager and agile coach. I lead complex software projects from discovery to launch and align engineering, QA and stakeholders around shared goals.')}
        </p>
      </div>
    </section>
  );
}

function Bio() {
  const chips = [t('Scrum', 'Scrum'), t('Agile Transformationen', 'Agile transformations'), t('QA & Lieferung', 'QA & delivery'), t('Stakeholder-Ausrichtung', 'Stakeholder alignment'), t('Leadership-Coaching', 'Leadership coaching')];
  return (
    <section style={{ background: 'var(--canvas)' }}>
      <div style={{ maxWidth: 'var(--container-max)', margin: '0 auto', padding: '72px 24px', display: 'flex', gap: 56, alignItems: 'flex-start', flexWrap: 'wrap' }}>
        <div style={{ flex: '0 0 280px', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 20 }}>
          <image-slot id="portrait" shape="rounded" radius="24" fit="cover" src="assets/portrait.jpeg" placeholder="Portrait ablegen"
            style={{ width: 280, height: 340, background: 'var(--primary-pale)' }}></image-slot>
        </div>
        <div style={{ flex: '1 1 420px' }}>
          <h2 style={{ fontFamily: 'var(--font-display)', fontWeight: 900, fontSize: 'clamp(28px, 3.6vw, 40px)', lineHeight: 1.05, color: 'var(--ink)', margin: '0 0 20px', letterSpacing: '-0.02em' }}>
            {t('Technische PM mit Wurzeln im ', 'Technical PM with roots in ')}<span style={{ color: 'var(--primary)' }}>{t('Engineering', 'engineering')}</span>.
          </h2>
          <p style={{ fontSize: 18, lineHeight: '28px', color: 'var(--body)', margin: '0 0 16px' }}>
            {t('Ich habe als Software Engineer angefangen und bin über agiles Coaching ins Projektmanagement gewachsen. Diese Doppelrolle prägt meine Arbeit: Ich verstehe, was Entwicklungsteams brauchen, und kann es für Product und Business übersetzen.', 'I started out as a software engineer and grew into project management via agile coaching. This dual role shapes my work: I understand what development teams need and can translate it for product and business.')}
          </p>
          <p style={{ fontSize: 16, lineHeight: '25px', color: 'var(--body)', margin: '0 0 28px' }}>
            {t('Mein Fokus liegt auf klaren Prozessen, messbaren Lieferzielen und Teams, die eigenverantwortlich arbeiten, damit gute Software verlässlich entsteht.', 'My focus is on clear processes, measurable delivery goals and teams that work autonomously, so good software gets built reliably.')}
          </p>
          <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
            {chips.map((c) => (
              <span key={c} style={{ border: '1px solid var(--canvas-soft)', background: 'var(--canvas-soft)', color: 'var(--ink)', borderRadius: 9999, padding: '8px 16px', fontSize: 14, fontWeight: 600 }}>{c}</span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

/* ── Werdegang / experience timeline ── */
const ROLES = [
  {
    role: 'Scrum Master / Technical Project Manager',
    org: 'IP Dynamics',
    period: '08.2024 – ' + t('heute', 'present'),
    points: [
      t('Lieferkennzahlen deutlich verbessert: 25 % weniger Refinement-Zeit, 24 % weniger Lead Time, 50 % weniger Cycle Time, für höhere Release-Qualität.', 'Significantly improved delivery metrics: 25% less refinement time, 24% less lead time, 50% less cycle time, for higher release quality.'),
      t('Gemeinsam mit dem CTO die technische Roadmap ausgerichtet und strategische Richtung in umsetzbare Lieferpläne über alle Teams übersetzt.', 'Aligned the technical roadmap with the CTO and translated strategic direction into actionable delivery plans across all teams.'),
      t('Zwei große Launches über Engineering, QA und Product koordiniert.', 'Coordinated two major launches across engineering, QA and product.'),
      t('Business und Engineering verbunden: Stakeholder-Anforderungen in strukturierte Tickets und Prozessdiagramme übersetzt.', 'Connected business and engineering: translated stakeholder requirements into structured tickets and process diagrams.'),
    ],
  },
  {
    role: 'Salesforce Software Engineer & Consultant',
    org: 'factory42 GmbH',
    period: '06.2021 – 11.2023',
    points: [
      t('Fullstack- und E-Mail-Lösungen für Marketing-Automation entwickelt.', 'Built full-stack and email solutions for marketing automation.'),
      t('Mit Kundenteams kundenorientierte Features ausgeliefert.', 'Delivered customer-focused features together with client teams.'),
    ],
  },
  {
    role: 'Agile Consultant',
    org: 'Hubert Burda Media',
    period: '09.2019 – 06.2021',
    points: [
      t('Agile Transformationen geführt und die Zusammenarbeit zwischen Engineering, Product und Business verbessert.', 'Led agile transformations and improved collaboration between engineering, product and business.'),
      t('Cross-funktionale Teams gecoacht für effizientere, nutzerzentrierte Lieferung.', 'Coached cross-functional teams for more efficient, user-centered delivery.'),
    ],
  },
  {
    role: 'Fullstack Software Engineer',
    org: 'Hubert Burda Media',
    period: '04.2019 – 09.2019',
    points: [],
  },
];

function Werdegang() {
  return (
    <section style={{ background: 'var(--canvas-soft)' }}>
      <div style={{ maxWidth: 'var(--container-max)', margin: '0 auto', padding: '72px 24px' }}>
        <Eyebrow>{t('Werdegang', 'Career')}</Eyebrow>
        <SectionTitle style={{ marginBottom: 40 }}>{t('Vom Code zur Lieferung.', 'From code to delivery.')}</SectionTitle>
        <div>
          {ROLES.map((r, i) => (
            <div key={r.role} style={{ display: 'flex', gap: 24 }}>
              {/* rail */}
              <div style={{ flex: '0 0 18px', display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
                <span style={{ width: 16, height: 16, borderRadius: 9999, background: 'var(--primary)', border: '3px solid var(--canvas-soft)', marginTop: 30, flex: '0 0 auto' }}></span>
                {i < ROLES.length - 1 && <span style={{ width: 2, flex: 1, background: 'var(--primary-neutral)', marginTop: 6 }}></span>}
              </div>
              {/* card */}
              <div style={{ flex: 1, background: 'var(--canvas)', borderRadius: 'var(--radius-xl)', padding: 28, marginBottom: 16 }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', gap: 16, flexWrap: 'wrap', alignItems: 'flex-start', marginBottom: 4 }}>
                  <h3 style={{ fontFamily: 'var(--font-display)', fontWeight: 900, fontSize: 'clamp(20px, 2.4vw, 24px)', color: 'var(--ink)', margin: 0, letterSpacing: '-0.01em' }}>{r.role}</h3>
                  <span style={{ background: 'var(--primary-pale)', color: 'var(--positive-deep)', borderRadius: 9999, padding: '6px 14px', fontSize: 13, fontWeight: 600, whiteSpace: 'nowrap' }}>{r.period}</span>
                </div>
                <div style={{ fontSize: 16, fontWeight: 600, color: 'var(--body)', marginBottom: r.points.length ? 18 : 0 }}>
                  {r.org}
                </div>
                {r.points.length > 0 && (
                  <ul style={{ margin: 0, padding: 0, listStyle: 'none', display: 'flex', flexDirection: 'column', gap: 10 }}>
                    {r.points.map((p, j) => (
                      <li key={j} style={{ display: 'flex', gap: 12, fontSize: 15, lineHeight: '23px', color: 'var(--body)' }}>
                        <span style={{ color: 'var(--primary)', flex: '0 0 auto', marginTop: 5 }}><Icon name="check" size={16} /></span>
                        <span>{p}</span>
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ── Expertise: skills + tools ── */
const SKILL_GROUPS = [
  { icon: 'compass', title: t('Product & Strategie', 'Product & Strategy'), items: ['Requirement Engineering', 'OKR', t('Workshop-Facilitation', 'Workshop facilitation'), 'Prompt Engineering'] },
  { icon: 'code', title: t('Tech & Prototyping', 'Tech & Prototyping'), items: ['MERN Stack', 'Python', 'C', 'SQL', 'Salesforce Marketing Cloud', t('Hardware-Prototyping', 'Hardware prototyping')] },
];
const TOOLS = ['Figma', 'Atlassian Suite', 'Azure DevOps', 'Miro', 'Mural', 'Lucidchart', 'Adobe Photoshop', 'InDesign'];

function Expertise() {
  return (
    <section style={{ background: 'var(--canvas)' }}>
      <div style={{ maxWidth: 'var(--container-max)', margin: '0 auto', padding: '72px 24px' }}>
        <Eyebrow>{t('Expertise', 'Expertise')}</Eyebrow>
        <SectionTitle style={{ marginBottom: 36 }}>{t('Was ich mitbringe.', 'What I bring.')}</SectionTitle>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: 16, marginBottom: 16 }}>
          {SKILL_GROUPS.map((g) => (
            <div key={g.title} style={{ background: 'var(--canvas-soft)', borderRadius: 'var(--radius-xl)', padding: 28 }}>
              <span style={{ width: 48, height: 48, borderRadius: 12, background: 'var(--canvas)', color: 'var(--positive-deep)', display: 'inline-flex', alignItems: 'center', justifyContent: 'center', marginBottom: 18 }}><Icon name={g.icon} size={24} /></span>
              <h3 style={{ fontFamily: 'var(--font-display)', fontWeight: 900, fontSize: 20, color: 'var(--ink)', margin: '0 0 16px' }}>{g.title}</h3>
              <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
                {g.items.map((it) => (
                  <span key={it} style={{ background: 'var(--canvas)', color: 'var(--ink)', borderRadius: 9999, padding: '8px 14px', fontSize: 14, fontWeight: 600 }}>{it}</span>
                ))}
              </div>
            </div>
          ))}
        </div>
        <div style={{ background: 'var(--canvas-soft)', borderRadius: 'var(--radius-xl)', padding: 28 }}>
          <div style={{ fontSize: 12, fontWeight: 600, letterSpacing: '.08em', textTransform: 'uppercase', color: 'var(--mute)', marginBottom: 16 }}>{t('Tools', 'Tools')}</div>
          <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
            {TOOLS.map((tool) => (
              <span key={tool} style={{ background: 'var(--canvas)', color: 'var(--ink)', borderRadius: 9999, padding: '8px 14px', fontSize: 14, fontWeight: 600 }}>{tool}</span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

/* ── Ausbildung & Sprachen ── */
const EDU = [
  { degree: t('M.Sc. Medieninformatik', 'M.Sc. Media Informatics'), org: t('Ludwig-Maximilians-Universität München', 'Ludwig Maximilian University of Munich'), period: '2020 – 2023' },
  { degree: t('B.Sc. Medien- und Informationswesen', 'B.Sc. Media & Information Engineering'), org: t('Hochschule Offenburg', 'Offenburg University'), period: '2016 – 2020' },
  { degree: t('B.Sc. Medien- und Informationswesen', 'B.Sc. Media & Information Engineering'), org: 'Hong Kong Baptist University', period: '2018' },
];
const LANGS = [
  { name: t('Deutsch', 'German'), level: t('Muttersprache', 'Native'), dots: 5 },
  { name: t('Englisch', 'English'), level: t('Verhandlungssicher', 'Business fluent'), dots: 5 },
  { name: t('Spanisch', 'Spanish'), level: 'B1', dots: 3 },
];

function Ausbildung() {
  return (
    <section style={{ background: 'var(--canvas-soft)' }}>
      <div style={{ maxWidth: 'var(--container-max)', margin: '0 auto', padding: '72px 24px', display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: 48 }}>
        <div>
          <Eyebrow>{t('Ausbildung', 'Education')}</Eyebrow>
          <SectionTitle style={{ fontSize: 'clamp(24px, 3vw, 32px)', marginBottom: 28 }}>{t('Akademischer Werdegang', 'Academic background')}</SectionTitle>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
            {EDU.map((e, i) => (
              <div key={i} style={{ background: 'var(--canvas)', borderRadius: 'var(--radius-xl)', padding: 22 }}>
                <h3 style={{ fontFamily: 'var(--font-display)', fontWeight: 900, fontSize: 18, color: 'var(--ink)', margin: '0 0 4px' }}>{e.degree}</h3>
                <div style={{ fontSize: 15, color: 'var(--body)' }}>{e.org} <span style={{ color: 'var(--mute)' }}>· {e.period}</span></div>
              </div>
            ))}
          </div>
        </div>
        <div>
          <Eyebrow>{t('Sprachen', 'Languages')}</Eyebrow>
          <SectionTitle style={{ fontSize: 'clamp(24px, 3vw, 32px)', marginBottom: 28 }}>{t('Womit ich arbeite', 'What I work in')}</SectionTitle>
          <div style={{ background: 'var(--canvas)', borderRadius: 'var(--radius-xl)', padding: 28, display: 'flex', flexDirection: 'column', gap: 22 }}>
            {LANGS.map((l) => (
              <div key={l.name} style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 16 }}>
                <div>
                  <div style={{ fontFamily: 'var(--font-display)', fontWeight: 900, fontSize: 18, color: 'var(--ink)' }}>{l.name}</div>
                  <div style={{ fontSize: 14, color: 'var(--body)' }}>{l.level}</div>
                </div>
                <div style={{ display: 'flex', gap: 6 }}>
                  {[1, 2, 3, 4, 5].map((n) => (
                    <span key={n} style={{ width: 10, height: 10, borderRadius: 9999, background: n <= l.dots ? 'var(--primary)' : 'var(--canvas-soft)' }}></span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

/* ── Zertifikate & Weiterbildungen ── */
const CERT_DOCS = [
  { id: 'leading-safe', title: 'Leading SAFe 6.0', sub: 'Scaled Agile · 2025' },
  { id: 'agile-coach', title: 'Agile Coach', sub: 'Haufe Akademie · 2026' },
  { id: 'agile-coaching-toolbox', title: 'Agile Coaching Toolbox', sub: 'Haufe Akademie · 2026' },
  { id: 'agiles-pm-advanced', title: t('Agiles Projektmanagement Advanced', 'Agile Project Management Advanced'), sub: 'Haufe Akademie · 2026' },
  { id: 'okr-praxis', title: t('OKR in der Praxis', 'OKR in Practice'), sub: 'Haufe Akademie · 2025' },
  { id: 'agile-orga', title: t('Agile Organisationsentwicklung', 'Agile Organizational Development'), sub: 'Haufe Akademie · 2025' },
];

function CertCard({ c }) {
  return (
    <div style={{ margin: 0, background: 'var(--canvas-soft)', borderRadius: 'var(--radius-xl)', padding: 24, display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center' }}>
      <image-slot id={'badge-' + c.id} fit="contain" src={'assets/certs/' + c.id + '-badge.png'} placeholder={t('Batch ablegen', 'Drop badge')}
        style={{ width: 132, height: 132, background: 'transparent', borderRadius: 0, marginBottom: 16 }}></image-slot>
      <div style={{ fontFamily: 'var(--font-display)', fontWeight: 900, fontSize: 16, color: 'var(--ink)', lineHeight: 1.2, marginBottom: 6 }}>{c.title}</div>
      <div style={{ fontSize: 13, color: 'var(--mute)' }}>{c.sub}</div>
    </div>
  );
}

function Zertifikate() {
  return (
    <section style={{ background: 'var(--canvas)' }}>
      <div style={{ maxWidth: 'var(--container-max)', margin: '0 auto', padding: '72px 24px' }}>
        <Eyebrow>{t('Zertifikate & Weiterbildung', 'Certificates & training')}</Eyebrow>
        <SectionTitle style={{ marginBottom: 36 }}>{t('Ich lerne weiter, laufend.', 'I keep learning, continuously.')}</SectionTitle>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(200px, 1fr))', gap: 16 }}>
          {CERT_DOCS.map((c) => <CertCard key={c.id} c={c} />)}
        </div>
      </div>
    </section>
  );
}

function Page() {
  React.useEffect(() => { window.mountIcons(); });
  return (
    <div>
      <NavBar active="ueber-mich.html" />
      <PageHeader />
      <Bio />
      <Werdegang />
      <Expertise />
      <Ausbildung />
      <Zertifikate />
      <Footer />
    </div>
  );
}
ReactDOM.createRoot(document.getElementById('root')).render(<Page />);
