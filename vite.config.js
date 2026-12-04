import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

// Site runs at the domain root (e.g. https://srinandanasignature.com/).
// The enquiry form posts to /send-mail.php (PHP, runs on Hostinger).
// To test it locally: run `php -S localhost:8000 -t public` in a second terminal,
// then `npm run dev` – Vite forwards the request to PHP.
export default defineConfig({
  base: '/',
  plugins: [react(), tailwindcss()],
  server: { proxy: { '/send-mail.php': 'http://localhost:8000' } },
})
