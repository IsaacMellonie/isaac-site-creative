# Isaac Eveans Mellonie portfolio

A minimal, one-page web development portfolio built with HTML, CSS, JavaScript, and Vite.

## Run locally

```sh
npm install
npm run dev
```

Use `npm run build` for a production build.

## Deploy to GitHub Pages

In the repository's **Settings → Pages**, set **Build and deployment → Source** to **GitHub Actions**. Pushing to `main` then runs `.github/workflows/deploy.yml`, which publishes the Vite `dist` directory. The custom domain is included in `public/CNAME` so it is copied into the build.

## Next content updates

Add real web development projects to the Work section in `index.html`, with links, screenshots, and a short explanation of each project. The About text is also a placeholder.

The contact form uses `mailto:` to open the visitor's email app with a prepared message. It does not send email from the site itself. A form service or backend is needed for direct submission.
