# Breaking Bad — Character Encyclopedia & Episode Guide

An iOS-inspired React app for exploring **Breaking Bad**: browse the cast of
**Breaking Bad** and **Better Call Saul** (portraits, nicknames, descriptions,
actors, occupations, status, cross-overs), then switch to the episode guide and
watch an official teaser or key scene from any of the 62 episodes.

## Sections

- **Characters** — the searchable, filterable encyclopedia.
- **Episodes** — season tabs (All, S1–S5), episode stills, air dates, runtimes,
  summaries, and an in-app player. Every episode links to an official upload
  from the *Breaking Bad & Beyond* YouTube channel; episodes without a teaser
  use an official scene from the same episode and are labelled accordingly.

The logo, section switch, and search field stay pinned at the top of the
viewport. The logo sits above the search on every screen size.

Clicking the logo returns to the top of the section that is open — Characters
or Episodes — clearing its search, season, and status filters and closing any
open sheet. On touch devices, swiping left or right on the content moves
between Characters and Episodes, with a direction-aware transition; vertical
scrolling and the search field are unaffected.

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
- `src/data/episodes.js` — all 62 episodes with season, number, air date,
  runtime, summary, and a locally bundled still under `public/images/episodes`
  (titles, dates, and stills from TVMaze). Each record carries an official
  YouTube video ID, validated through YouTube's oEmbed endpoint, plus helpers
  for the embed and search URLs.
- `src/components/episodes/` — the season tabs, episode list, and the sheet
  player with a 16:9 `youtube-nocookie.com` embed and a direct YouTube link.
- `src/services/charactersApi.js` — optional live-API adapter. It boots from the
  bundled data instantly and refreshes from `GET {REACT_APP_API_BASE_URL}/characters`
  in the background when a base URL is configured.
- `src/components/characters/CharacterDetail.js` — the iOS-style detail sheet
  (portrait, description, grouped info list).
- `src/utils/waterRipple.js` — delegated pointer handling that drops a water
  ripple exactly where the cursor enters or the finger lands, then expands it to
  the farthest corner of the surface.
- `src/utils/sectionSwipe.js` — touch-only horizontal swipe navigation between
  Characters and Episodes. Vertical scrolling, search inputs, season tabs, and
  open sheets are excluded, and the trailing click after a swipe is suppressed.
- `src/App.css` — the iOS design system: warm sand-and-emerald light palette,
  system font stack, a pinned app bar with the centered green "Breaking Bad"
  brand mark stacked above the search field, a Characters/Episodes switch,
  segmented controls, continuous-corner cards, sheet presentation, safe-area
  padding, and the expanding water-ripple effect.

## Video sources

Episode videos are official uploads from the *Breaking Bad & Beyond* YouTube
channel. Each ID was resolved through YouTube's oEmbed endpoint and matched to
its episode before being committed, so the guide never embeds fan re-uploads or
trailers from a different episode. The player uses `youtube-nocookie.com`; an
"Open on YouTube" link is always available if a video is region-restricted.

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
