# 화요 저녁 북클럽 — standalone site

The Tuesday-evening book club's own static site (『다시, 믿음을 묻다』, 전희준 · 이레서원; 화요일 저녁 7시 · 교육관 201호).
A Tuesday member sees only Tuesday material. The site has no link to, and no path into, the BooKLove hub.
Comments and 출석 still go to the same Supabase project as the hub.

## Files

- `index.html` — landing, one calm column: title (book · 때·곳 in one small line), photo, 「지난 모임」,
  「다음 모임」, 일정. No font-size buttons.
- `meetings.js` — the only data: `window.TUE_MEETINGS = [...]`, one entry per date
  (`date`, `range`, `topics`, `questions`, `summary`, `record`, `rest`). No fetch.
- `<date>/index.html` — meeting records (first: `2026-12-01/`).
- `img/` — photos (resized, metadata stripped; no names or identifying captions).
- `v2/` — the hub's page look and helpers, copied: `session.css`, `gate.js` (login screen; service-worker
  registration removed), `toc.js` (목차), `session.js` (가/가+).
- `community/config.js` (Supabase URL + public key only), `community/pagecomments.js` (comments + 출석).
- `covers/`, `assets/` (icons, login background), `manifest.webmanifest`, `robots.txt`. No service worker.

How the landing turns over (inline JS, today's date in Asia/Seoul; test any day with `?today=2026-12-09`):
- 「지난 모임」: the most recent past meeting (not a rest week): date · range, its `summary` lines, and a
  「모임 기록 읽기」 button to `record`. No record yet → 「기록 준비 중」, no button. When two or more past
  meetings have records, the older ones appear as a short list under this box.
- 「다음 모임」: the first meeting dated today or later (it stays "next" through its own day): one line with
  date, time and place, one line `range · topics`, the three questions, and 「다 못 읽어도 괜찮습니다」.
  No questions yet → 「질문은 모임 전 주에 올라옵니다」. When the nearest date is a rest week, a line
  「12/15는 쉽니다」 comes first.
- 일정: one line per date, the next meeting marked.

## Weekly routine

1. **Before a meeting** (the week before): in `meetings.js`, set that date's `questions` to exactly three
   strings, one sentence each.
2. **After a meeting**: copy the latest record folder to `<date>/index.html` and replace the text with the
   new record. Keep the head (including the `tueread` style), the back link `../`, and the `<nav class="sn">`
   with only 「이 책의 모든 기록 보기」 → `../`. Set `<div id="comments" data-page="faith-again/<date>">`:
   comments and 출석 are keyed by that string (book slug + date), the same key the hub uses for the club's
   record of that date. Then in `meetings.js` set that entry's `record: '<date>/'` and `summary` (three short
   lines of what the group held on to; no members' names or personal concerns).
3. Each time `meetings.js` changes, bump the `?v=` stamp on `<script src="meetings.js?v=…">` in
   `index.html` so browsers do not keep last week's list.

Never put the hub's address or folder name in any file here.

## Publishing (later, by the head office)

1. Create a **public** GitHub repository under the same account with exactly this folder's name.
2. Push `main`, then Settings → Pages → Deploy from branch → `main` / root.
3. The site is then at `https://<account>.github.io/<folder name>/`. `og:image` in the record pages
   already points there. Pushing makes everything here public, photos included; the login screen hides
   the pages but the files can be fetched directly.

## Attendance and comments (owner, 2026-12-07)
Record pages carry the 출석 button and the comment box, the same as the main book-club pages (owner removed them on 12-06 and asked for them back on 12-07). Keep the `#comments` div with `data-page="faith-again/<date>"` and the `community/config.js` + `pagecomments.js` script tags when copying a record page in. The host roster lists every member of the community, not only Tuesday members — the database has no group field yet.
