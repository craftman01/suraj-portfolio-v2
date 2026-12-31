import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';

const isGitHubPages = process.env.DEPLOY_TARGET === 'gh-pages';

export default defineConfig({
  base: isGitHubPages ? '/suraj-portfolio-v2/' : '/',
  plugins: [react(), tailwindcss()],
  server: {
    port: 5173,
    open: false,
  },
});
