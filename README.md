# Wencateisch-s-Breaking-Bad

Live website: **https://wencateisch.github.io/Wencateisch-s-Breaking-Bad/**

An iOS-inspired Breaking Bad app with two sections:

- **Characters** — a searchable encyclopedia of 29 characters with local
  portraits, status filters, and an iOS-style detail sheet.
- **Episodes** — all 62 episodes across five seasons, with stills, air dates,
  summaries, and an in-app player for an official teaser or key scene from each
  episode.

The Breaking Bad logo and the search field stay pinned at the top while the
content scrolls. The logo is stacked above the search, and the layout adapts
from 320 px phones up to desktop.

Clicking the logo returns to the top of the current section — Characters or
Episodes — and resets its search and filters. On touch devices, swiping left or
right moves between Characters and Episodes.

## Project

The React app lives in `OneDrive/Documents/React/breaking-bad`.

```bash
cd OneDrive/Documents/React/breaking-bad
npm install
npm start      # http://localhost:3000
npm run build  # production bundle
npm run deploy # build + publish to gh-pages
```

See the app README for data sources, trailer validation, and API configuration.
