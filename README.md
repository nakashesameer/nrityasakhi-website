# Nrityasakhi website

Website for Nrityasakhi (*Nritya*, dance + *Sakhi*, friend): a Bharatanatyam and
Mohiniyattam dancer's work and performances, and a nonprofit that promotes the arts
and helps students who can't afford to learn. Plan and open decisions: [docs/PLAN.md](docs/PLAN.md).

## Run it

```
npm install
npm run dev     # http://localhost:8080, rebuilds on save
npm run build   # writes _site/
```

## Where things are

| Path | What |
|---|---|
| `src/_data/site.json` | Name, tagline, dancer's name, email, school, navigation, `launched` flag |
| `src/_data/performances.json` | Performances; dates as `YYYY-MM-DD` (empty = to be announced). Upcoming and past are sorted automatically. |
| `src/*.njk` | One file per page |
| `src/_includes/layouts/base.njk` | Header, footer, draft bar |
| `src/css/site.css` | All styles |
| `src/images/` | Photos (add here) |

## Add a performance

Add an entry to `src/_data/performances.json`:

```json
{ "title": "…", "date": "2027-03-14", "city": "Edison, NJ", "venue": "…",
  "form": "Mohiniyattam", "organizer": "…", "link": "https://…" }
```

## Going live

1. Replace the placeholders (yellow `[brackets]`).
2. Add `src/CNAME` with the domain and point DNS at GitHub Pages.
3. Set `"launched": true` in `site.json`. This removes the draft bar and `noindex`.
