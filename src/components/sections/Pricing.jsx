import { Link } from 'react-router-dom'
import Reveal from '../Reveal'
import SectionHead from '../SectionHead'
import { PLANS } from '../../data/site'
import { useCurrency } from '../../hooks/useCurrency'

function getRegionHeading(countryCode) {
  if (countryCode === 'IN') return 'Built for Indian service businesses'
  if (countryCode === 'AE') return 'Built for UAE service businesses'
  if (countryCode === 'US') return 'Built for US service businesses'
  return 'Built for growing service businesses'
}

export default function Pricing() {
  const { currency, countryCode, formatFromUsd } = useCurrency()

  return (
    <section className="section" id="pricing">
      <div className="container">
        <SectionHead
          eyebrow={`Transparent ${currency} pricing`}
          title={getRegionHeading(countryCode)}
          text={`Clear, fixed-scope ${currency} packages with zero hidden fees. Start with a free 15-minute website & local SEO audit.`}
        />
        <div className="cards three">
          {PLANS.map((p) => {
            const displayPrice = p.priceUsd == null ? p.price : formatFromUsd(p.priceUsd)
            return (
              <Reveal as="article" className={`card plan${p.featured ? ' featured' : ''}`} key={p.name}>
                {p.featured && <span className="badge">Most popular</span>}
                <h3>{p.name}</h3>
                <p className="price" style={{ fontSize: '2rem', fontWeight: 700, margin: '8px 0 4px', fontFamily: '"Space Grotesk", sans-serif' }}>
                  {displayPrice} <small style={{ fontSize: '.85rem', fontWeight: 500, color: 'var(--mute)' }}>/ {p.cadence}</small>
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
            )
          })}
        </div>
      </div>
    </section>
  )
}
