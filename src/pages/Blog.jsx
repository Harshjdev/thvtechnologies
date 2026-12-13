import { Link } from 'react-router-dom'
import usePageTitle from '../hooks/usePageTitle'

const POST = {
  title: 'Why US Home-Service & Dental Websites Lose Local Leads (And How to Fix It in 14 Days)',
  date: 'December 2026',
  readTime: '4 min read',
  category: 'Local SEO & Conversion',
  sections: [
    {
      heading: '1. Slow Mobile Load Times Kill High-Intent Calls',
      body: 'Most local service searches—whether for an emergency HVAC repair or a same-week dental appointment—happen on a phone. If your site takes more than 3 seconds to load or hides your phone number below the fold, prospects tap back to Google Maps and call the next listing.',
    },
    {
      heading: '2. Generic Homepages Don’t Rank in Multiple Service Areas',
      body: 'A single "Services" page rarely ranks across neighboring cities. Dedicated service + city landing pages, paired with clean schema markup and an optimized Google Business Profile, give Google clear local signals for the exact jobs you want.',
    },
    {
      heading: '3. Friction in Booking Costs You Ready-to-Buy Customers',
      body: 'Visitors shouldn’t have to hunt for a contact form. Sticky click-to-call buttons, a 60-second quote/booking form, and transparent next steps turn existing traffic into booked calendar slots without raising ad spend.',
    },
    {
      heading: 'What to Check on Your Site Today',
      body: 'Open your website on mobile, check if your primary CTA and phone number are visible immediately, verify your Google Business Profile link, and test your contact form end-to-end. Want a second pair of eyes? Book a free 15-minute audit and we will walk through it with you.',
    },
  ],
}

export default function Blog() {
  usePageTitle('Blog – THV Technologies')
  return (
    <main style={{ paddingTop: 110 }}>
      <article className="section">
        <div className="container" style={{ maxWidth: 820 }}>
          <span className="eyebrow">{POST.category} · {POST.date} · {POST.readTime}</span>
          <h1 style={{ marginBottom: 18 }}>{POST.title}</h1>
          <p style={{ color: 'var(--mute)', fontSize: '1.08rem', marginBottom: 32 }}>
            Practical fixes US dental clinics and home-service businesses can apply right away to capture more calls
            from Google Search and Maps.
          </p>

          <div style={{ display: 'grid', gap: 24 }}>
            {POST.sections.map((s) => (
              <section key={s.heading} className="card">
                <h2 style={{ fontSize: '1.25rem', marginBottom: 8 }}>{s.heading}</h2>
                <p style={{ color: 'var(--mute)', lineHeight: 1.7 }}>{s.body}</p>
              </section>
            ))}
          </div>

          <div style={{ marginTop: 32, display: 'flex', gap: 14, flexWrap: 'wrap' }}>
            <Link className="btn" to="/audit">Get a Free Site Audit</Link>
            <Link className="btn btn--ghost" to="/pricing">See USD Pricing</Link>
          </div>
        </div>
      </article>
    </main>
  )
}
