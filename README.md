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

The site uses only approved public details: name, role, Lahore location, SwishTag experience, one featured project, skills, education, the OpenAI Academy certification, email, and LinkedIn. It does not include a contact-form backend.
