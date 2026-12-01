# Cookhouse Connect

A mobile-first React, Vite and Tailwind CSS prototype for a fictional cookhouse. Menus, nutritional values, camp names and sample dashboard data are illustrative. The food images are generated. The app runs entirely in the browser.

## Run locally

Use Node.js 20.19+ or 22.12+.

```sh
npm ci
npm run dev
```

Open the local URL printed by Vite (typically http://localhost:5173). If working in Codex Cloud, that loopback URL is available inside the Cloud environment. To view it on your own device, configure an HTTP preview for the port used by Vite and run `npm run dev -- --host 0.0.0.0 --port 5173 --strictPort`.

Use `npm run build` to generate the static production files in `dist/` and `npm run preview` to serve that build locally.

## Try the prototype

1. Pick a camp and browse Breakfast, Lunch or Dinner.
2. Select Vote on a dish. Each browser has one vote per camp and meal period. Select another dish to move the vote or select Voted to remove it.
3. Open Feedback, select a meal and give it a 1–5 star rating. Add a comment if desired and submit.
4. Open Dashboard to see seeded vote and rating totals updated with your browser's activity. Switching camps changes the data shown.
5. Reload to check that votes and feedback persist. Clear this site's browser storage to reset your activity.

Votes and feedback use browser localStorage and are scoped to the current origin. The app has no backend or connections to SAF systems.

## GitHub Pages

In the GitHub repository, set **Settings → Pages → Source** to **GitHub Actions**. The workflow builds and deploys pushes to `main`. It can also be started manually on `main` from the Actions tab. The production build uses relative asset paths so it works both at the domain root and under a GitHub Pages repository path.
