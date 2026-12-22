# Nrityasakhi: plan

*Nritya* (dance) + *Sakhi* (friend). The shared platform of two friends and
Bharatanatyam dancers, **Pritam Raut** (based in the US) and **Anupa Vasudevan**
(based in India), students of Guru Smt. Jayashree Nair and Smt. Sujatha Nair at
[Upaasana Akademy of Fine Arts](https://www.upaasana.com), Mumbai.

**Vision (2026-12-22):** keep performing themselves, and use the platform to raise
funds to organize events in India and the US for artists who don't have access to
such a platform. (Supersedes the first brief, which centred on one dancer and on
student scholarships; whether student support stays is an open question below.)

## Purposes → pages

| Purpose | Where it lives |
|---|---|
| Portray their work | Home, About (their story, a profile each, their gurus, the dance forms), Gallery |
| Upcoming performances | Performances (upcoming + past, with programme, from `src/_data/performances.json`); "Next on stage" on Home |
| Fund events for artists without a platform, in India and the US | Mission (what they'll do, impact, people), For artists (open call), Support (give, host, volunteer) |
| Promote dance in the US and India | Mission programs; "Invite Nrityasakhi" on Performances and Contact (US and India contacts) |

Site map: Home · About · Performances · Gallery · Mission · For artists · Support · Contact.

## Status

- 2026-12-22: first prototype. Every page exists with its outline; real text, photos
  and facts are placeholders shown in yellow `[brackets]`. The whole site carries
  `noindex` and a "Draft prototype" bar until `site.launched` is set to `true`.

- 2026-12-22: reworked for the duo, from their draft invitation for the
  7 Feb 2027 Mumbai performance: names, gurus, the performance with its margam, and six
  photos. The photos are the invitation's compressed copies (about 500 px); replace
  them with the photographer's originals. The invitation PDF stays local
  (`docs/*.pdf` is git-ignored): it is a draft and carries the school's phone numbers.

- 2026-12-22: review variations for Pritam and Anupa. A review bar (draft only)
  switches between 4 colour themes (Maroon, Green, Rust, Green + Rust) and 3 layouts
  (Classic, Spotlight, Editorial). Each choice is in the link (`?theme=…&layout=…`),
  so feedback can point at an exact version. Spotlight stretches the banner photo
  full width, so it needs a sharp landscape original to look its best.

## Decisions made

1. **Same stack as the CRR Arts site:** Eleventy (Nunjucks), plain CSS, no runtime
   JavaScript, GitHub Pages deployed by GitHub Actions, custom domain via `src/CNAME`.
2. **No third-party requests:** no web fonts, analytics or embeds yet. Videos will be
   embedded from YouTube or Vimeo, not stored in the repo.
3. **Nothing invented:** their biographies, performances, numbers and the nonprofit's
   legal status come from Pritam and Anupa; the site shows placeholders until then.
   The dance-form descriptions are general and they may rewrite them.
4. **No legal claims before they're true:** no "501(c)(3)", "tax-deductible" or
   donate button until the structure below is decided and in place.
5. **Review bar is draft-only JavaScript:** a small inline script, rendered only while
   `site.launched` is false. At launch, set the chosen `theme` and `layout` in
   `site.json`; the script and bar disappear, and the site has no runtime JavaScript.

## Decisions to make (before launch)

0. **Theme and layout:** Pritam and Anupa pick from the review bar; then set
   `theme`/`layout` in `site.json` and delete the unused themes and layouts.

1. **Their profiles and shared story** in their own words; Anupa's other dance forms;
   which cities to name.
2. **Domain:** add `src/CNAME` with the domain, set DNS, set `site.url`.
3. **Nonprofit structure, in two countries** (get advice from an accountant or lawyer in
   each). In India, options include a trust or Section 8 company (80G for donor tax
   benefit; FCRA registration before taking any foreign money). In the US:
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
6. **Artist programme rules:** who can apply (art forms, level, where), how artists
   are chosen and by whom, what's covered (hall, musicians, travel, honorarium).
   Whether student scholarships remain part of the plan.
7. **Photos:** a set of performance photos with photographer credit and permission;
   permission from anyone else identifiable, especially minors.
8. **Relationship to Upaasana:** how they want the school credited; the gurus section
   on About paraphrases the invitation, so ask Upaasana to review it. Guru photos are
   not used until the gurus agree.
9. **Photo credit** for the invitation shoot.

## Later ideas

- Bilingual touches (Devanagari or Malayalam script for the name).
- Newsletter sign-up, events calendar (iCal), press kit page with bio and photos.
- Student showcase (with consent).
