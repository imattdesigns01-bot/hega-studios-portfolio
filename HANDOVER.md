# Hega Studios website handover

## Project and deployment

- This is a Next.js 16.4.6 project. The package manager is pnpm 12.3.4.
- The Git remote is the GitHub repository configured as `origin`.
- The Vercel project is `hega-studios-portfolio`. It deploys from the connected GitHub repository when changes reach its production branch.
- The site uses Vercel Blob for public video delivery. Blob URLs are referenced in the app code. Give the next owner access to the Vercel project and Blob store through Vercel team membership.

## Local setup

1. Install Node.js and pnpm.
2. Clone the GitHub repository.
3. Run `pnpm install`.
4. Run `pnpm dev` to start the local site.
5. Run `pnpm build` to create a production build.

Some local development videos are deliberately ignored by Git. The site uses them in development while production uses its configured Blob URL. After cloning, the next owner will need local copies of these files in `public/videos`:

- `hero-reel-local.mp4`
- `landing-services-reel-local.mp4`
- `content-production-local.mp4`
- `bees-treats-local.mp4`
- `slide-nation-flag-local.mp4`

These copies can be made from the matching source media in `image_library`. The originals should be transferred securely with the asset library.

## Images and video sources

- Images and GIFs used by the site are generally stored in `public/images` and are tracked in Git.
- Several project videos are tracked in `public/videos`. The newer local-only videos listed above are ignored by Git.
- `image_library` is excluded from Git. It contains source images, original video files and organized project folders. Transfer it separately if the next owner will edit or regenerate media.
- Large videos intended for public playback are hosted in Vercel Blob. Manage those files from the Vercel account that owns the Blob store.

## Access and secrets

- Add the next owner to the appropriate GitHub repository or organization and Vercel team.
- Do not put `.env.local`, Vercel tokens or other credentials in Git or a general handover archive.
- The next owner can use Vercel CLI authentication and pull the environment settings into their own ignored `.env.local` file if the project needs them.

## Before transferring ownership

Review the working tree and decide which local changes should be committed. At the time this note was prepared, there are uncommitted Black Friday and Boxing Week page updates, local video routing changes, and other pending files. The current workspace also has an unused untracked `components/glass-cursor.tsx` file and an untracked `public/videos/slide-nation-flag.mp4` alongside the local-only flag copy. Check whether those should be kept or removed before committing.
