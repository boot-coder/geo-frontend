# React + TypeScript GIS starter

A minimal foundation for learning to build a React web GIS, one step at a time.

## Step 1: Run the React + TypeScript foundation

The app is built with Vite. Its starting point is `src/main.tsx`, which mounts
the React app from `src/App.tsx`.

```sh
npm install
npm run dev
```

Open the local URL printed by Vite. The current screen is a sample GIS product
homepage with example product, service, team, subscription, and contact
sections. The slider and navigation work in the frontend, but the contact form
and subscription options are demo-only. No GIS library or interactive map is
installed yet.

## Step 2: Add the map engine

For this project, start with **OpenLayers**. It supports raster and vector
layers, common GIS formats such as GeoJSON, map interactions, and projections.
Install only the core package for the next step:

```sh
npm install ol
```

Then create the map in a React component using a `useEffect` and a referenced
HTML element. OpenLayers manages the map itself; React manages the surrounding
UI.

Useful additions once the basic map works:

- **`@turf/turf`** — client-side geometry operations such as buffers,
  intersections, and measurements.
- **`proj4`** — define and transform additional coordinate reference systems
  when the built-in projections are not enough.

Add these only when the app needs those capabilities. OpenLayers documentation:
https://openlayers.org/doc/

## Authentication API

The registration, login, and current-user API contract is documented in
[docs/auth-api-contract.md](docs/auth-api-contract.md).

The registration screen is available at `/register` and posts to
`POST /auth/register`. The login screen at `/login` sends credentials to
`POST /auth/login`, then loads the current user from `GET /auth/me`. If the API
runs on a different origin, set `VITE_API_BASE_URL` to its base URL (for
example, `http://localhost:8000`). The access token is kept in memory only;
there is no refresh-token support yet, so reloading the page signs the user
out.

## App configuration

Copy `.env.example` to `.env.local` and adjust the URLs and flags for your
environment. `src/config/appConfig.ts` validates and exposes these settings to
the app. Vite variables prefixed with `VITE_` are public in the browser; never
put passwords, signing keys, or other secrets in them.

Existing home, login, and registration pages are enabled by default. Dashboard
and dashboard map/layers/analysis flags are off until those features are ready.
Feature flags only control frontend visibility and routing; the backend must
still enforce authentication and authorization.

## Localization

The app currently starts in English. UI translations live in
`src/i18n/locales/en.ts`, and `src/i18n/index.ts` configures the default,
fallback, and supported locales from `src/config/appConfig.ts`. Add a locale
resource and include its code in `supportedLocales` when translations are ready.

## Available scripts

- `npm run dev` — start the development server.
- `npm run build` — type-check and create a production build.
- `npm run lint` — check the source with Oxlint.
- `npm run preview` — preview the production build locally.
