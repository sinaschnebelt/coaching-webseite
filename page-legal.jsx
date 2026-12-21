/* global React */
// Shared layout for legal pages (Impressum, Datenschutz).
// [[...]] marks data Sina still needs to fill in.
function LegalPage({ title, children }) {
  return (
    <section style={{ background: 'var(--canvas-soft)' }}>
      <div style={{ maxWidth: 820, margin: '0 auto', padding: '64px 24px 80px' }}>
        <div style={{ background: 'var(--canvas)', borderRadius: 'var(--radius-xl)', padding: 'clamp(28px, 5vw, 56px)' }}>
          <h1 style={{ fontFamily: 'var(--font-display)', fontWeight: 900, fontSize: 'clamp(34px, 5vw, 48px)', lineHeight: 1.05, color: 'var(--ink)', margin: '0 0 28px', letterSpacing: '-0.02em' }}>{title}</h1>
          <div className="legal" style={{ fontSize: 16, lineHeight: '26px', color: 'var(--body)' }}>{children}</div>
        </div>
      </div>
    </section>
  );
}
function H({ children }) {
  return <h2 style={{ fontFamily: 'var(--font-sans)', fontWeight: 600, fontSize: 20, color: 'var(--ink)', margin: '28px 0 8px' }}>{children}</h2>;
}
Object.assign(window, { LegalPage, H });
