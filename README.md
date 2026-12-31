# Massab Ahmad Khan — Portfolio

A static one-page portfolio for Massab Ahmad Khan, Full-Stack Developer (Laravel & React) at SwishTag.

Built with Vite, React, TypeScript, and Tailwind CSS. The production build is plain static files, so it can be hosted anywhere.

## Local development

```bash
npm install
npm run dev
```

## Production build

```bash
npm run build
npm run preview
```

The static output is written to `dist/`.

## Deploy

### Vercel

1. Import this repository in Vercel.
2. Framework preset: Vite.
3. Build command: `npm run build`.
4. Output directory: `dist`.

### Netlify

1. Import this repository in Netlify.
2. Build command: `npm run build`.
3. Publish directory: `dist`.

`netlify.toml` and `vercel.json` are included with those settings.

### Any static host

Upload the contents of `dist/` to GitHub Pages, Cloudflare Pages, S3, or another static host.

## Content notes

The site uses only approved public details: name, role, Lahore location, SwishTag experience, featured projects, skills, education, the OpenAI Academy certification, email, and LinkedIn. It does not include a contact-form backend.

## Project screenshots

No project screenshots are included yet. Each featured project card shows a neutral placeholder until a file is added at one of these paths:

- `public/projects/print-configurator.webp`
- `public/projects/carparts.webp`
- `public/projects/enterprise-ai.webp`

Recommended size: 1600×1000 WebP (16:10). After adding a file, rebuild the site so the card can pick it up. Edit project copy, contribution lines, and optional Live demo or GitHub URLs in `src/data/projects.ts`. Leave a URL empty to hide that button.
