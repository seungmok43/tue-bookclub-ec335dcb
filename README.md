# 화요 저녁 북클럽 — standalone site

The Tuesday-evening book club's own static site (『다시, 믿음을 묻다』, 전희준 · 이레서원; 화요일 저녁 7시 · 교육관 201호).
A Tuesday member sees only Tuesday material. The site has no link to, and no path into, the BooKLove hub.
Comments and 출석 still go to the same Supabase project as the hub.

## Files

- `index.html` — landing: title, first-meeting photo, book, 「다음 모임」 (picked by date), 「모임 기록」, 「일정」.
- `meetings.js` — the only data: `window.TUE_MEETINGS = [...]`, one entry per date
  (`date`, `range`, `chapters`, `questions`, optional `recap`, `record`, `rest`). No fetch.
- `<date>/index.html` — meeting records (first: `2026-12-01/`).
- `img/` — photos (resized, metadata stripped; no names or identifying captions).
- `v2/` — the hub's page look and helpers, copied: `session.css`, `gate.js` (login screen; service-worker
  registration removed), `toc.js` (목차), `session.js` (가/가+).
- `community/config.js` (Supabase URL + public key only), `community/pagecomments.js` (comments + 출석).
- `covers/`, `assets/` (icons, login background), `manifest.webmanifest`, `robots.txt`. No service worker.

How the landing turns over: inline JS takes today's date in Asia/Seoul and shows the first meeting whose
date is today or later (a meeting stays "next" through its own day). A rest week is skipped, but when it
is the nearest date a line 「12/15는 쉽니다」 is shown. A meeting with no `questions` shows range and
chapters plus 「질문은 모임 전 주에 올라옵니다」. 모임 기록 lists past meetings newest first; one without
`record` shows 「기록 준비 중」. Test any day with `?today=2026-12-09` (used only when present).

## Weekly routine

1. **Before a meeting** (the week before): in `meetings.js`, fill that date's `questions`
   (`{ title, items: [...], quote, page }`) and, if wanted, `recap` (lines for 「지난 모임에서 이어집니다」;
   no members' names, no member's personal concern).
2. **After a meeting**: copy the latest record folder to `<date>/index.html` and replace the text with the
   new record. Keep the head, the back link `../`, and the `<nav class="sn">` with only
   「이 책의 모든 기록 보기」 → `../`. Set `<div id="comments" data-page="faith-again/<date>">`: comments and
   출석 are keyed by that string (book slug + date), the same key the hub uses for the club's record of
   that date. Then set that entry's `record: '<date>/'` in `meetings.js`.
3. Each time `meetings.js` changes, bump the `?v=` stamp on `<script src="meetings.js?v=…">` in
   `index.html` so browsers do not keep last week's list.

Never put the hub's address or folder name in any file here.

## Publishing (later, by the head office)

1. Create a **public** GitHub repository under the same account with exactly this folder's name.
2. Push `main`, then Settings → Pages → Deploy from branch → `main` / root.
3. The site is then at `https://<account>.github.io/<folder name>/`. `og:image` in the record pages
   already points there. Pushing makes everything here public, photos included; the login screen hides
   the pages but the files can be fetched directly.
