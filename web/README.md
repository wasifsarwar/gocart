# GoCart storefront

Run these commands from `web/` with Node 24.

```sh
npm ci
npm start
```

Open [localhost on port 3000](http://localhost:3000). By default the browser connects to `http://localhost:8080`. Set `REACT_APP_API_URL` in `.env.local` or the build environment to use another API. Use a base URL without a trailing slash. Vite embeds this public value in the JavaScript bundle, so keep credentials out of it and rebuild when the URL changes.

## Verification

- `npm test` runs the storefront tests once with Vitest.
- `npm audit` checks the locked dependencies.
- `npm run build` checks TypeScript and writes the production site to `build/`. Netlify serves this directory and uses the SPA fallback in `public/_redirects`.

## Docker

Run from the repository root. Docker excludes local environment files. Pass the browser-accessible API URL when building the image.

```sh
docker build -f Dockerfile.frontend --build-arg REACT_APP_API_URL=https://api.example.com -t gocart-web .
docker run --rm -p 3000:3000 gocart-web
```
