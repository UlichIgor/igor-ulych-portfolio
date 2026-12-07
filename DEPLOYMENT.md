# Deployment — Cloudflare Pages

This repository is prepared for a static Next.js export.

## Cloudflare Pages settings

Connect the GitHub repository `UlichIgor/igor-ulych-portfolio` to Cloudflare Pages and use:

- **Production branch:** `main` (after the deployment changes are approved and merged)
- **Framework preset:** Next.js (Static HTML Export), or configure the fields manually
- **Build command:** `npm run build`
- **Build output directory:** `out`
- **Root directory:** `/`
- **Node.js:** 22

No environment variables are currently required.

## Local verification

Run:

```bash
npm install
npm run build
```

The repository currently does not include a `package-lock.json`, so use `npm install` rather than `npm ci`. Next.js should generate the static website in `out/`. Preview the generated files with a static server before publishing.

## Current scope

At present, the repository contains the homepage route. Other portfolio routes and individual case-study pages should be added before linking to them as separate pages. The current homepage uses in-page anchors for its sections.

## Important

Cloudflare account authorization and creation of the Pages project must be completed in the Cloudflare dashboard. Do not add secrets or API tokens to the repository.
