import { Link, useParams } from 'react-router-dom'
import Reveal from '../components/Reveal'
import SectionHead from '../components/SectionHead'
import NotFound from './NotFound'
import usePageTitle from '../hooks/usePageTitle'
import { getServiceBySlug, SERVICE_DETAILS } from '../data/services'

export default function ServiceDetail() {
  const { slug } = useParams()
  const service = getServiceBySlug(slug)

  usePageTitle(
    service
      ? `${service.title} – THV Technologies`
      : 'Service not found – THV Technologies'
  )

  if (!service) {
    return <NotFound />
  }

  const related = service.relatedSlugs
    .map((itemSlug) => SERVICE_DETAILS[itemSlug])
    .filter(Boolean)

  return (
    <main className="svc-page">
      <section className="section svc-hero">
        <div className="container">
          <nav className="svc-crumb" aria-label="Breadcrumb">
            <Link to="/">Home</Link>
            <span aria-hidden="true">/</span>
            <Link to={{ pathname: '/', hash: '#services' }}>Services</Link>
            <span aria-hidden="true">/</span>
            <span className="svc-crumb__cur">{service.title}</span>
          </nav>

          <div className="svc-hero__head">
            <div className="ico svc-hero__ico" aria-hidden="true">{service.icon}</div>
            <div>
              <span className="eyebrow">{service.eyebrow}</span>
              <h1>
                {service.title}: <span className="grad">{service.tagline}</span>
              </h1>
              <p className="svc-hero__lead">{service.description}</p>
              <div className="svc-hero__actions">
                <Link className="btn" to="/audit">Book a Free Audit</Link>
                <Link className="btn btn--ghost" to={{ pathname: '/', hash: '#contact' }}>
                  Get a Free Quote
                </Link>
                <Link className="btn btn--ghost" to="/pricing">See Pricing</Link>
              </div>
            </div>
          </div>

          <div className="svc-highlights">
            {service.highlights.map((item) => (
              <div className="svc-highlight" key={item.label}>
                <small>{item.label}</small>
                <strong>{item.value}</strong>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section alt">
        <div className="container">
          <SectionHead
            eyebrow="What's Included"
            title={`Capabilities in ${service.title}`}
            text="Structured around measurable outcomes, clean execution, and long-term maintainability."
          />
          <div className="cards three">
            {service.offerings.map((item) => (
              <Reveal as="article" className="card" key={item.title}>
                <h3>{item.title}</h3>
                <p>{item.text}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container svc-split">
          <Reveal className="svc-panel">
            <span className="eyebrow">Deliverables</span>
            <h2>What you get</h2>
            <p className="svc-panel__sub">
              Clear, documented outputs so you know exactly what is included from kickoff to handover.
            </p>
            <ul className="ticks">
              {service.deliverables.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </Reveal>

          <Reveal className="svc-side">
            <div className="card">
              <span className="eyebrow">Best Fit</span>
              <h3>Ideal for</h3>
              <ul className="ticks svc-ticks--compact">
                {service.idealFor.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>

            <div className="card">
              <span className="eyebrow">Tools &amp; Technologies</span>
              <h3>Stack we work with</h3>
              <div className="tags svc-stack">
                {service.techStack.map((tool) => (
                  <i key={tool}>{tool}</i>
                ))}
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="section alt">
        <div className="container">
          <SectionHead
            eyebrow="How We Work"
            title={`Our ${service.title} process`}
            text="A transparent, milestone-driven workflow with regular demos and zero guesswork."
          />
          <div className="steps">
            {service.process.map((step) => (
              <Reveal as="article" className="step" key={step.no}>
                <b>{step.no}</b>
                <h3>{step.title}</h3>
                <p>{step.text}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container narrow">
          <SectionHead
            eyebrow="FAQ"
            title="Common questions"
            text={`Quick answers about how we scope, deliver, and support ${service.title.toLowerCase()} projects.`}
          />
          {service.faqs.map((faq) => (
            <details key={faq.q}>
              <summary>{faq.q}</summary>
              <p>{faq.a}</p>
            </details>
          ))}
        </div>
      </section>

      <section className="section alt">
        <div className="container">
          <SectionHead
            eyebrow="Explore More"
            title="Related services"
            text="Pair this service with complementary design, engineering, or growth support."
          />
          <div className="cards three">
            {related.map((item) => (
              <Reveal
                as={Link}
                to={`/services/${item.slug}`}
                className="card card--link"
                key={item.slug}
              >
                <div className="ico">{item.icon}</div>
                <h3>{item.title}</h3>
                <p>{item.tagline}</p>
                <span className="card__more">Explore service <span aria-hidden="true">→</span></span>
              </Reveal>
            ))}
          </div>
          <div className="svc-back">
            <Link className="btn btn--ghost" to={{ pathname: '/', hash: '#services' }}>
              ← Back to All Services
            </Link>
          </div>
        </div>
      </section>

      <section className="cta">
        <Reveal className="container">
          <h2>{service.ctaTitle}</h2>
          <p>{service.ctaText}</p>
          <div className="svc-cta__actions">
            <Link to="/audit" className="btn btn--light">Book a Free Audit</Link>
            <Link to={{ pathname: '/', hash: '#contact' }} className="btn svc-cta__ghost">
              Send Project Details
            </Link>
          </div>
        </Reveal>
      </section>
    </main>
  )
}
