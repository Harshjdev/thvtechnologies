import Reveal from '../Reveal'
import SectionHead from '../SectionHead'
import { TESTIMONIALS } from '../../data/site'

export default function Testimonials() {
  return (
    <section className="section alt" id="testimonials">
      <div className="container">
        <SectionHead
          eyebrow="Client feedback"
          title="Built for measurable results"
          text="Verified client reviews with full name, business, and city (placeholder entries ready for approved quotes)."
        />
        <div className="cards three">
          {TESTIMONIALS.map((t, i) => (
            <Reveal as="article" className="card" key={i}>
              <p style={{ marginBottom: 16 }}>&ldquo;{t.quote}&rdquo;</p>
              <strong style={{ display: 'block' }}>{t.name}</strong>
              <small style={{ color: 'var(--mute)' }}>
                {t.business} · {t.city}
              </small>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
