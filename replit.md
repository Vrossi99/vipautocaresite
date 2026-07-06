# V.I.P Auto Care — Premium Marketing Website

A single-page marketing website for V.I.P Auto Care, a premium auto detailing and car wash business in Wilmington, NC. Designed to build immediate trust, rank locally, and convert visitors into phone calls.

## Run & Operate

- `pnpm --filter @workspace/vip-auto-care run dev` — run the website (managed via the `artifacts/vip-auto-care: web` workflow)
- `pnpm run typecheck` — full typecheck across all packages

## Stack

- pnpm workspaces, Node.js 24, TypeScript 5.9
- Frontend: React + Vite (static, no backend)
- Styling: Tailwind CSS v4
- Animation: Framer Motion
- Icons: Lucide React

## Where things live

- Main page: `artifacts/vip-auto-care/src/pages/HomePage.tsx`
- Theme & CSS variables: `artifacts/vip-auto-care/src/index.css`
- Logo: `attached_assets/370072632_...jpg`
- Shop photo: `attached_assets/485011143_...jpg`
- AI-generated images: `attached_assets/generated_images/`

## Architecture decisions

- Static single-page site (no backend needed) — scroll anchors for navigation
- All SEO metadata baked into `index.html` for crawler compatibility (not just client-side `useEffect`)
- `@assets` alias in vite.config points to `attached_assets/` at workspace root
- Brand: black (#0D0D0D) + red (#CC1F1F) from actual logo/signage

## Product

Premium marketing site with: cinematic hero, 4.9-star social proof, service category cards, Google review display, About/Location section with real shop photo, bottom CTA band driving phone calls, SEO-optimised footer. Mobile-first with tap-to-call in sticky header.

## User preferences

- Plan thoroughly before coding — always produce a full implementation plan before writing any code
- This is a web agency workflow: Technical Director + Senior UX Designer + Lead Frontend Developer roles
- Build one phase at a time after plan approval

## Gotchas

- Do not add `maximum-scale=1` to the viewport meta — it blocks pinch-zoom for accessibility
- Image imports use `@assets/` alias, not relative paths
- No router needed — single page with smooth-scroll anchors only

## Pointers

- See the `pnpm-workspace` skill for workspace structure, TypeScript setup, and package details
