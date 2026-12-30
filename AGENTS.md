# Project guidelines

- Keep professional facts in `src/data/`; do not hard-code resume content inside presentation components.
- Prefer typed React components and strict TypeScript. Avoid `any` and keep components focused.
- Use the design tokens in `src/styles/theme.css` and shared primitives in `src/components/ui/` before adding one-off styles.
- Respect `prefers-reduced-motion`, semantic HTML, keyboard access, and the mobile layout.
- Do not invent achievements, metrics, links, screenshots, or credentials. Use explicit placeholders when source material is missing.
- Run `npm run typecheck`, `npm run lint`, `npm test`, and `npm run build` before handing off a phase.
