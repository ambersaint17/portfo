# Amber Saint, portfolio v3 ("Graph Paper")

Next.js 15 (App Router) + TypeScript, plain CSS tokens, `motion` for the dock. Light "graph paper" canvas by default, midnight theme on toggle.
Free-tier friendly: images are pre-sized in `/public`, the 3D viewer loads only on tap, nothing uses Vercel's image optimiser.

## Edit the content 
- `src/content/data.ts`: communities, services, case studies, reviews, FAQ.
- `src/lib/site.ts`: links, Cal.com URL, Discord ID, the "Ask Claude" prompt.

## Real screenshots in the project cards
Add `public/work/<slug>-shot.webp` (budget-growth, pixel-interactive, tower), about 1600x1000. The card and case-study page use it automatically; until then they show the dithered cover art.

## Where things came from
- Name, selection box, stickers, live pills: the design-canvas and widget ideas from your reference list, rebuilt from scratch.
- Effect strips: seven processed versions of the avatar (`public/fx`), generated once.
- Icons: Rune Icons (pixelated style), a 30-icon subset in `src/lib/icons.ts`.

## Deploy
1. Upload the contents of this folder to the repo root.
2. Vercel > Root Directory: leave empty. `vercel.json` already sets the framework.
3. Env vars: `CONTACT_WEBHOOK_URL` (required for the form), optional `GITHUB_TOKEN`, `CONTACT_PING_USER_ID`.

## Local
`npm install && npm run dev`
