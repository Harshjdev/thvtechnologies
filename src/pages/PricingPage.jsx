import { Link } from 'react-router-dom'
import Pricing from '../components/sections/Pricing'
import Faq from '../components/sections/Faq'
import usePageTitle from '../hooks/usePageTitle'

export default function PricingPage() {
  usePageTitle('USD Pricing – THV Technologies')
  return (
    <main style={{ paddingTop: 90 }}>
      <Pricing />
      <section className="section alt">
        <div className="container" style={{ maxWidth: 820, textAlign: 'center' }}>
          <span className="eyebrow">US Client Billing</span>
          <h2>Simple milestones, full code ownership</h2>
          <p style={{ color: 'var(--mute)', margin: '12px 0 24px' }}>
            All packages are billed in USD via wire, ACH, or card (50% to kick off, 50% on launch approval). You own
            100% of your domain, hosting, and source code from day one.
          </p>
          <div style={{ display: 'flex', gap: 14, justifyContent: 'center', flexWrap: 'wrap' }}>
            <Link to="/audit" className="btn">Book Free 15-Min Audit</Link>
            <Link to={{ pathname: '/', hash: '#contact' }} className="btn btn--ghost">Request Custom Quote</Link>
          </div>
        </div>
      </section>
      <Faq />
    </main>
  )
}
