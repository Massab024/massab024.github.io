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

## Portraits

Hero and recognition photos are cropped from the SwishTag Annual Dinner, Lahore, January 2026, then graded with standard image operations. Responsive AVIF and WebP files live in `public/portraits/`. The earlier LinkedIn photo remains at `public/photo.jpg` and `public/photo.webp` for the apple touch icon and structured data.

## Project screenshots

No real project screenshots are included yet. Until one is added, each project frame shows a labeled sample image:

- `public/projects/samples/print-configurator.webp`
- `public/projects/samples/carparts.webp`
- `public/projects/samples/enterprise-ai.webp`

A real screenshot at one of these paths replaces the sample automatically:

- `public/projects/print-configurator.webp`
- `public/projects/carparts.webp`
- `public/projects/enterprise-ai.webp`

Recommended size: 1600×1000 WebP (16:10). After adding a file, rebuild the site so the card can pick it up. Edit project copy, contribution lines, and optional Live demo or GitHub URLs in `src/data/projects.ts`. Leave a URL empty to hide that button.

### Sample image credits

These photos are used under the [Pexels license](https://www.pexels.com/license/). They are temporary samples, not project screenshots.

- Print Configurator: [Empty Frames in Art Workshop](https://www.pexels.com/photo/empty-frames-in-art-workshop-10322820/) by Lisett Kruusimäe
- CarParts: [Close-Up of Camshaft in Engine Assembly](https://www.pexels.com/photo/close-up-of-camshaft-in-engine-assembly-29226626/) by Sergei Starostin
- Enterprise AI Platform: [Cables Connected on Server](https://www.pexels.com/photo/cables-connected-on-server-2881229/) by Brett Sayles
