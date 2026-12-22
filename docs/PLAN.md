# Nrityasakhi: plan

*Nritya* (dance) + *Sakhi* (friend). A website for a dancer trained in Bharatanatyam
and Mohiniyattam who performs professionally in India with her school,
[Upaasana Akademy of Fine Arts](https://www.upaasana.com) (Mumbai), and who wants to
build a nonprofit that promotes dance and the arts and helps students who can't afford
lessons, with a focus on the US.

## Purposes → pages

| Purpose | Where it lives |
|---|---|
| Portray her work | Home, About (story, training, the two dance forms), Gallery |
| Upcoming performances | Performances (upcoming + past, from `src/_data/performances.json`); "Next on stage" on Home |
| Nonprofit that promotes dance and other arts | Foundation (mission, programs, impact, people) |
| Help students who can't afford to learn | Scholarships (what it covers, who, how to apply), Support |
| Promote dance in the US | Foundation programs (workshops, lecture-demos, festivals); "Invite a performance" on Performances and Contact |

Site map: Home · About · Performances · Gallery · Foundation · Scholarships · Support · Contact.

## Status

- 2026-12-22: first prototype. Every page exists with its outline; real text, photos
  and facts are placeholders shown in yellow `[brackets]`. The whole site carries
  `noindex` and a "Draft prototype" bar until `site.launched` is set to `true`.

## Decisions made

1. **Same stack as the CRR Arts site:** Eleventy (Nunjucks), plain CSS, no runtime
   JavaScript, GitHub Pages deployed by GitHub Actions, custom domain via `src/CNAME`.
2. **No third-party requests:** no web fonts, analytics or embeds yet. Videos will be
   embedded from YouTube or Vimeo, not stored in the repo.
3. **Nothing invented:** her biography, performances, numbers and the nonprofit's
   legal status are written by the family; the site shows placeholders until then.
   The dance-form descriptions are general and she may rewrite them.
4. **No legal claims before they're true:** no "501(c)(3)", "tax-deductible" or
   donate button until the structure below is decided and in place.

## Decisions to make (before launch)

1. **Her name and how she wants to be presented** (stage name, guru's name and title).
2. **Domain:** add `src/CNAME` with the domain, set DNS, set `site.url`.
3. **Nonprofit structure** (get advice from an accountant or nonprofit lawyer):
   - *Fiscal sponsorship*: an existing arts nonprofit accepts donations on Nrityasakhi's
     behalf for a fee. Fastest way to take tax-deductible gifts.
   - *Own 501(c)(3)*: form a nonprofit corporation in your state, get an EIN, apply to
     the IRS (Form 1023 or 1023-EZ), register for charitable solicitation where required.
     Needs a board and yearly filings.
   - *Start informal*: performances and outreach only, no donations, until one of the above.
4. **Donations:** which provider (to choose once the structure is known). It is a
   third-party service, so record the choice here.
5. **Contact and scholarship forms:** email link for now. A form needs a form service
   or a small backend; scholarship applications hold personal data, so decide who sees
   them and how long they're kept.
6. **Scholarship rules:** eligibility (age, US or India, art forms), amounts, how
   teachers are involved, review each term.
7. **Photos:** a set of performance photos with photographer credit and permission;
   permission from anyone else identifiable, especially minors.
8. **Relationship to Upaasana:** how she wants the school credited, and whether the
   school should review mentions of it.

## Later ideas

- Bilingual touches (Devanagari or Malayalam script for the name).
- Newsletter sign-up, events calendar (iCal), press kit page with bio and photos.
- Student showcase (with consent).
