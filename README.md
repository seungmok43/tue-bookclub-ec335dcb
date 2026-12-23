# 화·수·금 북클럽 — standalone site (was: 화요 저녁 북클럽)

One entrance for three book clubs, in this order on the page:
- 화요 저녁 — 『다시, 믿음을 묻다』 (전희준 · 이레서원), 화요일 저녁 7시 · 교육관 201호
- 수요 오전 — 『다시, 믿음을 묻다』, 수요일 오전 9시 (book finished 12-16; next meeting not announced yet)
- 금요 저녁 — 『콰이어트 루틴』 (존 마크 코머 · 두란노), 금요일 저녁 7시 (place not set)

The site has no link to, and no path into, the BooKLove hub (the full library of past books is not reachable from here).
Comments and 출석 still go to the same Supabase project as the hub.

## Files

- `index.html` — landing in the book-page look: title, three jump buttons (화요 · 수요 · 금요), then one section per club
  (`#tue`, `#wed`, `#fri`): weekday label, cover, book, author, time/place chips, then 「흐름」: the club's meetings in
  date order as session cards.
- `meetings.js` — the only data. `window.TUE_MEETINGS` (Tuesday, unchanged shape) and `window.CLUBS = [...]`, one
  entry per club: `id`, `name`, `book`, `author`, `cover`, `when`, `time`, `place`, `pending` (text for the 다음 모임 box
  when no next date is listed), `meetings` (each: `date`, `range`, `topics`, `questions`, `summary`, `record`, `rest`,
  optional `day` such as 성탄절). No fetch.
- Record pages: Tuesday `<date>/index.html`; Wednesday `wed/<date>/index.html`; Friday `fri/<date>/index.html`.
- `img/` — Tuesday photos (resized, metadata stripped; no names or identifying captions). No hub photos are used.
- `covers/` — `faith-again.jpg`, `into-the-quiet.jpg` (owner's cover, copied unchanged).
- `v2/` — page look and helpers: `session.css`, `gate.js` (login screen; no service worker), `toc.js` (목차), `session.js` (가/가+).
- `community/config.js` (Supabase URL + public key only), `community/pagecomments.js` (comments + 출석).
- `assets/` (icons, login background), `manifest.webmanifest`, `robots.txt`. No service worker.

How each club's list turns over (inline JS, today's date in Asia/Seoul; test any day with `?today=2026-12-26`):
- A meeting counts as held once its day has passed or its `record` is set: a tinted session card (blue 화요, green 수요,
  gold 금요) with its number, `summary` lines and 「이 회차 기록 보기 →」 (no record yet → 「기록 준비 중」).
- 「다음 모임」 (white card with a red edge): the first meeting dated today or later that is not held: date, time and place (place left
  out when empty), `range · topics`, the three questions (none yet → 「질문은 모임 전 주에 올라옵니다」) and
  「다 못 읽어도 괜찮습니다」.
- Rest weeks show as a small 「쉼」 line in date order. When no next date is listed, the 다음 모임 card shows the club's
  `pending` text (수요 · 금요: 「다음 모임은 곧 안내합니다」); Tuesday has no `pending` and shows
  「이 책의 모임을 모두 마쳤습니다」.

## Record page frame (all clubs: the house record form, as the Friday 12-18 record)

Head with the house style blocks (base, `mread`, `sessnav`, `full`, `phpic`) plus `tuephoto`, `tuerich`, `house-extra`
and the season lines; back link to the club's section on the landing; hero (eyebrow, book title, meta chips); the dark
lead quote; optional Tuesday photo; then:
1. one story section — its title (a meeting title, or 「그날의 이야기」) and one box: legend, 다룬 범위 / 흐름 / 고민,
   오늘의 한 문장, 차례, then the meeting in order (in-box dividers such as 「진행자 말씀」), ending with 「다음에 이어 갈 것」;
2. divider 「하이라이트 카드」; 3. 「책의 문장」 (if any); 4. 「함께 나눈 이야기」 (theme headings + cards);
5. 「마음에 남은 말」.
Then `<nav class="sn">` with only 「이 책의 모든 기록 보기」 (to `#tue` / `#wed` / `#fri` on the landing), the comments
block, the book line and the footer. No hub photos.

## Seasonal look (Christmas, 2026-12-23 – 2027-01-06)

`season.js` adds class `xmas` to `<html>` between those dates (Asia/Seoul; test with `?today=`), and `season.css` holds
every seasonal rule under `.xmas` (green band 「★ 기쁜 성탄입니다」, red/gold accents). After 01-06 it switches off by
itself. To remove it for good: delete `season.js`, `season.css` and the lines between `<!-- season:start -->` and
`<!-- season:end -->` in `index.html` and each record page.

## Weekly routine (each club the same way)

1. **Before a meeting** (the week before): in `meetings.js`, add or fill that club's entry for the date and set
   `questions` to exactly three strings, one sentence each. Set `place` on the club if it is known.
2. **After a meeting**: copy the latest record folder (any club; all share one form) to the new date (`<date>/`, `wed/<date>/` or
   `fri/<date>/`) and replace the text with the new record. Keep the head, the back link, the `<nav class="sn">`
   with only 「이 책의 모든 기록 보기」, and the comments block. Set `<div id="comments" data-page="<book slug>/<date>">`
   (`faith-again/<date>` or `into-the-quiet/<date>`): comments and 출석 are keyed by that string, the same key the hub uses
   for the club's record of that date. Then in `meetings.js` set that entry's `record` and `summary` (short lines of
   what the group held on to; no members' names or personal concerns).
3. Each time `meetings.js` changes, bump the `?v=` stamp on `<script src="meetings.js?v=…">` in `index.html`.
4. When a club starts a new book, change that club's `book`, `author` and `cover` (add the cover file under `covers/`).

Never put the hub's address or folder name in any file here, and never link to another book's pages.

## Publishing (later, by the head office)

1. Create a **public** GitHub repository under the same account with exactly this folder's name.
2. Push `main`, then Settings → Pages → Deploy from branch → `main` / root.
3. The site is then at `https://<account>.github.io/<folder name>/`. `og:image` in the record pages
   already points there. Pushing makes everything here public, photos included; the login screen hides
   the pages but the files can be fetched directly.

## Attendance and comments (owner, 2026-12-07)
Record pages carry the 출석 button and the comment box, the same as the main book-club pages (owner removed them on 12-06 and asked for them back on 12-07). Keep the `#comments` div with `data-page="<book slug>/<date>"` and the `community/config.js` + `pagecomments.js` script tags when copying a record page in. The host roster lists every member of the community, not only Tuesday members — the database has no group field yet.
