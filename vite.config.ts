import { defineConfig, type Plugin } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { resolve } from 'node:path'
import { site } from './src/content/site'

const esc = (s: string) => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;')

/** Fills %TOKENS% in the HTML and writes sitemap.xml and robots.txt from site.ts */
function siteMeta(): Plugin {
  const email = site.contact.email
  const tokens: Record<string, string> = {
    URL: site.url,
    TITLE: esc(site.title),
    DESCRIPTION: esc(site.description),
    YEAR: String(new Date().getFullYear()),
    ORGANIZER: esc(site.organizer || 'the Brain Battle organizing team'),
    CONTACT: email
      ? `<a href="mailto:${esc(email)}">${esc(email)}</a>`
      : '<a href="/#contact">the contact form</a>',
    VERIFY: site.googleVerification
      ? `<meta name="google-site-verification" content="${esc(site.googleVerification)}" />`
      : '',
  }
  return {
    name: 'site-meta',
    transformIndexHtml: (html) => html.replace(/%(\w+)%/g, (m, k) => tokens[k] ?? m),
    generateBundle() {
      const urls = ['/', '/privacy.html', '/terms.html']
      this.emitFile({
        type: 'asset',
        fileName: 'sitemap.xml',
        source: `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.map((u) => `  <url><loc>${site.url}${u}</loc></url>`).join('\n')}\n</urlset>\n`,
      })
      this.emitFile({ type: 'asset', fileName: 'robots.txt', source: `User-agent: *\nAllow: /\nSitemap: ${site.url}/sitemap.xml\n` })
    },
  }
}

export default defineConfig({
  plugins: [react(), tailwindcss(), siteMeta()],
  build: {
    chunkSizeWarningLimit: 1000,
    rollupOptions: {
      input: Object.fromEntries(['index', 'privacy', 'terms', '404'].map((n) => [n, resolve(__dirname, `${n}.html`)])),
    },
  },
})
