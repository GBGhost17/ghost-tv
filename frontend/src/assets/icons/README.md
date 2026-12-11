# Ghost-TV UI Icons & Shared Resources

This directory holds the self-contained icon library used by the whole app.

## How it works

Icons are bundled into the application at build time through Vite `?raw`
imports in `src/styles/resources.ts`. The `Icon` component inlines the SVG
markup, so:

- no request is made to any external icon service (the UI keeps working
  offline or when a CDN is blocked);
- every icon uses `stroke="currentColor"` / `fill="currentColor"`, so the
  `color` prop controls its tint correctly (an `<img>` would render black);
- an unknown icon name renders the bundled `fallback.svg` glyph instead of a
  broken image.

`PosterImage` (`src/components/PosterImage.tsx`) uses the local poster
placeholder defined in `resources.ts` whenever a remote movie thumbnail fails.

## Dedicated icon sets

Distinct items use distinct icons instead of sharing a generic glyph:

- `genre-*.svg` — one icon per genre (sword for action, compass for adventure,
  mask for drama, ghost for horror, rocket for sci-fi, etc.). The slug-to-icon
  mapping lives in `genreIconNames` in `resources.ts`.
- `flag-*.svg` — one flag per country, registered in `countryIconNames`.
- `watching.svg` — the "Phim đang xem" shelf, separate from the generic `play`
  action icon used on movie cards.
- `sun.svg` / `moon.svg` — the theme switch, showing the mode the next click
  will activate.

## Adding an icon

1. Add a monochrome SVG using `currentColor` to this directory.
2. Import it with `?raw` in `src/styles/resources.ts`.
3. Register its app-facing name in `localIcons` there, and add a matching key
   to the `icons` registry in `src/components/Icon.tsx`.

## Icon registry

Each file maps to a semantic name used in the UI (for example `home.svg` is
registered as `icons.home`, `heart-outline.svg` as `icons.heartOutline`).
`fallback.svg` is reserved for unregistered names and should not be referenced
directly.
