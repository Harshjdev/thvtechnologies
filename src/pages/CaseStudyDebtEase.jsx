import { Link } from 'react-router-dom'
import usePageTitle from '../hooks/usePageTitle'

export default function CaseStudyDebtEase() {
  usePageTitle('DebtEase Relief Case Study – THV Technologies')
  return (
    <main style={{ paddingTop: 110 }}>
      <section className="section">
        <div className="container" style={{ maxWidth: 880 }}>
          <span className="eyebrow">Case Study · USA · Finance Lead Generation</span>
          <h1 style={{ marginBottom: 14 }}>DebtEase Relief</h1>
          <p style={{ color: 'var(--mute)', fontSize: '1.08rem', marginBottom: 28 }}>
            A conversion-focused US lead-generation website featuring an interactive savings calculator, multi-step
            qualification form, and click-to-call support.
          </p>

          <div style={{ marginBottom: 28, borderRadius: 16, overflow: 'hidden', border: '1px solid var(--line)' }}>
            <img
              src="/images/portfolio/debteaser.jpg"
              alt="DebtEase Relief website screenshot"
              style={{ width: '100%', display: 'block' }}
            />
          </div>

          <div className="cards three" style={{ marginBottom: 28 }}>
            <div className="card">
              <h3>The Challenge</h3>
              <p style={{ color: 'var(--mute)' }}>
                Visitors needed a fast, trustworthy way to estimate potential savings and connect with a specialist
                without feeling overwhelmed by dense financial copy.
              </p>
            </div>
            <div className="card">
              <h3>What We Built</h3>
              <p style={{ color: 'var(--mute)' }}>
                Interactive savings estimator, mobile-first qualification flow, clear trust sections, and prominent
                click-to-call CTAs built for paid and organic traffic.
              </p>
            </div>
            <div className="card">
              <h3>Status &amp; Metrics</h3>
              <p style={{ color: 'var(--mute)' }}>
                Live at debteaserelif.com. Detailed conversion metrics and client quote can be published here once
                formal client permission is confirmed.
              </p>
            </div>
          </div>

          <div style={{ display: 'flex', gap: 14, flexWrap: 'wrap' }}>
            <a className="btn" href="https://debteaserelif.com/" target="_blank" rel="noopener noreferrer">
              Visit Live Site ↗
            </a>
            <Link className="btn btn--ghost" to="/audit">Book a Free Audit</Link>
            <Link className="btn btn--ghost" to={{ pathname: '/', hash: '#portfolio' }}>← Back to Portfolio</Link>
          </div>
        </div>
      </section>
    </main>
  )
}
