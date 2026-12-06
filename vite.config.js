import { defineConfig } from 'vite';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
  plugins: [
    tailwindcss(),
  ],
  build: {
    rollupOptions: {
      input: {
        main: 'index.html',
        notFound: '404.html',
        brand: 'brand/index.html',
        posters: 'posters/index.html',
        coc: 'coc/index.html',
        projects: 'projects/index.html',
        dashboard: 'dashboard/index.html',
        docs: 'docs/index.html',
        handbook: 'docs/handbook/index.html',
        faq: 'docs/faq/index.html',
        github: 'docs/github/index.html',
        spaces: 'docs/spaces/index.html',
        boba: 'docs/boba/index.html',
        bobaHtml: 'docs/boba/html/index.html',
        bobaCss: 'docs/boba/css/index.html',
        bobaBuild: 'docs/boba/build/index.html',
        bobaShip: 'docs/boba/ship/index.html',
        schedule: 'docs/schedule/index.html',
        parents: 'docs/parents/index.html',
        parentFaq: 'docs/parent-faq/index.html',
        permissionSlip: 'docs/permission-slip/index.html',
        consentSlip: 'docs/consent-slip/index.html',
        privacy: 'docs/privacy/index.html',
        rewards: 'docs/rewards/index.html',
        feedback: 'docs/feedback/index.html'
      },
    },
  },
});