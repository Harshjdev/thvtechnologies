import { Link } from 'react-router-dom'
import Reveal from '../components/Reveal'
import usePageTitle from '../hooks/usePageTitle'
import { BLOGS } from '../data/blogs'

export default function Blog() {
  usePageTitle('Blog – THV Technologies')

  return (
    <main className="blog-page">
      <section className="blog-hero">
        <div className="container">
          <span className="eyebrow">Insights &amp; Guides</span>
          <h1>Practical guides to grow <span className="grad">local leads online</span></h1>
          <p>
            Straightforward playbooks on website pricing, local SEO, Google Business Profile, reviews,
            and conversion design for service businesses and clinics.
          </p>
        </div>
      </section>

      <section className="blog-grid-section">
        <div className="container">
          <div className="blog-grid">
            {BLOGS.map((post) => (
              <Reveal
                as={Link}
                to={`/blogs/${post.slug}`}
                className="blog-card"
                key={post.slug}
              >
                <div className="blog-card__top">
                  <div className="ico blog-card__ico" aria-hidden="true">{post.icon}</div>
                  <span className="blog-card__cat">{post.category}</span>
                </div>
                <h2>{post.title}</h2>
                <p>{post.excerpt}</p>
                <div className="blog-card__foot">
                  <span className="blog-card__meta">{post.readTime}</span>
                  <span className="blog-card__more">
                    Read article <span aria-hidden="true">→</span>
                  </span>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </main>
  )
}
