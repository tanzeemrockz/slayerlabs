# Slayer Labs Landing Page

## Overview

This repository hosts the **Slayer Labs Landing Page** website.  A new beginner-friendly, multi‑page guide **"Boba Drops"** has been added to help newcomers learn HTML, CSS, building, and shipping a static site.

- **Guide pages** are located under `docs/boba/` and include:
  - `index.html` – Introduction to Boba Drops
  - `html/index.html` – Basic HTML concepts
  - `css/index.html` – Styling with CSS
  - `build/index.html` – Building the site
  - `ship/index.html` – Deploying & shipping

All guide pages use the standard site footer, which now links to **[tanzeem.xyz](https://tanzeem.xyz)**.

## Getting Started

```bash
# Install dependencies
npm install

# Run a development server
npm run dev

# Build for production
npm run build
```

The build outputs to the `dist/` directory.

## Contributing

- Ensure any new pages include the shared footer markup (see `docs/spaces/index.html` for the reference).
- When updating links, keep the `https://tanzeem.xyz` URL consistent across all HTML files.
- Follow the existing coding style and use Windows line endings (CRLF).

## License

[MIT License](LICENSE)
