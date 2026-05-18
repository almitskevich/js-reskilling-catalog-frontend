# Catalog Frontend

React app for the product catalog.

## Run locally

```bash
cp .env.example .env
npm install
npm run dev
```

The app expects the backend API at `http://localhost:3001/api`. To change it without rebuilding, set `window.__APP_CONFIG__ = { apiBaseUrl: '...' }` before `assets/app.js` in `index.html`.
