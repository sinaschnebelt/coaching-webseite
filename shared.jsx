/* global React */
// Shared chrome for all pages: Icon, NavBar (multi-page), Footer.

// ── Language ──────────────────────────────────────────────
let LANG = 'de'; try { if (localStorage.getItem('siteLang') === 'en') LANG = 'en'; } catch (e) {}
function t(de, en) { return LANG === 'en' && en !== undefined ? en : de; }
function setLang(l) {
  try { localStorage.setItem('siteLang', l); } catch (e) {}
  window.location.reload();
}

function Icon({ name, size = 20, color = 'currentColor', style = {} }) {
  return <i data-lucide={name} style={{ width: size, height: size, color, display: 'inline-flex', ...style }}></i>;
}

const NAV = [
  [t('Über mich', 'About'), 'ueber-mich.html'],
  [t('Angebot', 'Services'), 'angebot.html'],
];

function LangToggle() {
  const opt = (code, label) => (
    <button onClick={() => { if (LANG !== code) setLang(code); }} style={{
      border: 'none', cursor: 'pointer', fontFamily: 'var(--font-sans)', fontWeight: 700, fontSize: 13,
      padding: '5px 10px', borderRadius: 9999,
      background: LANG === code ? 'var(--ink)' : 'transparent',
      color: LANG === code ? '#fff' : 'var(--body)',
    }}>{label}</button>
  );
  return (
    <div style={{ display: 'inline-flex', alignItems: 'center', gap: 2, background: 'var(--canvas-soft)', borderRadius: 9999, padding: 3 }}>
      {opt('de', 'DE')}{opt('en', 'EN')}
    </div>
  );
}

function NavBar({ active }) {
  return (
    <header style={{
      position: 'sticky', top: 0, zIndex: 50, background: 'var(--canvas)',
      borderBottom: '1px solid var(--canvas-soft)',
    }}>
      <div style={{
        maxWidth: 'var(--container-max)', margin: '0 auto', padding: '12px 24px',
        display: 'flex', alignItems: 'center', justifyContent: 'space-between',
      }}>
        <a href="index.html" style={{ display: 'flex', alignItems: 'center', gap: 10, textDecoration: 'none' }}>
          <span style={{
            width: 36, height: 36, borderRadius: 9999, background: 'var(--primary)',
            color: 'var(--on-primary)', display: 'flex', alignItems: 'center', justifyContent: 'center',
            fontFamily: 'var(--font-display)', fontWeight: 900, fontSize: 19,
          }}>S</span>
          <span style={{ fontFamily: 'var(--font-display)', fontWeight: 900, fontSize: 19, color: 'var(--ink)', letterSpacing: '-0.01em' }}>
            Sina Schnebelt<span style={{ color: 'var(--primary)' }}>.</span>
          </span>
        </a>
        <nav style={{ display: 'flex', alignItems: 'center', gap: 28 }}>
          <div style={{ display: 'flex', gap: 24 }}>
            {NAV.map(([label, href]) => {
              const on = active === href;
              return (
                <a key={href} href={href} style={{
                  fontSize: 14, fontWeight: 600, textDecoration: 'none',
                  color: on ? 'var(--ink)' : 'var(--body)',
                  borderBottom: on ? '2px solid var(--primary)' : '2px solid transparent',
                  paddingBottom: 2,
                }}>{label}</a>
              );
            })}
          </div>
          <LangToggle />
          <a href="kontakt.html" style={{
            background: 'var(--primary)', color: 'var(--on-primary)', textDecoration: 'none',
            borderRadius: 'var(--radius-xl)', padding: '10px 20px', fontFamily: 'var(--font-sans)',
            fontWeight: 600, fontSize: 15,
          }}>{t('Termin buchen', 'Book a call')}</a>
        </nav>
      </div>
    </header>
  );
}

function SocialIcon({ name, size = 18 }) {
  if (name === 'mail') {
    return (
      <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <rect x="2" y="4" width="20" height="16" rx="2"></rect>
        <path d="m22 7-10 6L2 7"></path>
      </svg>
    );
  }
  const d = name === 'linkedin'
    ? 'M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z'
    : 'M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23A11.509 11.509 0 0112 5.803c1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.91 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222 0 1.606-.014 2.898-.014 3.293 0 .322.216.694.825.576C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12'; // simple-icons
  return <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d={d}></path></svg>;
}

function SocialLinks({ chipBg = 'rgba(255,255,255,0.08)', color = 'rgba(255,255,255,0.85)' }) {
  const chip = { width: 36, height: 36, borderRadius: 9999, background: chipBg, color, display: 'inline-flex', alignItems: 'center', justifyContent: 'center', textDecoration: 'none' };
  return (
    <div style={{ display: 'flex', gap: 10 }}>
      <a href="https://linkedin.com/in/sina-schn" target="_blank" rel="noopener" title="LinkedIn" style={chip}><SocialIcon name="linkedin" size={17} /></a>
      <a href="https://github.com/" target="_blank" rel="noopener" title="GitHub" style={chip}><SocialIcon name="github" size={17} /></a>
    </div>
  );
}

function Footer() {
  return (
    <footer style={{ background: 'var(--ink)', color: 'var(--canvas-soft)' }}>
      <div style={{ maxWidth: 'var(--container-max)', margin: '0 auto', padding: '48px 24px', display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: 24, alignItems: 'center' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
          <span style={{ width: 32, height: 32, borderRadius: 9999, background: 'var(--primary)', color: 'var(--on-primary)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: 'var(--font-display)', fontWeight: 900, fontSize: 17 }}>S</span>
          <span style={{ fontFamily: 'var(--font-display)', fontWeight: 900, fontSize: 17, color: '#fff' }}>Sina Schnebelt<span style={{ color: 'var(--primary)' }}>.</span></span>
        </div>
        <div style={{ display: 'flex', gap: 24, fontSize: 14, fontWeight: 600 }}>
          <a href="ueber-mich.html" style={{ color: 'rgba(255,255,255,0.7)', textDecoration: 'none' }}>{t('Über mich', 'About')}</a>
          <a href="angebot.html" style={{ color: 'rgba(255,255,255,0.7)', textDecoration: 'none' }}>{t('Angebot', 'Services')}</a>
          <a href="kontakt.html" style={{ color: 'rgba(255,255,255,0.7)', textDecoration: 'none' }}>{t('Kontakt', 'Contact')}</a>
        </div>
        <SocialLinks />
        <div style={{ fontSize: 13, color: 'rgba(255,255,255,0.5)', display: 'flex', gap: 16, flexWrap: 'wrap' }}>
          <span>© 2026 Sina Schnebelt · Agile Coaching</span>
          <a href="impressum.html" style={{ color: 'rgba(255,255,255,0.7)', textDecoration: 'none' }}>{t('Impressum', 'Legal notice')}</a>
          <a href="datenschutz.html" style={{ color: 'rgba(255,255,255,0.7)', textDecoration: 'none' }}>{t('Datenschutz', 'Privacy')}</a>
        </div>
      </div>
    </footer>
  );
}

function mountIcons() {
  if (typeof document !== 'undefined') document.documentElement.lang = LANG;
  if (window.lucide) window.lucide.createIcons();
}

Object.assign(window, { Icon, SocialIcon, SocialLinks, NavBar, Footer, mountIcons, t, setLang, LANG, LangToggle });
