# slayerlabs

Landing page and documentation hub for **slayerlabs** — an indie Hack Club.

## Tech Stack

- **Vite** (multi-page build via `rollupOptions.input` in [`vite.config.js`](vite.config.js))
- **Tailwind CSS v4** (`@tailwindcss/vite`)
- Static HTML, CSS (`app.css`), and vanilla JS (`main.js`)

## Local Development

```bash
# Install dependencies
npm install

# Start the dev server
npm run dev

# Build for production (outputs to dist/)
npm run build

# Preview the production build locally
npm run preview
```

## Site Pages & Routes

All multi-page entry points are configured in [`vite.config.js`](vite.config.js):

| Route | File | Description |
| :--- | :--- | :--- |
| `/` | `index.html` | Main landing page |
| `/brand/` | `brand/index.html` | Brand guidelines & assets |
| `/posters/` | `posters/index.html` | Club posters |
| `/coc/` | `coc/index.html` | Code of Conduct |
| `/docs/` | `docs/index.html` | Documentation hub |
| `/docs/handbook/` | `docs/handbook/index.html` | Member handbook |
| `/docs/schedule/` | `docs/schedule/index.html` | Workshop schedule |
| `/docs/faq/` | `docs/faq/index.html` | Member FAQ |
| `/docs/github/` | `docs/github/index.html` | GitHub setup guide |
| `/docs/spaces/` | `docs/spaces/index.html` | Hack Club Spaces guide |
| `/docs/boba/` | `docs/boba/index.html` | Boba Drops beginner curriculum hub |
| `/docs/boba/html/` | `docs/boba/html/index.html` | Lesson 1: HTML from Zero |
| `/docs/boba/css/` | `docs/boba/css/index.html` | Lesson 2: CSS from Zero |
| `/docs/boba/build/` | `docs/boba/build/index.html` | Lesson 3: Build It Together |
| `/docs/boba/ship/` | `docs/boba/ship/index.html` | Lesson 4: Ship & Submit |
| `/docs/parents/` | `docs/parents/index.html` | Info for parents |
| `/docs/parent-faq/` | `docs/parent-faq/index.html` | Parent FAQ |
| `/docs/permission-slip/` | `docs/permission-slip/index.html` | Printable permission slip |
| `/docs/feedback/` | `docs/feedback/index.html` | Feedback page |
| `/404.html` | `404.html` | Custom 404 page |

## Adding a New Page

1. Create a new `index.html` inside the route directory (e.g. `docs/my-page/index.html`).
2. Register it under `build.rollupOptions.input` in [`vite.config.js`](vite.config.js) so Vite includes it in `dist/`.
3. Run `npm run build` to verify the page compiles cleanly.

## Links

- **GitHub:** [tanzeemrockz/slayerlabs](https://github.com/tanzeemrockz/slayerlabs)
- **Instagram:** [@slayerlabs](https://instagram.com/slayerlabs)
- **Creator:** [tanzeem.xyz](https://tanzeem.xyz)
