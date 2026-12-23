import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// https://vite.dev/config/
export default defineConfig({
  devtools: {
    // Remove this `apply` property to enable devtools for build as well
    apply: 'serve',
  },
  plugins: [react()],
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
        'resume/index.html',
        '404.html',
      ],
    },
  },
})
