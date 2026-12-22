/* 화요 저녁 북클럽 — one entry per meeting date. index.html reads this list (no fetch).
   date: 'YYYY-MM-DD' · range: chapters + pages · topics: chapter subjects, one short line
   questions: exactly three one-sentence strings, filled the week before (empty until then)
   summary: three short lines of what the group held on to (after the meeting)
   record: 'YYYY-MM-DD/' once the record page is up, else null · rest: true for a week off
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
