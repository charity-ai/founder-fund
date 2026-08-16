# Founder Funding Guide — Cloudflare Pages Edition

This archive is a **standalone Vite + React static website**. It contains all source code and visual assets required to deploy the Founder Funding Guide independently on Cloudflare Pages. No Manus runtime, banner, analytics script, or hosted asset URL is required.

## Deploy with Cloudflare Pages

Create a new GitHub repository, unzip this archive into it, and push the contents to your default branch. In the Cloudflare dashboard, open **Workers & Pages**, create a Pages application, and import that Git repository. Select the **React (Vite)** framework preset, then use the following configuration:

| Setting | Value |
|---|---|
| Production branch | `main` |
| Build command | `npm run build` |
| Build output directory | `dist` |
| Node version | `22` or current Cloudflare-supported LTS |

Cloudflare Pages publishes the site at a `pages.dev` URL, then you can attach a custom domain in the project’s **Custom domains** settings. Cloudflare automatically rebuilds and deploys on future Git pushes. [1] [2]

## Local preview

Install Node.js 22+, then run:

```bash
npm install
npm run dev
```

To test the production bundle locally, run:

```bash
npm run build
npm run preview
```

## Notes

All branded visual assets are stored under `public/assets`. Application data is currently embedded in `src/pages/Home.tsx`, which keeps this version simple and static. The included `_redirects` file provides a static single-page-app fallback for direct links.

## References

[1]: https://developers.cloudflare.com/pages/configuration/build-configuration/ "Cloudflare Pages build configuration"
[2]: https://developers.cloudflare.com/pages/framework-guides/deploy-a-vite3-project/ "Cloudflare Pages Vite deployment guide"
