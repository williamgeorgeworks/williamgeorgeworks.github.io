# December 2026 review draft — The Great Christmas Quiet

Issue 02: sixteen full-colour pages, eight new four-panel character stories, cousins (including Kenneth), current website feature, four original puzzles, invented postbag, answers, credits and back cover.

Open `comic/issues/2026-12/reader.html` through a web server at the repository root. This isolated draft reader includes December and November. `transcript.html` displays all sixteen pages without JavaScript. Neither the live registry nor homepage is changed. Every older issue is preserved.

## Checks completed
- `node comic/build-issue.cjs 2026-12`: 16 pages and eight four-panel stories.
- `node --check comic/reader.js` and draft-reader syntax: pass.
- Eight new full-colour square JPEG art sheets, reviewed against /kofi likenesses and panel order.
- All issue-local image paths and editorial links resolve in the checkout.
- Puzzle arithmetic, cipher and reversal answers checked programmatically. Delivery puzzle exhaustively checked: exactly one solution.
- New incidents/dialogue/postbag/invoices explicitly fictional; real interests are inspiration, not reported memories.
- No claim of review or new writing by Reginald or Kenneth.

## Review and release gates
- Hosted desktop preview opened successfully. All sixteen page layouts inspected; next/previous, page selection, arrow-key navigation, text view and enlarge controls exercised. All eight story sheets now confirmed displayed, including Arthur and Dexter after initial loading delay; GitHub blob hashes match local JPEGs. Archive switching between November and December, Home/End boundary controls and refresh persistence checked. Mobile/touch and print validation remain outstanding.
- Fixed a draft-only history URL bug caused by the relative base URL; refresh persistence verified on page 5.
- Initial connected browser tool returned Unknown tool; cloud browser could reach the hosted branch preview, but not the local development server.
- Print layout is not certified; do not sell a print edition from this draft without proofing it.
- Nothing is published by this PR. Only once the issue is approved and rendering checked: add December first in `comic/issues.json`, update the homepage comic feature and public reader badge/metadata, then preview the deployed edition.

## Rebuild
Run `node comic/issues/2026-12/prepare-draft.cjs`. This invokes the required build then adds the shared site colour variables to the draft transcript, and derives the isolated reader from the shared reader without changing archived editorial content.

## Sources and artwork
Website reference date: 1 December 2026. Base main commit: 62dbce710e4b869e3e802d927421e9d162b194df. Read comic/PRODUCTION.md, November issue, reader, /kofi portraits and current arcade page. Current feature includes Dead Air FM, not an invented release.

New artwork generated using the built-in image generator, one square four-panel sheet per character. Reference: matching `kofi/NAME.jpg`. Art direction: original full-colour British household pen-and-ink comic, equal 2×2 panels, no speech lettering, established likenesses. Red, teal, gold and cream festive household palette. HTML carries all dialogue for legibility. Existing portraits are reused only in cast/supporting features. The eight new story sheets are in `art/`.

Creation credit: William George & Terrance Quill (AI collaborator). New draft writing and AI-assisted illustrations by Terrance Quill for William George Works. Reggie has not reviewed this issue.

## Hosted review copy

[Open the verified December draft](https://raw.githack.com/williamgeorgeworks/williamgeorgeworks.github.io/f0d0623c8a302f7252d7c11bbcfd62886822a1e4/comic/issues/2026-12/reader.html#issue=2026-12&page=1). This commit-pinned preview contains the final artwork and reader fix; later changes to this review note do not alter that preview. On first use, the preview host may show its external-content notice.
