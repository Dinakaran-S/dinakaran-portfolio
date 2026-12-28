import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// Extra protection for the admin page: it may only run our own code and only talk
// to GitHub. Added to the finished site, because `npm run dev` needs more freedom.
const adminRules = {
  name: 'admin-rules',
  apply: 'build',
  transformIndexHtml(html, { path }) {
    if (path !== '/admin/index.html') return
    const rules = [
      "default-src 'none'",
      "script-src 'self'",
      "style-src 'self' 'unsafe-inline'",
      "font-src 'self'",
      "img-src 'self' blob: data:",
      'connect-src https://api.github.com',
      "base-uri 'none'",
      "form-action 'none'",
    ]
    return [
      {
        tag: 'meta',
        attrs: { 'http-equiv': 'Content-Security-Policy', content: rules.join('; ') },
        injectTo: 'head-prepend',
      },
    ]
  },
}

// https://vite.dev/config/
export default defineConfig({
  devtools: {
    // Remove this `apply` property to enable devtools for build as well
    apply: 'serve',
  },
  plugins: [react(), adminRules],
  build: {
    rolldownOptions: {
      // Every page of the site. A new project story needs a line here.
      input: [
        'index.html',
        'projects/fog-mode/index.html',
        'projects/sentry/index.html',
        'projects/sentinel-ai/index.html',
        'projects/briefready/index.html',
        'projects/pathaka/index.html',
        'projects/neutron-stars/index.html',
        'projects/wwe-universe/index.html',
        'projects/pqc-hospital/index.html',
        'resume/index.html',
        'admin/index.html',
        '404.html',
      ],
    },
  },
})
