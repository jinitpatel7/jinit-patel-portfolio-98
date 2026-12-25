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
| Jobs, research, teams, education, skills | `src/data/experience.ts` (status is worked out from the dates) |
| Gallery photos, captions and filters | `src/data/gallery.ts`, with images in `src/assets/gallery`. Project figures join automatically |
| Test Replay steps | `src/data/replay.ts` |
| Email, phone, social links | `src/data/site.ts` |
| Resume | replace `public/Patel_Jinit_Resume.pdf` |
| Colors | the tokens at the top of `src/styles/global.css` |

A new project automatically gets its page, sitemap entry and link preview. Images are resized and converted to WebP at build time, so originals can be added as they are.

## Test Replay

The timeline on the home page and the plasma case study steps through real model, hardware and test images. There is no synced test footage or time-series data in the project, so none is implied. The last step is a diagram drawn at the measured angle, and says so.

## Links

- `/projects/<id>` opens a case study.
- `/experience#honda` opens a role. Ids are in `experience.ts`.
- `/gallery?show=cad` opens a filter, and `/gallery#4450` opens a photo.
