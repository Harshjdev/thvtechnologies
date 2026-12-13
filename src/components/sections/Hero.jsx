import { Link } from 'react-router-dom'
import useTyped from '../../hooks/useTyped'
import { STATS, TYPED_WORDS } from '../../data/site'

function Stat({ value, label }) {
  return (
    <div>
      <b>{value}</b>
      <small>{label}</small>
    </div>
  )
}

export default function Hero() {
  const word = useTyped(TYPED_WORDS)
  return (
    <section className="hero" id="home">
      <div className="blob b1"></div>
      <div className="blob b2"></div>
      <div className="container hero__in">
        <div className="hero__text">
          <span className="pill">🇺🇸 Websites &amp; Local SEO for US Service Businesses</span>
          <h1>
            High-converting websites &amp; local SEO for <span className="grad">{word}</span>
            <br />
            built to book more calls.
          </h1>
          <p>
            THV Technologies helps US home-service companies and dental practices rank higher on Google Maps, turn
            visitors into booked appointments, and launch fast, custom-built websites.
          </p>
          <div className="hero__cta">
            <Link to="/audit" className="btn">Get a Free Site Audit</Link>
            <Link to="/pricing" className="btn btn--ghost">See USD Pricing →</Link>
          </div>
          <div className="trust">
            {STATS.map((s) => (
              <Stat key={s.label} {...s} />
            ))}
          </div>
        </div>
        <div className="hero__visual" aria-hidden="true">
          <div className="window">
            <div className="window__bar"><i></i><i></i><i></i></div>
            <pre>
              <code>
                <span className="c1">const</span> <span className="c2">project</span> = {'{'}
                {'\n  '}<span className="c3">type</span>: <span className="c4">"Web + Mobile"</span>,
                {'\n  '}<span className="c3">design</span>: <span className="c4">"UI/UX first"</span>,
                {'\n  '}<span className="c3">quality</span>: <span className="c4">"Tested"</span>,
                {'\n  '}<span className="c3">launch</span>: <span className="c4">"On time 🚀"</span>
                {'\n};\n\n'}
                <span className="c1">await</span> THV.<span className="c2">build</span>(project);
              </code>
            </pre>
          </div>
          <div className="float f1">📱 Mobile Apps</div>
          <div className="float f2">🎨 UI/UX Design</div>
          <div className="float f3">📈 SEO Growth</div>
        </div>
      </div>
    </section>
  )
}
