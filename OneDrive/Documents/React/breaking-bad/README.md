# Breaking Bad — Character Encyclopedia

An iOS-inspired React app for exploring the cast of **Breaking Bad** and
**Better Call Saul**: portraits, nicknames, descriptions, actors, occupations,
status, and cross-over appearances.

## Run it

```bash
npm install
npm start      # http://localhost:3000
npm run build  # production bundle in build/
```

## What is inside

- `src/data/characters.js` — the bundled encyclopedia (29 characters). Each
  record has a name, nickname, actor, status, occupation, description and a
  portrait bundled under `public/images/characters` (sourced from the Breaking
  Bad Wiki), so images never depend on an external CDN at runtime.
- `src/services/charactersApi.js` — optional live-API adapter. It boots from the
  bundled data instantly and refreshes from `GET {REACT_APP_API_BASE_URL}/characters`
  in the background when a base URL is configured.
- `src/components/characters/CharacterDetail.js` — the iOS-style detail sheet
  (portrait, description, grouped info list).
- `src/utils/waterRipple.js` — delegated pointer handling that drops a water
  ripple exactly where the cursor enters or the finger lands, then expands it to
  the farthest corner of the surface.
- `src/App.css` — the iOS design system: warm sand-and-emerald light palette,
  system font stack, a pinned app bar with the centered green "Breaking Bad"
  brand mark stacked above the search field, segmented control,
  continuous-corner cards, sheet presentation, safe-area padding, and the
  expanding water-ripple effect.

## Live API configuration

Create `.env` in the project root:

```bash
REACT_APP_API_BASE_URL=https://your-character-api.example.com/api
REACT_APP_API_KEY=your-key
```

The endpoint must expose `GET {base}/characters`. Accepted response shapes:

```json
[{ "name": "Walter White", "img": "…", "description": "…" }]
```

```json
{ "characters": [] }
```

```json
{ "data": [] }
```

Records are merged with the bundled encyclopedia by name, so a partial API
response still renders complete cards. If the API is missing or unreachable,
the app silently falls back to the bundled data.

> The previously used `breakingbadapi.com` domain no longer resolves, and the
> `api.apievangelist.com/v1/guide` endpoint returns API-governance research
> (Pro tier only), not character records. That is why character data is bundled.

## Deploy

```bash
npm run deploy
```

`predeploy` builds first and publishes the `build/` folder with `gh-pages`.
