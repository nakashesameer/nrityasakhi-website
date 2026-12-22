# Nrityasakhi website: notes for Claude

Read README.md and docs/PLAN.md first.

- Stack: Eleventy + Nunjucks, plain CSS, no runtime JavaScript or frameworks (the only
  exception is the draft-only review bar, gone once `site.launched` is true); deployed
  to GitHub Pages by `.github/workflows/deploy.yml` on push to `main`.
- `main` is live once Pages is on. Branch, push, open a PR; ask before pushing or merging.
  Run `npm run build` before committing; it must succeed. Never commit `_site/`.
- The site belongs to two dancers, Pritam Raut (US) and Anupa Vasudevan (India); give
  them equal weight.
- Never invent facts about the dancers, their performances, numbers or the nonprofit.
  Use a visible placeholder: `<span class="ph">[…]</span>`.
- No "501(c)(3)", "tax-deductible" or donation button until docs/PLAN.md records that
  the legal structure is in place.
- No third-party scripts, fonts, analytics or form services without a decision in
  docs/PLAN.md. Videos are embedded from YouTube/Vimeo, never committed.
- Text written by the family (biography, mission) isn't reworded unless asked.
- `docs/*.pdf` (source material such as draft invitations) stays local and unpublished.
- Keep the site `noindex` with the draft bar until `site.launched` is `true`.
