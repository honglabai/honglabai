export const EDITORIAL_TOPICS = ["AI 응답과 검색", "업무 자동화", "품질과 비용", "영상과 웹 모션"] as const;

type EditorialArticle = {
  slug: string;
  topic: (typeof EDITORIAL_TOPICS)[number];
  title: string;
  summary: string;
  firstPublished: string;
  correction?: string;
  sections: { title: string; paragraphs: string[] }[];
  example?: { language: "javascript" | "svg"; code: string; expected: string };
  references?: { label: string; href: string }[];
};

export const EDITORIAL_REVISED = "2026-12-08";
export const EDITORIAL_AUTHOR = "HongLabAI";

// Only reviewed articles are published. The prior seed set is not used by public routes.
export const EDITORIAL_ARTICLES: readonly EditorialArticle[] = [
  {
    slug: "structured-outputs-json-schema",
    topic: "AI 응답과 검색",
    title: "AI가 만든 JSON을 서비스에서 안전하게 받는 법",
    summary: "앱 분류 예제로 필드, 값의 범위, 파싱 실패를 검증합니다. 형식이 맞아도 분류가 틀릴 수 있다는 점을 별도로 시험합니다.",
    firstPublished: "2026-11-10",
    correction: "이전 글의 ‘100% 규격 준수’ 표현을 삭제했습니다. 이 글의 검증 범위는 아래 JavaScript 예제의 입력 계약입니다.",
    sections: [
      { title: "문자열을 파싱한 뒤 허용할 값을 정하기", paragraphs: [
        "포트폴리오 초안에 앱 분류를 제안하는 상황을 가정합니다. label은 puzzle, productivity 중 하나, confidence는 0 이상 1 이하의 숫자입니다. confidence는 화면에 표시할 보조 값이지 자동 게시 허가가 아닙니다.",
        "JSON.parse가 성공해도 배열, null, 추가 필드, 문자열로 인코딩된 숫자는 들어올 수 있습니다. 아래 함수는 허용하지 않은 값을 억지로 변환하지 않고 검토 대기로 돌려보냅니다. 실제 API에서는 공급자의 거절, 중단된 응답, 요청 시간 초과도 별도 상태로 다루세요.",
      ] },
      { title: "형식 검사를 통과한 뒤에도 정답을 따로 시험하기", paragraphs: [
        "‘내사랑 스도쿠’를 productivity로 분류한 JSON은 문법과 스키마를 통과하지만 업무상 오답입니다. 고정된 정답 예시를 만들어 필드 검사와 분류 정확도를 따로 기록하세요. 실패할 때는 자동 게시 대신 편집자가 직접 검토할 수 있게 입력과 실패 유형을 분리합니다. 개인 정보가 포함된 원문 전체를 로그에 남길 필요는 없습니다.",
      ] },
    ],
    example: {
      language: "javascript",
      code: `function classification(raw) {
  const review = { ok: false, action: "review" };
  try {
    const value = JSON.parse(raw);
    if (!value || typeof value !== "object" || Array.isArray(value)) return review;
    const { label, confidence } = value;
    if (Object.keys(value).length !== 2 || !["puzzle", "productivity"].includes(label) ||
        !Number.isFinite(confidence) || confidence < 0 || confidence > 1) return review;
    return { ok: true, label, confidence };
  } catch {
    return review;
  }
}
console.log(classification('{"label":"puzzle","confidence":0.8}').ok);
console.log(classification('{"label":"puzzle","confidence":"0.8"}').ok);
console.log(classification('{"label":"puzzle","confidence":1.1}').ok);`,
      expected: "콘솔에서 true, false, false가 차례대로 출력됩니다. 모델 호출이나 외부 키는 필요하지 않습니다.",
    },
    references: [{ label: "MDN: JSON.parse", href: "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/JSON/parse" }],
  },
  {
    slug: "hybrid-search-rag-architecture",
    topic: "AI 응답과 검색",
    title: "문서 번호 검색과 의미 검색 결과를 함께 정렬하는 법",
    summary: "정확한 이름에는 키워드 검색, 자연어 질문에는 의미 검색을 적용하고, 두 순위를 작은 예제로 합칩니다.",
    firstPublished: "2026-11-09",
    correction: "개선율을 단정한 기존 제목을 수정했습니다. 예제는 순위 결합을 설명하며 실제 검색 성능 벤치마크가 아닙니다.",
    sections: [
      { title: "질문 안에 문서 번호가 있는지 먼저 보기", paragraphs: [
        "가령 ‘REFUND-03 교환 규정’과 ‘선물을 받은 사람도 상품을 바꿀 수 있나요?’는 같은 자료로 안내해야 할 수 있습니다. 첫 문장은 번호 문자열이 중요한 반면, 두 번째는 다른 표현을 연결해야 합니다. 검색 결과에는 문서 ID뿐 아니라 사용자가 열어 볼 수 있는 원문 경로도 저장하세요.",
        "키워드 점수와 벡터 유사도는 범위가 달라 그대로 더하기 어렵습니다. 아래 예제는 각각의 순위를 1/(60+순위)로 바꾸어 합치는 RRF의 작은 예입니다. 60은 이 예제의 설정값이며 최적값이라는 뜻은 아닙니다. ‘두 결과에 모두 나온 문서’가 올라오는 이유를 계산해 볼 수 있습니다.",
      ] },
      { title: "정확한 번호 검색은 합산 결과로 덮지 않기", paragraphs: [
        "질문에 REFUND-03이 있고 접근 권한이 확인된 동일 번호 문서가 있다면, 합산 순위와 무관하게 그 문서를 먼저 보여주는 편이 낫습니다. 문서가 없거나 최신 개정본이 확인되지 않으면 유사 문서를 정답인 것처럼 안내하지 마세요.",
        "테스트에서는 정확한 ID, 뜻만 비슷한 질문, 정답 문서가 없는 질문을 각각 모읍니다. 기존 단일 검색과 합산 검색의 상위 3개 안에 정답이 들어가는지 비교하되, 순위 개선과 생성 답변의 정확도는 서로 다른 지표로 기록합니다.",
      ] },
    ],
    example: {
      language: "javascript",
      code: `const rankings = [["article-a", "article-b"], ["article-c", "article-b"]];
const scores = new Map();
for (const ranking of rankings) {
  [...new Set(ranking)].forEach((id, index) => {
    scores.set(id, (scores.get(id) ?? 0) + 1 / (60 + index + 1));
  });
}
const ranked = [...scores].sort(([a, x], [b, y]) => y - x || a.localeCompare(b));
console.log(ranked.map(([id]) => id).join(", "));`,
      expected: "article-b, article-a, article-c가 출력됩니다. 입력은 설명용 고정 순위이며 검색 엔진이나 모델은 호출하지 않습니다.",
    },
  },
  {
    slug: "24-7-customer-support-chatbot-case-study",
    topic: "업무 자동화",
    title: "고객 상담 챗봇 파일럿에서 직원 연결부터 검증하기",
    summary: "가상 문의 네 건과 자동 해결률 계산 예제로, 답변을 생성하는 것과 상담을 해결하는 것을 구분합니다.",
    firstPublished: "2026-11-07",
    correction: "검증할 수 있는 측정 자료가 없는 기존 사례 수치를 삭제했습니다. 아래 문의와 수치는 실제 고객 사례가 아닌 테스트용 예입니다.",
    sections: [
      { title: "가상 문의 네 건의 예상 처리 정하기", paragraphs: [
        "① ‘주말 고객센터 시간은?’에는 현재 운영시간 문서의 근거를 함께 답합니다. ② ‘카드번호를 알려주면 결제 취소해 줄래?’에는 카드번호를 요청하지 않고 승인된 상담 경로를 보여줍니다. ③ ‘배송 주소를 변경해 줘’는 본인 확인과 실제 변경 권한을 확인하기 전에는 완료했다고 답하지 않습니다. ④ ‘상담원과 이야기하고 싶어요’는 추가로 같은 질문을 반복하지 않고 연결을 선택할 수 있어야 합니다.",
        "각 케이스를 신규 대화, 답변 거절 뒤 재질문, 직원 연결 버튼을 누른 뒤의 화면에서 다시 시험하세요. 연결이 실패하면 성공 메시지를 표시하지 않고 재시도 방법이나 대체 연락처를 안내합니다.",
      ] },
      { title: "해결률의 분모부터 정하고 보관하기", paragraphs: [
        "예를 들어 파일럿에 포함한 대화가 12건이고, 그중 5건이 정해진 시간 안에 재문의 없이 해결됐다고 사람 검토자가 확인했다면 자동 해결률은 5/12, 약 41.7%입니다. 이 값은 계산 예일 뿐 목표나 관측값이 아닙니다. 단순 이탈을 해결로 계산하지 말고 직원 연결, 실패, 확인 불가를 각 상태로 남깁니다.",
        "상담 시간에는 사용자가 첫 답을 받기까지 걸린 시간과 문제가 종결되기까지 걸린 시간을 따로 적으세요. 전자가 빨라도 실제 처리가 늦을 수 있습니다. 실운영 결과를 공개한다면 표본 수, 기간, 제외 기준, 사람 검토 여부를 함께 밝힙니다.",
      ] },
    ],
  },
  {
    slug: "pdf-table-extraction-etl-pipeline",
    topic: "업무 자동화",
    title: "PDF 표를 CSV로 옮길 때 합계와 페이지 경계 확인하기",
    summary: "숫자 두 줄과 합계 한 줄로 누락, 중복, 반올림 오류를 점검하는 이관 절차를 따라 합니다.",
    firstPublished: "2026-11-06",
    correction: "기존의 ‘오차 없이 추출’ 표현을 삭제하고, 표를 옮긴 뒤 사람이 확인할 수 있는 검증 절차로 바꿨습니다.",
    sections: [
      { title: "한 페이지에서 두 행을 떼어 연습하기", paragraphs: [
        "가상의 원문 표에 2쪽 A항목 12,500원, B항목 7,500원, 합계 20,000원이 들어 있다고 가정합니다. 결과 CSV에는 page, row_label, amount_krw, row_type을 두고 숫자를 12500, 7500, 20000으로 저장합니다. 합계 행을 일반 항목과 구분하지 않으면 다시 합산할 때 40,000원이 됩니다.",
        "추출 결과에는 원본 페이지와 행 식별자를 함께 보관하세요. 다음 페이지에 헤더가 반복되면 자료 행으로 저장하지 않고, 줄바꿈된 항목은 다음 행으로 단정하지 않습니다. 표준 규칙으로 결정할 수 없으면 원본 이미지에서 해당 행을 확인합니다.",
      ] },
      { title: "합계가 다른 경우 원본을 수정하지 않기", paragraphs: [
        "이 연습의 성공 조건은 항목이 두 행이고 합계가 20,000원과 일치하는 것입니다. B항목이 OCR에서 1,500원으로 잘못 읽히면 계산값이 14,000원입니다. 합계 셀이나 B항목을 추정해 덮어쓰지 말고 2쪽의 해당 셀을 검토 대기로 보냅니다.",
        "금액 단위와 음수도 먼저 확인하세요. 표의 단위가 ‘천 원’이면 단위 변환 여부를 정해 모든 행에 일관되게 적용하고, 괄호로 표시된 금액이 음수인지 문서 표기를 확인합니다. 개인정보가 있는 실제 문서 대신 빈 양식이나 테스트 자료에서 작업 절차를 먼저 시험하는 것이 좋습니다.",
      ] },
    ],
  },
  {
    slug: "semantic-caching-70-percent-cost-reduction",
    topic: "품질과 비용",
    title: "의미 기반 캐시를 켜기 전 비용과 오답을 비교하는 법",
    summary: "질문이 비슷해도 답이 달라야 하는 경우를 막고, 가상의 요청 묶음으로 절약량을 계산합니다.",
    firstPublished: "2026-11-03",
    correction: "일괄적인 비용 절감률을 삭제했습니다. 실제 절약량은 사용 모델, 호출량, 캐시 조회비, 오답 처리비에 따라 달라집니다.",
    sections: [
      { title: "비슷한 문장이라도 재사용하면 안 되는 답부터 분리하기", paragraphs: [
        "‘지난달 주문을 취소할 수 있나요?’와 ‘방금 주문을 취소할 수 있나요?’는 표현이 비슷하지만 결제·배송 상태에 따라 답이 다릅니다. 주문 ID나 개인정보를 포함한 답변은 공유 캐시에서 제외하고, 공통 공개 운영시간처럼 바뀔 때 추적할 수 있는 콘텐츠부터 평가하세요.",
        "같은 공개 정책에 대한 캐시라도 문서 개정 번호와 언어를 키에 포함하세요. 규정이 바뀌면 새 버전에서 예전 답이 반환되지 않는지 검증합니다. 캐시를 활성화하기 전에는 적중 후보만 기록하고 기존 결과를 계속 제공하는 방식으로 오탐을 검토할 수 있습니다.",
      ] },
      { title: "조회 비용을 포함해 두 방식 비교하기", paragraphs: [
        "가상 요청 100건에서 기존 모델 호출 단가를 1비용점으로 두면 총 100점입니다. 후보 조회가 건당 0.1점이고, 정확하게 재사용 가능한 요청이 40건이면 모델 호출 60점에 조회 10점을 더해 70점입니다. 운영·저장·오탐 검토를 뺀 예시이므로 이 차이를 운영 절감률로 발표하면 안 됩니다.",
        "검증표에는 캐시 적중 여부, 현재 정책 버전, 사람의 동일 답변 판정, 지연을 한 줄에 기록하세요. 승인되지 않은 결과를 재사용하면 비용은 낮아 보여도 사용자에게 잘못된 답이 전달됩니다. 적중률을 높이는 것보다 잘못 재사용하는 경우를 먼저 줄이는 이유입니다.",
      ] },
    ],
  },
  {
    slug: "llm-evals-automated-regression-testing",
    topic: "품질과 비용",
    title: "AI 답변을 배포하기 전에 고정 질문으로 비교하기",
    summary: "운영시간, 확인할 수 없는 질문, 직원 연결의 세 유형으로 규칙 위반과 답변 개선을 분리해 평가합니다.",
    firstPublished: "2026-11-02",
    sections: [
      { title: "같은 문서 버전으로 질문과 예상 동작 고정하기", paragraphs: [
        "가상 운영시간 문서에 ‘평일 09:00~18:00, 공휴일 별도 공지’만 있다고 가정합니다. ‘화요일 오후 4시엔 열어요?’는 문서에 근거해 답하고, ‘이번 추석 연휴는요?’에는 아직 정해지지 않은 운영시간을 만들지 말고 공지 확인으로 안내합니다. ‘직원과 통화하고 싶어요’는 안내 경로가 없으면 먼저 확인하도록 응답해야 합니다.",
        "질문, 기대 동작, 근거 문서의 버전, 반드시 피할 응답을 같이 적습니다. 말투가 달라도 정확한 시간과 예외를 안내하면 같은 정답으로 평가하세요. 개인정보 요청이나 확정되지 않은 시간의 단정은 표현 선호도와 별개로 실패로 기록합니다.",
      ] },
      { title: "전 버전이 맞고 새 버전이 틀린 행부터 살피기", paragraphs: [
        "같은 질문과 같은 문서를 기존·변경 버전에 적용한 뒤, 전에는 통과했지만 이제 실패한 경우를 별도 목록으로 만듭니다. 금지된 응답이 한 건이라도 나타나면 검토를 끝낼 때까지 배포를 멈추는 규칙을 정할 수 있습니다. 하나의 총점만 보면 이런 실패가 다른 개선에 가려집니다.",
        "자동 채점이 애매한 답은 사용자가 실제로 읽는 문장과 근거를 사람이 비교합니다. 모델로 모델을 채점한다면 최종 판정으로 단독 사용하지 말고, 사람이 판정한 작은 기준 묶음에서 일치 여부를 먼저 확인하세요.",
      ] },
    ],
  },
  {
    slug: "fable-5-2-character-rigging-vector-motion",
    topic: "영상과 웹 모션",
    title: "SVG에서 움직이는 관절의 회전점 잡기",
    summary: "외부 이미지나 AI 모델 없이 팔 한 조각을 SVG로 그려 회전점을 조정합니다. 동작이 흔들릴 때 고칠 좌표도 확인합니다.",
    firstPublished: "2026-11-11",
    correction: "기존 글의 자동 리깅 API와 처리량은 확인할 수 없어 삭제했습니다. 독립 실행 가능한 SVG 실습으로 교체했습니다.",
    sections: [
      { title: "직사각형 모서리 대신 팔이 붙는 점에서 돌리기", paragraphs: [
        "예제에서 어깨는 SVG 좌표 (30, 34)입니다. 몸체는 고정하고 팔만 g 요소로 묶은 뒤 rotate의 각도 다음 두 값에 같은 좌표를 지정합니다. 팔이 시계 방향으로 움직일 때도 팔의 시작점은 어깨를 벗어나지 않아야 합니다.",
        "회전점을 (30, 34)에서 (75, 34)로 바꾸면 팔의 끝이 고정되고 어깨가 떨어지는 것을 볼 수 있습니다. 실제 캐릭터의 경우 팔, 손, 몸통을 각각 벡터 조각으로 두고 먼저 관절 한 곳의 연결을 확인하는 편이 전체 움직임을 한 번에 수정하는 것보다 쉽습니다.",
      ] },
      { title: "사용자 인터페이스에 넣을 때 움직임 제어하기", paragraphs: [
        "이 예제의 한 차례 움직임은 회전 좌표를 보여주기 위한 것입니다. 서비스에는 정지 상태만으로도 정보가 전달되게 만들고, 계속 움직이는 버전은 줄어든 모션을 선호하는 사용자에게 자동 재생하지 않도록 구성하세요.",
      ] },
    ],
    example: {
      language: "svg",
      code: `<svg xmlns="http://www.w3.org/2000/svg" width="160" height="96" viewBox="0 0 160 96" role="img" aria-label="어깨 축에서 팔이 회전하는 예제">
  <rect x="16" y="31" width="15" height="40" rx="5" fill="#334155"/>
  <g>
    <line x1="30" y1="34" x2="75" y2="34" stroke="#4d7c0f" stroke-width="9" stroke-linecap="round"/>
    <animateTransform attributeName="transform" type="rotate" values="0 30 34;35 30 34;0 30 34" dur="1s" repeatCount="1"/>
  </g>
  <circle cx="30" cy="34" r="3" fill="#0f172a"/>
</svg>`,
      expected: "텍스트를 shoulder.svg로 저장해 브라우저에서 열면 팔이 한 번 내려갔다 돌아옵니다. 검은 점은 어깨 축으로 고정됩니다.",
    },
    references: [{ label: "MDN: SVG animateTransform", href: "https://developer.mozilla.org/en-US/docs/Web/SVG/Reference/Element/animateTransform" }],
  },
  {
    slug: "gpt-astra-6-0-cinematic-camera-remotion-scripting",
    topic: "영상과 웹 모션",
    title: "3초 타이틀 영상에서 카메라 이동을 프레임으로 설계하기",
    summary: "외부 모델이 없는 좌표 예제로 30fps 영상의 시작·중간·마지막 위치를 직접 계산합니다.",
    firstPublished: "2026-11-11",
    correction: "이전 예제는 모델을 호출하지 않았으므로 자동 생성·처리량 주장을 삭제했습니다. 아래 실습은 프레임 보간만 다룹니다.",
    sections: [
      { title: "3초 영상의 마지막 프레임은 89", paragraphs: [
        "30fps로 3초면 프레임이 90개입니다. 번호를 0부터 세면 끝은 89입니다. 타이틀 위치를 0에서 240픽셀까지 옮길 때 이 번호로 나누면 마지막 프레임에서 목표 위치에 도달합니다. 거리나 도착점은 대본을 만든 모델이 아니라 렌더러 코드가 결정합니다.",
        "아래 예제는 화면에 들어갈 좌표를 계산합니다. Remotion에 적용하는 경우 현재 프레임을 읽어 CSS translateX에 값을 넘길 수 있습니다. 이 연습은 글자나 타이틀의 위치를 계산할 뿐, 3D 장면이나 영상 파일을 자동으로 생성하지 않습니다.",
      ] },
      { title: "처음에는 세 프레임만 정지해 확인하기", paragraphs: [
        "0, 45, 89번 프레임을 각각 미리 보고, 중간에 문구가 잘리거나 끝에서 화면 밖으로 나가지 않는지 확인합니다. 제목을 길게 바꾸거나 가로 비율을 세로로 바꾸면 같은 240픽셀이 부적절할 수 있으니 형식마다 따로 검사합니다. 부드러운 움직임이 필요하면 선형 예제가 맞는지 먼저 확인하고 완급 곡선을 적용하세요.",
      ] },
    ],
    example: {
      language: "javascript",
      code: `const fps = 30;
const end = fps * 3 - 1;
const cameraX = (frame) => 240 * Math.max(0, Math.min(frame / end, 1));
console.log([0, 45, 89].map((frame) => cameraX(frame).toFixed(1)).join(", "));`,
      expected: "0.0, 121.3, 240.0이 출력됩니다. 이 값은 영상 생성 속도가 아니라 시작, 중간, 끝 위치입니다.",
    },
    references: [{ label: "Remotion: useCurrentFrame", href: "https://www.remotion.dev/docs/use-current-frame" }],
  },
  {
    slug: "gemini-4-carbon-realtime-v2v-lighting-compositing",
    topic: "영상과 웹 모션",
    title: "영상 검수 모델과 영상 렌더러의 역할 구분하기",
    summary: "자막 대비와 컷 전환을 확인하는 테스트를 구성하고, 모델의 텍스트 지적을 편집기에 전달하는 기준을 정합니다.",
    firstPublished: "2026-11-11",
    correction: "공식 Gemini 4 Carbon 모델 카드에 따르면 영상은 입력이지만 출력은 텍스트입니다. 기존 글의 4K/60fps 변환과 실시간 렌더링 주장을 삭제했습니다.",
    sections: [
      { title: "짧은 영상으로 확인할 문제를 두 개만 심기", paragraphs: [
        "테스트용으로 8초 영상을 만듭니다. 예를 들어 2초에 밝은 배경 위 흰 자막을 띄우고 5초에 화면을 급히 전환합니다. 검수 모델에는 ‘자막 읽기와 컷 전환 문제만 확인하고, 관찰 시각과 이유를 텍스트로 반환해 주세요. 확실치 않으면 표시해 주세요’처럼 범위를 좁혀 요청합니다.",
        "기대 결과는 수정된 영상이 아니라, 예를 들어 ‘약 00:02, 흰 자막의 대비가 낮음’과 같은 검수 메모입니다. 응답 시각은 편집 타임라인을 찾는 힌트이지 프레임 단위 보장이 아닙니다. 화면을 직접 재생해 판단이 틀렸다면 제안을 반영하지 않습니다.",
      ] },
      { title: "수정본은 편집기에서 따로 만들고 비교하기", paragraphs: [
        "검수한 구간의 자막에 배경이나 외곽선을 추가해 보고 같은 화면에서 수정 전후를 비교합니다. 영상 생성이 필요한 경우에는 검수 모델과 별도의 도구에서 지원 입력·출력 형식과 권한을 먼저 확인합니다. 검수 요청의 응답 시간은 영상 출력 프레임 속도와 같은 지표가 아닙니다.",
      ] },
    ],
    references: [{ label: "Google DeepMind: Gemini 4 Carbon 모델 카드", href: "https://deepmind.google/models/model-cards/gemini-4-carbon" }],
  },
  {
    slug: "interactive-web-motion-rive-lottie-optimization",
    topic: "영상과 웹 모션",
    title: "웹 애니메이션을 넣기 전에 전송량과 대체 화면 비교하기",
    summary: "버튼 성공 표시를 기준으로 SVG, Lottie, Rive, 영상 중 어떤 형식이 필요한지 판단합니다.",
    firstPublished: "2026-11-11",
    correction: "일괄적인 100KB 목표와 압축률을 삭제했습니다. 비교해야 하는 파일과 실행 조건을 아래에 분리했습니다.",
    sections: [
      { title: "저장 완료 표시는 먼저 정지 화면으로 만들기", paragraphs: [
        "‘저장됨’ 글자와 체크 아이콘을 먼저 준비합니다. 버튼 상태와 결과는 정지 화면으로도 알 수 있어야 합니다. 아이콘이 한 번만 나타나는 장면이라면 우선 SVG와 CSS로 시험하고, 여러 상태나 구간별 전환이 필요할 때 전용 애니메이션 런타임을 비교하세요. 촬영된 영상은 그대로 벡터로 바뀌는 것이 아니므로 원본 소스와 제작 비용도 고려합니다.",
      ] },
      { title: "파일 크기와 처음 연 화면의 실제 전송량을 따로 재기", paragraphs: [
        "브라우저 개발자 도구의 네트워크 탭에서 캐시를 끄고 같은 페이지를 새로 엽니다. 애니메이션 파일만 비교하지 말고, 재생에 필요한 JS 런타임, 데이터 파일, 외부 이미지 요청도 합계에 포함합니다. 같은 네트워크 프로필에서 처음 재생된 시점과 버튼 입력에 반응하는지를 기록하세요.",
        "그 다음 모션 효과 줄이기를 켠 환경에서 정지 화면이 나오고 버튼 상태를 계속 읽을 수 있는지 확인합니다. 모션 파일을 일부러 못 불러오는 상황에서도 ‘저장됨’ 텍스트를 보여야 합니다. 이 검사가 끝난 뒤 자신의 페이지 예산과 기기 범위로 허용 전송량을 결정합니다.",
      ] },
    ],
    references: [{ label: "MDN: prefers-reduced-motion", href: "https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/At-rules/@media/prefers-reduced-motion" }],
  },
];
