# Implementation plan

## Phase 1 — Project setup and design system

- [x] Preserve existing Vite workspace and add strict TypeScript configuration.
- [x] Add foundation dependencies for UI, motion, 3D, architecture diagrams, testing, and Tailwind.
- [x] Establish reusable UI primitives: `Button`, `Badge`, `SectionHeading`, `Surface`, and `cn` utility.
- [x] Create centralized profile and technology data based on `resume.pdf` and `REQUIREMENTS.md`.
- [x] Establish dark futuristic design tokens, typography, responsive layout utilities, reduced-motion behavior, and grid background.
- [x] Add a responsive Phase 1 visual shell so the design system can be inspected before later sections are implemented.
- [x] Add project-specific coding guidance and QA/configuration files.

## Phase 2 — Navigation, hero, about, and experience
- [x] Add responsive navigation, keyboard skip link, and persistent theme control.
- [x] Publish the r?sum?-backed hero, About section, and expandable Ai2Career experience.
- [x] Add the lazily loaded desktop 3D network and the static fallback.
- [x] Enable the public r?sum? download with the phone number redacted from the public copy.
- [x] Verify lint, strict type checking, unit tests, production build, and Chrome smoke tests at the six requested widths, including desktop WebGL and reduced motion.

The production build flagged the lazy 3D chunk for review in Phase 6.

## Phase 3 — Technology ecosystem and project case studies
- [x] Add a searchable technology network with keyboard selection, a mobile category control, and resume-backed project associations.
- [x] Add featured project cards and lazy-loaded Atlas and Talent Market Scout case studies with illustrative architecture summaries.
- [x] Verify the two GitHub repository links and configure Vercel rewrites for direct case-study URLs.
- [x] Pass lint, strict type checking, two unit tests, the production build, and three Chrome smoke tests.

- [x] Expand Selected Work with four documented public GitHub projects and link them from the technology explorer.

Project screenshots and remaining live demo URLs are pending. Interactive architecture diagrams and workflow simulations are scheduled for Phase 4.

## Phase 4 — Architecture visualizations and open-source section
- [x] Add interactive React Flow diagrams for Atlas and Talent Market Scout, with keyboard and mobile component controls.
- [x] Add timed playback and manual stepping for Atlas task creation and Scout?s ambiguous and specific query paths using local examples.
- [x] Add the architecture entry points and Othor AI contribution section with verified PR details and reported test count.
- [x] Pass lint, strict type checking, unit tests, the production build, and browser checks for node selection, playback, diagram fallback, and open-source navigation.

## Phase 5 — Developer terminal, command palette, and viewing modes
- [x] Add the local developer terminal with an allowlisted command registry, history, Tab completion, and suggested commands.
- [x] Add the command palette with Ctrl/Cmd+K, keyboard navigation, focus restoration, and links to sections, technologies, and case studies.
- [x] Persist Recruiter and Developer modes and add education, key skills, and contact sections.
- [x] Enhance the portrait with layered depth, pointer-responsive lighting, and a reduced-motion fallback.
- [x] Pass lint, strict type checking, unit tests, the production build, and Chrome checks for navigation, tools, and portrait motion.

## Phase 6 — Responsive design, animations, accessibility, and performance
- [x] Add reading progress, route and scroll reveals, navigation indicators, and reduced-motion fallbacks.
- [x] Improve sticky-header focus offsets, mobile input sizing, light-theme contrast, and command-palette labeling.
- [x] Gate WebGL by visibility, device capabilities, and data or motion preferences. Render the scene on demand and lazy-load desktop architecture diagrams.
- [x] Add responsive WebP portraits, local Latin font subsets, homepage social metadata, and case-study descriptions.
- [x] Run lint, strict type checking, four unit tests, the production build, browser smoke checks, and axe checks across the tested themes and interactive views.

The lazy hero 3D bundle is approximately 712 kB minified, down from 958 kB. Vite still flags its size. The bundle is gated and separate from the main entry.

## Phase 7 — Testing, documentation, and deployment preparation
- [x] Add the footer, static HTML for the homepage and six case studies, page metadata, and Person structured data.
- [x] Generate production canonical links, a sitemap, robots directives, and a custom 404 page. Keep preview builds out of indexing.
- [x] Document the project structure, local commands, content updates, GitHub publishing, and Vercel configuration.
- [x] Pass lint, type checking, 7 unit tests, the production build, and 15 Chrome checks, including direct project URLs and automated accessibility. Verify the public links and confirm npm audit reports zero vulnerabilities.

Deployment is pending user approval. The local build emits the generated pages in `dist/`.

## Phase 1 validation note

- `npm install` completed successfully and installed the declared dependency foundation.
- `git diff --check` completed without whitespace errors.
- `npm run typecheck`, `npm run lint`, `npm test`, and `npm run build` were invoked through `npm.cmd`; each process started but hung in the current OneDrive-backed environment before returning a result, so no pass is claimed for those checks.
