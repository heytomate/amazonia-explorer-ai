<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

## Mandatory Design System — DA Design

Before implementing or modifying any UI, read [DESIGN.md](./DESIGN.md) in the repository root. It is the visual source of truth: "Cielo Amazónico" (v2.0, owner-requested on 2026-11-28): photographic hero, blue palette, glass panels over photos only, rounded cards. Use the shared classes and radius tokens in `app/globals.css`, keep text contrast and accessibility, and never add invented content for the sake of the layout. Do not alter the design system without explicit project-owner approval. Complete the DESIGN.md acceptance checklist before finishing any UI task. Preserve the Next.js-specific instructions above.

## Product scope

Read [PRODUCT.md](./PRODUCT.md) before implementing features. Respect the incremental MVP, access rules, source verification and acceptance criteria. Do not claim unimplemented or unverified integrations are functional.
