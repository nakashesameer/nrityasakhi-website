# Nrityasakhi website: notes for Claude

Read README.md and docs/PLAN.md first.

- Stack: Eleventy + Nunjucks, plain CSS, no runtime JavaScript or frameworks; deployed
  to GitHub Pages by `.github/workflows/deploy.yml` on push to `main`.
- `main` is live once Pages is on. Branch, push, open a PR; ask before pushing or merging.
  Run `npm run build` before committing; it must succeed. Never commit `_site/`.
- Never invent facts about the dancer, her performances, numbers or the nonprofit.
  Use a visible placeholder: `<span class="ph">[…]</span>`.
- No "501(c)(3)", "tax-deductible" or donation button until docs/PLAN.md records that
  the legal structure is in place.
- No third-party scripts, fonts, analytics or form services without a decision in
  docs/PLAN.md. Videos are embedded from YouTube/Vimeo, never committed.
- Text written by the family (biography, mission) isn't reworded unless asked.
- Keep the site `noindex` with the draft bar until `site.launched` is `true`.
