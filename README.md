# Jinit Patel Portfolio

Source for [www.jinitpatel.org](https://www.jinitpatel.org). A static [Astro](https://astro.build) site with plain CSS and a few small TypeScript modules. Vercel builds a preview for each pull request and deploys `main` to production.

## Development

```bash
npm install
npm run dev      # local site with live reload
npm run check    # lint, types, tests, build, then checks on the built pages
```

## Editing content

| To change | Edit |
|---|---|
| Projects | `src/data/projects.ts` (order here is the order on the site) |
| Jobs, teams, education, skills | `src/data/experience.ts` |
| Gallery photos and captions | `src/data/gallery.ts`, with images in `src/assets/gallery` |
| Email, phone, social links | `src/data/site.ts` |
| Resume | replace `public/Patel_Jinit_Resume.pdf` |
| Colors | the tokens at the top of `src/styles/global.css` |

A new project automatically gets its page, sitemap entry and link preview. Images are resized and converted to WebP at build time, so originals can be added as they are.

## The flow simulation

`src/scripts/physics.ts` holds the math: potential flow around moving cylinders for the background, and a Joukowski airfoil with the Kutta condition for the wing on the home page. `tests/physics.test.ts` checks it against known results. Particles are colored by local air speed.

Motion follows the visitor's system setting and can be switched in the footer. With motion off, the same flow is drawn as still streamlines.
