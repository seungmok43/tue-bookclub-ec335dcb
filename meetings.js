/* 화·수·금 북클럽 — the only data file. index.html reads it (no fetch).
   window.TUE_MEETINGS (Tuesday) is unchanged; window.CLUBS below holds all three clubs in page order.
   Each meeting: date: 'YYYY-MM-DD' · range: chapters + pages ('' if none) · topics: one short line
   questions: exactly three one-sentence strings, filled the week before (empty until then)
   summary: short lines of what the group held on to (after the meeting)
   record: path of the record page once it is up ('YYYY-MM-DD/' for Tuesday, 'wed/YYYY-MM-DD/', 'fri/YYYY-MM-DD/'), else null
   rest: true for a week off · pending: what the 다음 모임 box says when no next date is listed · day: optional word shown after the time (e.g. 성탄절)
   After editing, bump the ?v= stamp on meetings.js in index.html. */
window.TUE_MEETINGS = [
  {
    date: '2026-12-01', range: '1–2장 (10–39쪽)', topics: '들어가며 · 정서',
    questions: [],
    summary: [
      '감정은 날씨, 정서는 기후다.',
      '사랑의 건강은 사랑하는 대상이 정한다. 감정은 억지로 만들지 않아도 된다.',
      '「여호와는 나의 목자시니 내게 부족함이 없으리로다」로 마쳤다.'
    ],
    record: '2026-12-01/'
  },
  {
    date: '2026-12-08', range: '3–4장 (41–87쪽)', topics: '우울증 · 확신',
    questions: [
      '마음이 가라앉은 날, 나를 붙들어 준 일상이나 사람이 있었나요?',
      '「구원받았다」고 자신 있게 말하기 어려웠던 때가 있었나요?',
      '믿음이 흔들릴 때 나는 무엇부터 하나요?'
    ],
    summary: [
      '우울은 믿음이 없다는 표가 아니다.',
      '확신은 믿음의 본질이 아니라 성령이 주시는 선물이다.',
      '그냥 곁에 앉아 있는 것, 그것이 공동체의 힘이다.'
    ],
    record: '2026-12-08/'
  },
  { date: '2026-12-15', rest: true },
  { date: '2026-12-22', range: '5–6장 (89–133쪽)', topics: '성품 · 교회',
    questions: [
      '교회에서의 나와 집에서의 나는 어디서 가장 크게 달라지나요?',
      '혼자서는 채워지지 않던 것을 함께 있을 때 받은 적이 있나요?',
      '곁에 있는 것만으로 닮고 싶었던 사람이 있나요?'
    ],
    summary: [
      '행동이 성품을 빚는다. 감동은 하다 보면 생긴다.',
      '혼자서는 빚어질 수 없어 교회가 있다.',
      '「준비 안 됐는데 들어와도 괜찮다. 나도 준비 안 됐다.」'
    ],
    record: '2026-12-22/' },
  { date: '2026-12-29', range: '7–9장 (135–189쪽)', topics: '윤리 · 천국 · 나가며', questions: [], summary: [], record: null }
];

window.CLUBS = [
  { id: 'tue', name: '화요 저녁', book: '다시, 믿음을 묻다', author: '전희준 · 이레서원', cover: 'covers/faith-again.jpg',
    when: '화요일 저녁 7시', time: '저녁 7시', place: '교육관 201호', meetings: window.TUE_MEETINGS },
  { id: 'wed', name: '수요 오전', book: '다시, 믿음을 묻다', author: '전희준 · 이레서원', cover: 'covers/faith-again.jpg',
    when: '수요일 오전 9시', time: '오전 9시', place: '', pending: '다음 모임은 곧 안내합니다',
    meetings: [
      { date: '2026-11-11', range: '1–4장', topics: '정서·우울증·확신', questions: [],
        summary: ['내 눈물이 감정인지 은혜인지 묻는 데서 시작해, 확신의 근거는 내 안이 아니라 양을 메고 오시는 목자에게 있다는 데까지 간 아침이었다.'],
        record: 'wed/2026-11-11/' },
      { date: '2026-11-18', range: '5–6장', topics: '성품과 교회', questions: [],
        summary: ['성품이 왜 변하지 않느냐는 물음에서 시작해, 내 동기를 따지기보다 동기를 빚어 가는 삶과 공동체를 붙들자는 데까지 간 아침이었다.'],
        record: 'wed/2026-11-18/' },
      { date: '2026-12-16', range: '7–9장', topics: '윤리 · 천국 · 나가며', questions: [],
        summary: ['천국은 죽어서야 시작되는 곳이 아니라 하늘과 땅이 이어져 있다는 데 닿은 아침이었다.', '이 모임으로 『다시, 믿음을 묻다』를 마쳤다.'],
        record: 'wed/2026-12-16/' }
    ] },
  { id: 'fri', name: '금요 저녁', book: '콰이어트 루틴', author: '존 마크 코머 · 두란노', cover: 'covers/into-the-quiet.jpg',
    when: '금요일 저녁 7시', time: '저녁 7시', place: '', pending: '다음 모임은 곧 안내합니다',
    meetings: [
      { date: '2026-12-18', range: '첫 모임', topics: '', questions: [],
        summary: ['틈만 나면 무엇이든 트는 하루를 돌아보며, 「여백을 어떻게 보냈는지가 근육이 된다」는 말에 닿은 첫 저녁이었다.'],
        record: 'fri/2026-12-18/' },
      { date: '2026-12-25', range: '', topics: '범위는 따로 정하지 않습니다. 지난주에 다 못 나눈 물음을 이어 갑니다.', day: '성탄절',
        questions: [
          '빼기와 기다림 — 이번 한 주, 나는 무엇을 기다렸나요?',
          '떠남과 돌아옴 — 내가 떠나고 싶을 때, 그것은 달아나는 것인가요, 돌아오려고 물러나는 것인가요?',
          '성탄의 고요 — 올해 성탄, 시끄러운 축하 속에서 나는 무엇을 마음에 지키고 싶나요?'
        ],
        summary: [], record: null },
      { date: '2027-01-01', rest: true }
    ] }
];
