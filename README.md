# Nrityasakhi website

Website for Nrityasakhi (*Nritya*, dance + *Sakhi*, friend): the shared platform of
Bharatanatyam dancers Pritam Raut (US) and Anupa Vasudevan (India): their performances,
and raising funds to stage events in India and the US for artists without a platform. Plan and open decisions: [docs/PLAN.md](docs/PLAN.md).

## Run it

```
npm install
npm run dev     # http://localhost:8080, rebuilds on save
npm run build   # writes _site/
```

## Live site and preview

| Branch | Published at |
|---|---|
| `main` | <https://nakashesameer.github.io/nrityasakhi-website/> |
| `pritam-work` | <https://nakashesameer.github.io/nrityasakhi-website/preview/> |

Pushing to either branch republishes both. Try things out on `pritam-work`; open a pull
request to `main` to make them live.

## Where things are

| Path | What |
|---|---|
| `src/_data/site.json` | Name, tagline, the two dancers (name, base, forms, photos), gurus, school, email, navigation, `launched` flag |
| `src/_data/performances.json` | Performances; dates as `YYYY-MM-DD` (empty = to be announced). Upcoming and past are sorted automatically. |
| `src/*.njk` | One file per page |
| `src/_includes/layouts/base.njk` | Header, footer, draft bar |
| `src/css/site.css` | All styles |
| `src/images/` | Photos (add here) |

## Review variations (draft only)

A bar at the bottom of every page switches colour theme and layout. The choice is kept
in the address, so a link like `/?theme=green&layout=editorial` opens that version.
Themes are in `src/css/themes.css`, layouts in `src/css/layouts.css`; the defaults are
`theme` and `layout` in `site.json`.

## Add a performance

Add an entry to `src/_data/performances.json`:

```json
{ "title": "…", "date": "2027-03-14", "city": "Edison, NJ", "venue": "…",
  "time": "6:30 PM", "form": "Mohiniyattam", "organizer": "…", "link": "https://…",
  "program": ["Pushpanjali", "…"] }
```

## Going live

1. Replace the placeholders (yellow `[brackets]`).
2. Add `src/CNAME` with the domain and point DNS at GitHub Pages.
3. Set the chosen `theme` and `layout` in `site.json`.
4. Set `"launched": true`. This removes the draft bar, the review bar and `noindex`.
