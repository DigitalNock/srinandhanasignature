import fs from 'node:fs'
import path from 'node:path'
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

// Vercel cannot run PHP and would serve these files as plain downloads
// (including the SMTP password in mail-config.php), so remove them from Vercel builds.
// On Vercel, mail goes through api/send-mail.js instead.
const PHP_ONLY = ['mail-config.php', 'send-mail.php', '.htaccess']
const stripPhpOnVercel = () => ({
  name: 'strip-php-on-vercel',
  apply: 'build',
  closeBundle() {
    if (!process.env.VERCEL) return
    for (const f of PHP_ONLY) fs.rmSync(path.resolve('dist', f), { force: true })
    fs.rmSync(path.resolve('dist', 'leads'), { recursive: true, force: true })
  },
})

// The enquiry form posts to /api/send-mail (Vercel) and falls back to /send-mail.php (Hostinger).
// Local PHP testing: run `php -S 127.0.0.1:8000 -t public` in a second terminal, then `npm run dev`.
export default defineConfig({
  base: '/',
  plugins: [react(), tailwindcss(), stripPhpOnVercel()],
  server: { proxy: { '/send-mail.php': 'http://127.0.0.1:8000' } },
  // two pages: the landing page and the separate thank-you page (/thank-you/)
  build: {
    rollupOptions: {
      input: {
        main: path.resolve('index.html'),
        thankyou: path.resolve('thank-you/index.html'),
      },
    },
  },
})
