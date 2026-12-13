import { Link } from 'react-router-dom'
import Reveal from '../Reveal'
import SectionHead from '../SectionHead'
import { PLANS } from '../../data/site'

export default function Pricing() {
  return (
    <section className="section" id="pricing">
      <div className="container">
        <SectionHead
          eyebrow="Transparent USD pricing"
          title="Built for US service businesses"
          text="Clear, fixed-scope USD packages with zero hidden fees. Start with a free 15-minute website & local SEO audit."
        />
        <div className="cards three">
          {PLANS.map((p) => (
            <Reveal as="article" className={`card plan${p.featured ? ' featured' : ''}`} key={p.name}>
              {p.featured && <span className="badge">Most popular</span>}
              <h3>{p.name}</h3>
              <p className="price" style={{ fontSize: '2rem', fontWeight: 700, margin: '8px 0 4px', fontFamily: '"Space Grotesk", sans-serif' }}>
                {p.price} <small style={{ fontSize: '.85rem', fontWeight: 500, color: 'var(--mute)' }}>/ {p.cadence}</small>
              </p>
              <p className="tagline">{p.tagline}</p>
              <ul className="ticks">
                {p.features.map((f) => (
                  <li key={f}>{f}</li>
                ))}
              </ul>
              <Link to={p.to || '/audit'} className={`btn${p.ghost ? ' btn--ghost' : ''}`}>
                {p.cta}
              </Link>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
