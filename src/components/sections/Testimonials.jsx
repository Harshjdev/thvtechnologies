import Reveal from '../Reveal'
import SectionHead from '../SectionHead'
import { TESTIMONIALS } from '../../data/site'

export default function Testimonials() {
  return (
    <section className="section alt" id="testimonials">
      <div className="container">
        <SectionHead
          eyebrow="Client Focus"
          title="Built for measurable results"
          text="We only publish named reviews with direct client approval. Here is what our work focuses on across the businesses we partner with."
        />
        <div className="cards three">
          {TESTIMONIALS.map((t) => (
            <Reveal as="article" className="card" key={t.title}>
              <span className="eyebrow" style={{ marginBottom: 8 }}>{t.category}</span>
              <h3 style={{ marginTop: 0 }}>{t.title}</h3>
              <p style={{ marginBottom: 16 }}>{t.text}</p>
              <small style={{ color: 'var(--tx)', fontWeight: 500 }}>{t.meta}</small>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
