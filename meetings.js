/* 화요 저녁 북클럽 — one entry per meeting date. tue/index.html reads this list (no fetch).
   date: 'YYYY-MM-DD' · range: chapters + pages · chapters: titles (from the book's 차례)
   questions: [] until the week before; each { title, items: [...], quote, page }
   recap: optional lines for 「지난 모임에서 이어집니다」 · record: 'YYYY-MM-DD/' once the record page exists, else null
   rest: true for a week off.  After editing, change the ?v= stamp on meetings.js in tue/index.html. */
window.TUE_MEETINGS = [
  {
    date: '2026-12-01', range: '1–2장 (10–39쪽)',
    chapters: ['1장 들어가며 — 왜 또 하나의 에드워즈 책인가?', '2장 정서 — 감정은 믿음과 어떤 관계인 건가요?'],
    questions: [], record: '2026-12-01/'
  },
  {
    date: '2026-12-08', range: '3–4장 (41–87쪽)',
    chapters: ['3장 우울증 — 그리스도인의 우울증은 믿음이 부족하기 때문인가요?', '4장 확신 — 구원받았다는 확신이 꼭 있어야 하나요?'],
    questions: [
      { title: '3장 우울증', items: [
          '교회에서 마음이 무너진 이야기를 꺼내기 어렵게 만드는 말은 무엇이었나요? 그 말을 어떤 말로 바꾸면 좋을까요?',
          '마음이 가라앉은 날, 나를 붙들어 준 작은 일상이나 한 사람이 있었나요?',
          '이번 주에 곁의 한 사람에게 내가 할 수 있는 한 가지는 무엇일까요?'],
        quote: '우울증을 겪는 사람에게 필요한 것은 정답을 제시하는 조언자가 아니라, 그가 일상을 이어 갈 수 있도록 곁에서 함께 걸어 주는 동행자라는 것이다.', page: '61쪽' },
      { title: '4장 확신 · 체험과 열매', items: [
          '「구원받았다」고 자신 있게 말하기 어려웠던 때가 있었나요?',
          '책에는 뚜렷한 체험이 없어 불안한 사람과, 확신은 넘치는데 삶은 그대로인 사람이 나옵니다. 나는 어느 쪽에 더 가까운가요?',
          '요즘 내 안에 보이는 작은 열매 하나는 무엇인가요?'],
        quote: '그 작은 열매들이 바로 성령이 네 안에 계신다는 증거란다.', page: '79쪽' },
      { title: '4장 확신 · 흔들릴 때', items: [
          '믿음이 흔들릴 때 나는 무엇부터 하나요?',
          '지난 일을 곱씹으며 나를 점검하는 편인가요?',
          '에드워즈는 나를 들여다보기보다 그리스도를 바라보라고 권합니다. 나에게 그것은 실제로 무엇을 하는 일일까요?'],
        quote: '확신은 우리가 만들어 내는 것이 아니라 하나님을 향해 눈을 돌릴 때 성령님이 주시는 선물이다.', page: '85쪽' }
    ],
    recap: [
      '지난주에는 1–2장을 읽었습니다.',
      '감정은 날씨이고 정서는 기후라는 것을 붙들었습니다.',
      '사랑의 건강은 사랑하는 대상이 정하고, 감정은 억지로 만들지 않아도 된다는 것도 나눴습니다.',
      '여호와가 나의 목자시면 부족함이 없다는 말씀으로 마쳤습니다.'],
    record: null
  },
  { date: '2026-12-15', rest: true },
  {
    date: '2026-12-22', range: '5–6장 (89–133쪽)',
    chapters: ['5장 성품 — 예수님을 믿어도 성품이 변하지 않으면 어떻게 하나요?', '6장 교회 — 회심으로 구원받을 수 있다면 교회가 꼭 필요한가요?'],
    questions: [], record: null
  },
  {
    date: '2026-12-29', range: '7–9장 (135–189쪽)',
    chapters: ['7장 윤리 — 노예 소유주 에드워즈에게 배울 것이 있나요?', '8장 천국 — 천국을 열망하면서 이 땅에 충실할 수 있을까요?', '9장 나가며 — 길 위에서, 다시 믿음을 묻다'],
    questions: [], record: null
  }
];
