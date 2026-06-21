/* ═══════════════════════════════════════════════════════
   app.js  —  데이터 · 아이콘 · 스토리지 · 내비게이션
═══════════════════════════════════════════════════════ */

/* ── SVG Icons (Heroicons outline style, 24px viewBox) ── */
const ICONS = {
  1: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round">
    <path d="M9.663 17h4.673M12 3v1m6.364 1.636-.707.707M21 12h-1M4 12H3m3.343-5.657-.707-.707m2.828 9.9a5 5 0 1 1 7.072 0l-.548.547A3.374 3.374 0 0 0 14 18.469V19a2 2 0 1 1-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z"/>
  </svg>`,
  2: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round">
    <path d="m11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"/><path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"/>
  </svg>`,
  3: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round">
    <line x1="18" y1="20" x2="18" y2="10"/><line x1="12" y1="20" x2="12" y2="4"/><line x1="6" y1="20" x2="6" y2="14"/>
  </svg>`,
  4: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round">
    <circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/>
  </svg>`,
  5: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round">
    <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="16" y1="13" x2="8" y2="13"/><line x1="16" y1="17" x2="8" y2="17"/><polyline points="10 9 9 9 8 9"/>
  </svg>`,
  6: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round">
    <circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83-2.83l.06-.06A1.65 1.65 0 0 0 4.68 15a1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 2.83-2.83l.06.06A1.65 1.65 0 0 0 9 4.68a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 2.83l-.06.06A1.65 1.65 0 0 0 19.4 9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z"/>
  </svg>`,
};

const SECTIONS = [
  {
    id: 1,
    title: 'AI 활용 인식 및 적용 범위',
    subtitle: 'AI를 업무 도구로서 얼마나 폭넓고 자주 활용하고 있는가',
    questions: [
      '나는 업무 중 막히는 순간이 생기면 AI를 먼저 떠올리고 활용하는 편이다.',
      '나는 단순 검색·질의응답 외에 분석, 초안 작성, 아이디어 발산 등 다양한 목적으로 AI를 활용하는 편이다.',
      '나는 업무 성격(단순 질문 vs 파일 분석 vs 반복 자동화)에 따라 적합한 AI 도구나 기능을 구분해서 선택하는 편이다.',
      '나는 AI가 만든 결과물을 그대로 쓰지 않고, 사실 여부와 적절성을 검토한 뒤 사용하는 편이다.',
      '나는 새로운 AI 기능이나 활용법이 나오면 적극적으로 익히고 시도하는 편이다.',
    ],
  },
  {
    id: 2,
    title: '프롬프트(지시문) 설계력',
    subtitle: '원하는 결과를 얻기 위해 요청을 얼마나 구체적으로 설계하는가',
    questions: [
      '나는 AI에게 요청할 때 막연하게 묻지 않고, 구체적인 상황과 조건을 함께 제시하는 편이다.',
      '나는 결과물의 형식(분량, 어조, 구조 등)을 미리 지정해서 요청하는 편이다.',
      '나는 AI의 답변이 기대와 다를 때, 무엇이 부족했는지 파악해 요청을 다시 다듬는 편이다.',
      '나는 복잡한 업무를 요청할 때 한 번에 모든 것을 요구하기보다 단계를 나누어 요청하는 편이다.',
      '나는 같은 업무를 반복할 때 효과적이었던 요청 방식을 기억하거나 재사용하는 편이다.',
    ],
  },
  {
    id: 3,
    title: '문서·데이터 처리 활용',
    subtitle: '실제 파일(문서, 엑셀, 회의록 등)을 AI와 함께 다루는 역량',
    questions: [
      '나는 엑셀·PDF 등 업무 파일을 AI에 직접 올려 분석이나 요약을 요청하는 편이다.',
      '나는 숫자 데이터(수율, 납기, 실적 등)를 AI에게 맡겨 핵심 변화나 이상치를 파악하는 편이다.',
      '나는 같은 내용을 보고 대상(상위 보고용, 고객 대응용 등)에 따라 톤과 형식을 다르게 바꿔 활용하는 편이다.',
      '나는 여러 자료를 따로 보지 않고, AI를 통해 한 번에 통합·정리하는 편이다.',
      '나는 회의록이나 메모처럼 비정형 텍스트를 AI를 활용해 구조화된 문서로 바꾸는 편이다.',
    ],
  },
  {
    id: 4,
    title: '문제해결 사고 활용',
    subtitle: '현상의 원인을 구조적으로 파고들고 정리하는 데 AI를 활용하는가',
    questions: [
      '나는 문제가 생겼을 때 눈에 보이는 증상과 그 근본 원인을 구분해서 생각하는 편이다.',
      '나는 "왜 이런 일이 발생했는가"를 한 번이 아니라 여러 단계로 파고들어 따져보는 편이다.',
      '나는 원인이나 항목을 나열할 때, 겹치거나 빠진 부분이 없는지 점검하는 편이다.',
      '나는 복잡한 문제를 다룰 때 머릿속 생각에만 의존하지 않고 구조나 도식으로 정리하는 편이다.',
      '나는 AI를 활용해 원인 분석이나 해결 방안을 구조적으로 정리하는 편이다.',
    ],
  },
  {
    id: 5,
    title: '보고서·커뮤니케이션 작성력',
    subtitle: '결론 중심으로 명확하게 전달하는 글쓰기를 AI와 함께 실행하는가',
    questions: [
      '나는 보고서를 쓸 때 결론을 먼저 제시하고 근거를 뒤에 배치하는 방식을 의식적으로 사용하는 편이다.',
      '나는 보고서 작성 시 "그래서 무엇을 해야 하는가"가 분명히 드러나도록 마무리하는 편이다.',
      '나는 AI에게 초안 작성을 맡긴 뒤, 구조(결론-근거-세부)를 검토하고 다듬는 편이다.',
      '나는 보고서의 분량과 정보의 깊이를 읽는 대상에 맞게 조절하는 편이다.',
      '나는 AI가 작성한 글을 검토할 때, 핵심 메시지가 가장 먼저 읽히는지를 기준으로 점검하는 편이다.',
    ],
  },
  {
    id: 6,
    title: 'AI 심화 활용 (자동화·반복 업무 체계화)',
    subtitle: '일회성 대화를 넘어 반복 업무를 구조화·자동화하는 수준까지 실행하는가',
    questions: [
      '나는 매번 같은 내용을 반복 설명하지 않도록, AI에게 업무 배경이나 양식을 미리 등록한다.',
      '나는 반복되는 업무 양식(보고서, 분석 틀 등)을 한 번 만들어두고 다음 업무에서 재사용한다.',
      '나는 AI를 외부 자료나 도구(구글 드라이브, 메일, 협업 툴 등)와 연결해서 작업을 처리한다.',
      '나는 단순 대화형이 아닌 자동화된 방식(파일 자동 처리, 반복 작업 위임 등)을 직접 설정하거나 실행한다.',
      '나는 나만의 업무 노하우나 양식을 동료와 공유 가능한 형태(공용 템플릿, 표준 지침 등)로 만든다.',
    ],
  },
];

const RECOMMENDATIONS = {
  1: { title: 'AI 기초 활용 습관 만들기',
    detail: '업무 상황별로 AI를 어떤 용도로 쓸 수 있는지 정리해 보세요. ChatGPT·Claude 등 주요 도구를 직접 써보며 경험을 축적하는 것이 첫 단계입니다.' },
  2: { title: '프롬프트 설계 훈련',
    detail: '좋은 프롬프트의 핵심은 역할·맥락·형식·제약을 명확히 주는 것입니다. 자주 쓰는 업무 유형별로 프롬프트 템플릿을 만들어 두면 즉각적인 효과를 볼 수 있습니다.' },
  3: { title: '파일 기반 AI 작업 실습',
    detail: '실제 업무 파일(엑셀, PDF, 회의록)을 AI에 직접 올려 요약·분석을 연습하세요. "핵심 3가지를 정리해 줘"처럼 단순하게 시작하면 됩니다.' },
  4: { title: '5Why · MECE 구조화 사고 연습',
    detail: 'AI에게 "5Why 기법으로 원인을 분석해 줘"라고 요청하거나, 문제의 원인 후보를 MECE 관점으로 재분류해 달라고 해보세요.' },
  5: { title: '결론 중심 보고서 작성 연습',
    detail: '보고서 작성 시 "결론→근거→세부" 구조(BLUF)를 의식적으로 적용하세요. AI에게 "결론을 첫 문단에 배치해서 써줘"라고 지정하면 효과적입니다.' },
  6: { title: '업무 자동화 · 템플릿 체계화',
    detail: '반복 업무 패턴을 분류하고 각 패턴별로 AI 지시문 템플릿을 만들어 팀과 공유해 보세요. 커스텀 지침 기능을 활용하면 매번 설명을 반복할 필요가 없습니다.' },
};

/* ── Storage ── */
const Storage = {
  KEY: 'ai_diag_v1',
  get() {
    try { return JSON.parse(localStorage.getItem(this.KEY) || '{}'); } catch { return {}; }
  },
  saveSection(id, answers) {
    const all = this.get();
    all['s' + id] = answers;
    localStorage.setItem(this.KEY, JSON.stringify(all));
  },
  getSectionAnswers(id) { return this.get()['s' + id] || {}; },
  getAllAnswers() {
    const stored = this.get();
    const out = {};
    for (let i = 1; i <= 6; i++) {
      const sec = stored['s' + i] || {};
      for (let q = 1; q <= 5; q++) out[(i - 1) * 5 + q] = sec[q] || 0;
    }
    return out;
  },
  clear() { localStorage.removeItem(this.KEY); },
};

/* ── Navigation ── */
const Nav = {
  toIndex()     { window.location.href = 'index.html'; },
  toSection(id) { window.location.href = 'section.html?id=' + id; },
  toResult()    { window.location.href = 'result.html'; },
};

/* ── Utilities ── */
function getSectionParam() {
  const id = parseInt(new URLSearchParams(window.location.search).get('id'), 10);
  return (id >= 1 && id <= 6) ? id : 1;
}

function calcSectionScore(id) {
  const a = Storage.getSectionAnswers(id);
  return [1,2,3,4,5].reduce((s, q) => s + (a[q] || 0), 0);
}

function calcAllScores() {
  return SECTIONS.map(sec => ({ ...sec, score: calcSectionScore(sec.id) }));
}

function getLevelInfo(total) {
  if (total >= 120) return { label: 'AI 업무 파트너 수준',
    desc: 'AI를 업무 전반에 체계적으로 활용하고 있습니다. 고도화·자동화 스킬 설계에 집중하면 더욱 효과적입니다.' };
  if (total >= 90)  return { label: '발전 단계',
    desc: '기본 활용은 익숙하지만 구조화·반복 자동화는 아직 미흡합니다. 본 교육의 핵심 수혜 구간입니다.' };
  if (total >= 60)  return { label: '탐색 단계',
    desc: '단편적으로 활용하는 단계입니다. 프롬프트 설계와 5Why·MECE 사고 도구 학습을 우선하세요.' };
  return { label: '입문 단계',
    desc: 'AI 활용이 아직 생소한 단계입니다. 기초 도구 탐색부터 차근히 시작하면 빠르게 성장할 수 있습니다.' };
}
