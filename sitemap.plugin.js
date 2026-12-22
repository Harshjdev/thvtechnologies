import { BLOGS } from './src/data/blogs.js'
import { legalPages } from './src/data/legal.js'
import { SERVICE_DETAILS } from './src/data/services.js'

const SITE_URL = 'https://thvtechnologies.com'

// Services, blog posts and legal pages come from src/data.
// Any other new route in App.jsx needs an entry here.
const PAGES = [
  { path: '/', changefreq: 'weekly', priority: '1.0' },
  { path: '/pricing', changefreq: 'monthly', priority: '0.9' },
  { path: '/audit', changefreq: 'monthly', priority: '0.9' },
  { path: '/blogs', changefreq: 'weekly', priority: '0.8' },
  { path: '/case-studies/debtease-relief', changefreq: 'monthly', priority: '0.7' },
  ...Object.keys(SERVICE_DETAILS).map((slug) => ({
    path: `/services/${slug}`,
    changefreq: 'monthly',
    priority: '0.8',
  })),
  ...BLOGS.map(({ slug }) => ({ path: `/blogs/${slug}`, changefreq: 'monthly', priority: '0.7' })),
  ...Object.keys(legalPages).map((slug) => ({
    path: `/${slug}`,
    changefreq: 'yearly',
    priority: '0.3',
  })),
]

function buildSitemap() {
  const urls = PAGES.map(
    ({ path, changefreq, priority }) => `  <url>
    <loc>${SITE_URL}${path}</loc>
    <changefreq>${changefreq}</changefreq>
    <priority>${priority}</priority>
  </url>
`,
  ).join('')
  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls}</urlset>
`
}

// Writes dist/sitemap.xml on build and serves /sitemap.xml in dev.
export default function sitemap() {
  return {
    name: 'sitemap',
    configureServer(server) {
      server.middlewares.use('/sitemap.xml', (_req, res) => {
        res.setHeader('Content-Type', 'application/xml')
        res.end(buildSitemap())
      })
    },
    generateBundle() {
      this.emitFile({ type: 'asset', fileName: 'sitemap.xml', source: buildSitemap() })
    },
  }
}
