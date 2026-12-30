# Tamminaina Vamsi Prasanna · Portfolio

A static React and TypeScript portfolio with six case studies, a searchable technology explorer, Atlas and Talent Market Scout walkthroughs, and an Othor AI contribution. Recruiter and Developer views persist locally. Ctrl+K or Cmd+K opens the command palette. In Developer view, the terminal’s `help` command lists its local actions.

## Run locally

Use Node.js 24 and npm. Run these commands from the directory containing `package.json`.

```sh
npm ci
npm run dev
```

Open the URL printed by Vite, normally `http://localhost:5173/`. On Windows, use `npm.cmd` if PowerShell blocks `npm.ps1`. If OneDrive leaves dependencies offline or Vite reports file-read errors, use a copy of the project in a regular local folder and run `npm ci` there.

## Quality checks and production preview

```sh
npm run lint
npm run typecheck
npm test
npm run build
npx playwright install chromium
npm run test:e2e
```

`npm run preview` serves the built `dist/` directory for manual checks. Stop any preview server before running Playwright to free its configured port. To use an installed Chromium-based browser, set `PLAYWRIGHT_CHROMIUM_EXECUTABLE` to its executable path.

## Project structure and content

| Location | Contents |
| --- | --- |
| `src/data/` | Profile, résumé URL, projects, technologies, workflows, and contribution details |
| `src/sections/` and `src/pages/` | Homepage sections and case-study layouts |
| `src/components/` | Shared UI, 3D hero, architecture diagrams, palette, and terminal |
| `src/styles/` | Design tokens, typography, and responsive styles |
| `build/portfolioDocuments.ts` | Static page descriptions, social metadata, sitemap, robots rules, and the 404 document |
| `public/` | Public résumé, photographs, and favicon |
| `tests/browser/` | Browser checks for navigation, layouts, tools, and production HTML |

- **Project screenshots.** Put an approved image under `public/images/`, then set the project’s `screenshot` in `src/data/projectCatalog.ts`, for example `{ src: '/images/atlas-board.webp', alt: 'Atlas project board showing task status columns' }`.
- **Profile photo.** Put the replacement under `public/images/` and update `photoUrl` in `src/data/profile.ts`. Update the optional `photoWebp` paths and widths for optimized copies, or remove that field to use the single image.
- **Résumé and links.** Keep the public-safe PDF at `public/resume.pdf`. Set LinkedIn in `src/data/profile.ts` and verified demo URLs in `src/data/projectCatalog.ts`. The [content checklist](CONTENT_CHECKLIST.md) tracks the remaining assets and links.

## Publish to GitHub

Run `git status --short` from this repository, review the changes, then commit the portfolio files. The public résumé belongs in this repository. Keep the personal source résumé outside it. Check the existing `origin` with `git remote -v`. If the repository has no remote, create an empty GitHub repository and connect its HTTPS URL.

```sh
git remote add origin https://github.com/YOUR-USERNAME/YOUR-REPOSITORY.git
git push -u origin HEAD
```

Run the first command only when adding a new remote. [GitHub’s guide to importing local code](https://docs.github.com/en/migrations/importing-source-code/using-the-command-line-to-import-source-code/adding-locally-hosted-code-to-github)

## Prepare Vercel

1. Import the GitHub repository into Vercel and choose the **Vite** preset. Set **Root Directory** to the directory containing this `package.json`. If GitHub starts at this directory, use the default root.
2. Use **Install Command** `npm ci`, **Build Command** `npm run build`, and **Output Directory** `dist`. The included `vercel.json` enables clean URLs for the generated case-study pages.
3. For production, set `SITE_URL` to the public HTTPS origin, for example `https://portfolio.example`. When Vercel’s system variables are exposed, a production build can also use `VERCEL_PROJECT_PRODUCTION_URL`. Preview builds and builds without a production origin emit `noindex`; the production build generates canonical links, social image URLs, and a sitemap referenced by `robots.txt`.
4. After publishing, open `/projects/atlas` directly, refresh it, download the résumé, and check `/robots.txt`, `/sitemap.xml`, and the page for an unknown URL.

[Vite on Vercel](https://vercel.com/docs/frameworks/frontend/vite) · [Vercel system environment variables](https://vercel.com/docs/environment-variables/system-environment-variables)

## Known limitations

The architecture walkthroughs use illustrative local data. The optional desktop 3D hero is loaded separately and still triggers Vite’s chunk-size advisory. Project screenshots, LinkedIn, availability text, and some demo URLs are pending. Preview checks cannot establish the deployed host’s routing or indexing behavior until it is published.
