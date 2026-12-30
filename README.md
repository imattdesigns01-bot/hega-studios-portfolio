# Hega Studios Portfolio

The Hega Studios portfolio website, built with Next.js App Router, React, and TypeScript. The site is deployed on Vercel and connected to the GitHub repository.

## Run locally

Requirements: Node.js and pnpm 12 or later.

```bash
pnpm install
pnpm dev
```

Open [http://localhost:3000](http://localhost:3000). Use `pnpm build` to create a production build and `pnpm start` to serve that build locally.

## Project structure

- `app/` — route pages, global styles, metadata, and locally hosted fonts.
- `app/projects/` — individual portfolio case study pages.
- `components/` — shared navigation, footer, landing page, contact form, video, and project navigation components.
- `public/images/` — images, GIFs, logos, and video posters used by the site.
- `public/videos/` — video files that are tracked in Git.
- `lib/` — shared utilities and contact email behavior.
- `image_library/` — original and working media library. It is excluded from Git and must be transferred separately when handing off the editable source assets.

## Pages

- `/` — landing page, selected work, services, reviews, and contact prompt.
- `/projects` — project index.
- `/projects/slide`, `/projects/slide-nation`, `/projects/dgytal`, `/projects/holland-america`, `/projects/henrys-camera`, `/projects/henrys-black-friday`, `/projects/henrys-boxing-week`, `/projects/bees-treats`, and `/projects/asha-yassin` — case studies.
- `/services`, `/about`, and `/contact` — studio information and contact pages.

## Media notes

Images and GIFs used by the website should live under `public/images` so Next.js can serve them from the repository. Fonts are self-hosted under `app/fonts`.

Some large videos use Vercel Blob URLs in production. For local development, selected videos load local files from `public/videos` instead. Those local override filenames are ignored by Git; see `.gitignore` for the current list. Anyone setting up the full local media experience needs the matching original video files from `image_library` and should place the required copies in `public/videos`.

The `image_library` folder contains source media and project folders and is intentionally not part of the repository. Transfer it separately, using an approved shared drive or storage service, if the next builder needs to edit or regenerate images, GIFs, or videos.

## Deployment and access

The Vercel project is `hega-studios-portfolio`. Git changes pushed to the repository's production branch trigger Vercel deployment. The next owner needs access to both the GitHub repository and the Vercel project. They may also need access to the Vercel Blob store for hosted videos.

Never add `.env.local`, Vercel tokens, or account credentials to Git or to a general handover archive. Each collaborator should sign in to Vercel with their own account and pull any required environment settings into their ignored local environment file.

## Editing guidance

Keep shared navigation, footer, contact, and video behavior in `components/` so all pages stay consistent. Add new case studies under `app/projects/` and add their project-card data to the landing page and project index where appropriate. Follow the repository's `AGENTS.md` instructions when using coding agents; it contains development guidance and is separate from this user-facing overview.
