import { useEffect } from 'react'
import { Link, useParams } from 'react-router-dom'
import Reveal from '../components/Reveal'
import RichText from '../components/RichText'
import SectionHead from '../components/SectionHead'
import NotFound from './NotFound'
import usePageTitle from '../hooks/usePageTitle'
import { BLOGS, getBlogBySlug } from '../data/blogs'

function renderBlock(block, idx) {
  if (block.type === 'heading') {
    return <h2 key={idx}>{block.text}</h2>
  }
  if (block.type === 'list') {
    const ListTag = block.ordered ? 'ol' : 'ul'
    return (
      <ListTag key={idx}>
        {block.items.map((item, i) => (
          <RichText as="li" html={item} key={i} />
        ))}
      </ListTag>
    )
  }
  if (block.type === 'table') {
    const [head, ...body] = block.rows
    return (
      <div className="post-table-wrap" key={idx}>
        <table className="post-table">
          <thead>
            <tr>
              {head.map((cell, c) => (
                <th key={c}>{cell}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {body.map((row, r) => (
              <tr key={r}>
                {row.map((cell, c) => (
                  <td key={c}>{cell}</td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    )
  }
  return <RichText html={block.text} key={idx} />
}

export default function BlogPost() {
  const { slug } = useParams()
  const post = getBlogBySlug(slug)

  usePageTitle(
    post ? `${post.metaTitle} – THV Technologies` : 'Article not found – THV Technologies'
  )

  useEffect(() => {
    if (!post?.metaDescription) return
    const meta = document.querySelector('meta[name="description"]')
    if (!meta) return
    const prev = meta.getAttribute('content')
    meta.setAttribute('content', post.metaDescription)
    return () => {
      if (prev) meta.setAttribute('content', prev)
    }
  }, [post])

  if (!post) {
    return <NotFound />
  }

  const currentIndex = BLOGS.findIndex((b) => b.slug === post.slug)
  const related = [
    BLOGS[(currentIndex + 1) % BLOGS.length],
    BLOGS[(currentIndex + 2) % BLOGS.length],
    BLOGS[(currentIndex + 3) % BLOGS.length],
  ].filter((b) => b.slug !== post.slug)

  return (
    <main className="post-page">
      <article className="post-article">
        <div className="post-container">
          <nav className="svc-crumb" aria-label="Breadcrumb">
            <Link to="/">Home</Link>
            <span aria-hidden="true">/</span>
            <Link to="/blogs">Blogs</Link>
            <span aria-hidden="true">/</span>
            <span className="svc-crumb__cur">{post.category}</span>
          </nav>

          <header className="post-header">
            <span className="eyebrow">{post.icon} {post.category}</span>
            <h1>{post.title}</h1>
            <p className="post-excerpt">{post.excerpt}</p>
            <div className="post-meta">
              <span><strong>THV Technologies</strong></span>
              <span aria-hidden="true">·</span>
              <span>{post.date}</span>
              <span aria-hidden="true">·</span>
              <span>{post.readTime}</span>
            </div>
          </header>

          <div className="post-body">
            {post.blocks.map(renderBlock)}
          </div>

          <div className="post-cta">
            <div>
              <h3>Need help turning this guide into results?</h3>
              <p>
                Book a free 15-minute website &amp; local SEO audit, or check our transparent USD pricing.
              </p>
            </div>
            <div className="post-cta__actions">
              <Link className="btn" to="/audit">Get a Free Audit</Link>
              <Link className="btn btn--ghost" to="/pricing">See Pricing</Link>
            </div>
          </div>
        </div>
      </article>

      <section className="section alt post-related">
        <div className="container">
          <SectionHead
            eyebrow="Keep Reading"
            title="More guides for growing businesses"
          />
          <div className="blog-grid">
            {related.map((item) => (
              <Reveal
                as={Link}
                to={`/blogs/${item.slug}`}
                className="blog-card"
                key={item.slug}
              >
                <div className="blog-card__top">
                  <div className="ico blog-card__ico" aria-hidden="true">{item.icon}</div>
                  <span className="blog-card__cat">{item.category}</span>
                </div>
                <h2>{item.title}</h2>
                <p>{item.excerpt}</p>
                <div className="blog-card__foot">
                  <span className="blog-card__meta">{item.readTime}</span>
                  <span className="blog-card__more">
                    Read article <span aria-hidden="true">→</span>
                  </span>
                </div>
              </Reveal>
            ))}
          </div>
          <div className="post-back">
            <Link className="btn btn--ghost" to="/blogs">← Back to All Blogs</Link>
          </div>
        </div>
      </section>
    </main>
  )
}
