# Repo rules

- bun is the package manager (`bun install`, `bun run dev`, `bun run build`).
- Astro static output, hosted on GitHub Pages at agency-of-one.dev.
- All copy lives in `src/data/site.ts`.
- Design contract: `.impeccable/surfaces/`. Product truth: `PRODUCT.md`.
- Colours only via the tokens in `src/styles/global.css`. Light and dark must both work.
- The stack's plates are drawn one per file in `src/components/plates/` and mounted by `src/components/Stack.astro`; the scroll-driven camera is `src/scripts/flight.ts` (tests beside it, `bun test`). `?at=3` pins a stop.
- Without the script or with reduced motion the page must stay a readable stacked document.
- After the flight: `src/components/Sizes.astro` (one product at three sizes; the drawing is `Traffic.astro` with `Monitor.astro`, pictures in `PartIcon.astro`, places and routes in `src/scripts/system.ts`, the moving requests in `src/scripts/traffic.ts`), `Cases.astro` with its drawings in `CaseArt.astro`, and the case pages in `src/pages/work/`. Their switches are radio buttons read in CSS with `:has()`, and the explanations in the drawing are native popovers, so none of it needs a script; the moving requests are extra. `AgentRun.astro` (one AI task from start to end) is finished but hidden: no page uses it.
- Adding or removing a layer: edit `layers` in `src/data/site.ts`, add its plate in `src/components/plates/` and `Stack.astro`, and set `LAYERS` in `src/scripts/flight.ts` (a test checks they match).
- Plate animations animate `--o` and `--tf`, never `opacity` or `transform` directly (that blurs them in the 3D scene). Status colours (`.ok .warn .err .ai .info`) carry meaning only; see `src/styles/plates.css`.
