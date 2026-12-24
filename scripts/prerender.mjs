// Renders every route to its own HTML file, so each URL loads with real content
// before JavaScript runs, and unknown URLs get a true 404 page.
import { mkdir, readFile, rm, writeFile } from 'node:fs/promises'
import { dirname } from 'node:path'
import { render, routes, siteUrl } from '../.ssr/entry-server.js'

const template = await readFile('dist/index.html', 'utf8')

for (const route of routes) {
  const { html, head } = render(route)
  const page = template.replace('<!--head-->', () => head).replace('<!--app-->', () => html)
  const file = route === '/' ? 'dist/index.html' : `dist${route}.html`
  await mkdir(dirname(file), { recursive: true })
  await writeFile(file, page)
}

const listed = routes.filter((r) => !['/404', '/bag', '/checkout', '/wishlist'].includes(r))
await writeFile(
  'dist/sitemap.xml',
  `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${listed
    .map((r) => `  <url><loc>${siteUrl}${r}</loc></url>`)
    .join('\n')}\n</urlset>\n`,
)
await writeFile('dist/robots.txt', `User-agent: *\nAllow: /\nSitemap: ${siteUrl}/sitemap.xml\n`)
await rm('.ssr', { recursive: true })
console.log(`Prerendered ${routes.length} pages`)
