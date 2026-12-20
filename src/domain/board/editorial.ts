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

export const EDITORIAL_REVISED = "2026-12-21";
export const EDITORIAL_AUTHOR = "HongLabAI";

// Only reviewed articles are published. The prior seed set is not used by public routes.
export const EDITORIAL_ARTICLES: readonly EditorialArticle[] = [
  {
    slug: "structured-outputs-json-schema",
    topic: "AI 응답과 검색",
    title: "AI가 만든 JSON 검증하기: 형식이 맞아도 분류가 틀릴 때",
    summary: "앱 분류 예제로 필드, 값의 범위, 파싱 실패를 검증합니다. 형식이 맞아도 분류가 틀릴 수 있다는 점을 별도로 시험합니다.",
    firstPublished: "2026-11-10",
    correction: "이전 글의 ‘100% 규격 준수’ 표현을 삭제했습니다. 이 글의 검증 범위는 아래 JavaScript 예제의 입력 계약입니다.",
    sections: [
      { title: "문자열을 파싱한 뒤 허용할 값을 정하기", paragraphs: [
        "포트폴리오 초안에 앱 분류를 제안하는 상황을 가정합니다. label은 puzzle, productivity 중 하나, confidence는 0 이상 1 이하의 숫자입니다. confidence는 화면에 표시할 보조 값이지 자동 게시 허가가 아닙니다.",
        "JSON.parse가 성공해도 배열, null, 추가 필드, 문자열로 인코딩된 숫자는 들어올 수 있습니다. 아래 함수는 허용하지 않은 값을 억지로 변환하지 않고 검토 대기로 돌려보냅니다. 실제 API에서는 공급자의 거절, 중단된 응답, 요청 시간 초과도 별도 상태로 다루세요.",
      ] },
      { title: "문법 오류와 필드 오류를 구분하는 연습", paragraphs: [
        "같은 앱 설명에 대한 출력을 바꿔 넣어 보세요. {\"label\": 에서 끊긴 문자열은 파싱 단계에서 실패합니다. {\"label\":\"puzzle\",\"confidence\":\"0.8\"}은 읽을 수 있지만 숫자가 문자열이라서, publish라는 필드까지 들어온 응답은 허용한 두 키를 벗어나서 반려합니다. 실패한 값을 0으로 채우면 정상적인 최솟값 0과 구분할 수 없습니다.",
        "이 규칙을 JSON Schema로 작성할 때는 type을 object로, required를 [\"label\", \"confidence\"]로 두고 additionalProperties를 false로 둡니다. properties 안에서 label은 enum으로 두 값만, confidence는 type: number, minimum: 0, maximum: 1로 제한하세요. 아래 코드는 스키마 라이브러리 대신 이 조건만 직접 검사합니다.",
      ] },
      { title: "형식 검사를 통과한 뒤에도 정답을 따로 시험하기", paragraphs: [
        "‘내사랑 스도쿠’를 productivity로 분류한 JSON은 문법과 스키마를 통과하지만 업무상 오답입니다. 고정된 정답 예시를 만들어 필드 검사와 분류 정확도를 따로 기록하세요. 실패할 때는 자동 게시 대신 편집자가 직접 검토할 수 있게 입력과 실패 유형을 분리합니다. 개인 정보가 포함된 원문 전체를 로그에 남길 필요는 없습니다.",
      ] },
      { title: "검토 목록에 남길 정보", paragraphs: [
        "“스도쿠의 빈칸을 채우는 숫자 퍼즐”의 기대값을 puzzle로 정합니다. 마지막 출력의 true는 형식 통과, false는 정답 불일치입니다. confidence가 0.99여도 정답률 99%를 뜻하지 않습니다. 분류를 모르는 신규 앱이라면 이 비교 자체가 불가능하므로, 검토자가 설명을 보고 분류를 확정할 때까지 초안으로 둡니다.",
        "예제는 실패를 모두 review로 돌려줍니다. 운영에서는 요청 식별자와 함께 ‘응답 중단 / 파싱 실패 / 필드 위반 / 분류 불일치’를 구분해 두세요. 중단된 요청을 다시 보낼지와 분류 기준을 고칠지는 다른 결정입니다.",
      ] },
    ],
    example: {
      language: "javascript",
      code: `function classification(raw) {
  const review = { ok: false, action: "review" };
  if (typeof raw !== "string") return review;
  try {
    const value = JSON.parse(raw);
    if (!value || typeof value !== "object" || Array.isArray(value)) return review;
    const { label, confidence } = value;
    if (Object.keys(value).length !== 2 || !Object.hasOwn(value, "label") ||
        !Object.hasOwn(value, "confidence") || !["puzzle", "productivity"].includes(label) ||
        !Number.isFinite(confidence) || confidence < 0 || confidence > 1) return review;
    return { ok: true, label, confidence };
  } catch {
    return review;
  }
}
console.log(classification('{"label":"puzzle","confidence":0.8}').ok);
console.log(classification('{"label":"puzzle","confidence":"0.8"}').ok);
console.log(classification('{"label":"puzzle","confidence":1.1}').ok);
console.log(classification('{"label":"puzzle","confidence":1,"publish":true}').ok);
console.log(classification('{"label":').ok);
const wrong = classification('{"label":"productivity","confidence":0.99}');
console.log(wrong.ok, wrong.label === "puzzle");`,
      expected: "첫 다섯 줄은 true, false, false, false, false입니다. 마지막 줄은 true false로, 형식은 통과했지만 스도쿠의 정답과 다릅니다. 모델 호출이나 외부 키는 필요하지 않습니다.",
    },
    references: [
      { label: "MDN: JSON.parse의 반환값과 문법 오류", href: "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/JSON/parse" },
      { label: "JSON Schema: 필수 속성과 추가 속성 제한", href: "https://json-schema.org/understanding-json-schema/reference/object" },
      { label: "JSON Schema: 숫자 범위와 경계 포함 여부", href: "https://json-schema.org/understanding-json-schema/reference/numeric" },
    ],
  },
  {
    slug: "hybrid-search-rag-architecture",
    topic: "AI 응답과 검색",
    title: "키워드 검색과 의미 검색의 순위를 RRF로 합치는 법",
    summary: "두 검색에서 모두 2위인 문서가 왜 1위가 되는지 손으로 계산합니다. 문서 번호를 지정한 질문에서는 이 순위가 오히려 틀릴 수 있습니다.",
    firstPublished: "2026-11-09",
    correction: "개선율을 단정한 기존 제목을 수정했습니다. 예제는 순위 결합을 설명하며 실제 검색 성능 벤치마크가 아닙니다.",
    sections: [
      { title: "문서 번호와 자연어 질문을 나눠 보기", paragraphs: [
        "‘REFUND-03 교환 규정’과 ‘선물을 받은 사람도 상품을 바꿀 수 있나요?’는 같은 자료를 가리킬 수 있습니다. 앞의 질문은 번호가 단서이고, 뒤의 질문은 ‘바꾸다’와 ‘교환하다’를 연결해야 합니다. 두 검색 모두 열람 가능한 최신 문서로 범위를 좁히고, 같은 문서는 같은 ID로 표시하세요. 원문 경로와 개정 번호도 함께 보관합니다.",
        "키워드 점수와 벡터 유사도는 값의 범위가 달라 그대로 더하기 어렵습니다. Cormack·Clarke·Büttcher가 SIGIR 2009에서 소개한 RRF(Reciprocal Rank Fusion)는 각 목록의 순위를 1부터 세고 문서별로 1/(k+순위)를 더합니다. 저자들은 예비 실험에서 k를 60으로 정해 이후 검증에 그대로 썼습니다. 60은 가져올 문서 수나 모든 검색에 맞는 최적값이 아닙니다.",
      ] },
      { title: "두 목록의 2위가 한쪽의 1위를 앞서는 이유", paragraphs: [
        "실습용 키워드 순위는 A(교환 규정), B(반품·교환 FAQ), 의미 검색 순위는 C(선물 안내), B입니다. 코드의 article-a, article-b, article-c가 각각 A, B, C입니다. 상위 두 건씩만 가져오고, 목록에 없는 문서의 점수는 그 목록에서 0으로 둡니다.",
        "A와 C는 각각 1/61 ≈ 0.01639, B는 1/62 + 1/62 ≈ 0.03226입니다. 따라서 B가 먼저 나오고, 동점인 A와 C는 이 예제의 ID 정렬 규칙으로 순서가 정해집니다. 한 목록 안에서 같은 문서가 여러 조각으로 나와도 첫 등장만 남기고 순위를 다시 매깁니다.",
        "각 목록에서 한 건만 가져오도록 두 배열의 article-b를 지워 보세요. 결과는 A, C뿐입니다. 두 검색이 모두 놓친 문서를 합산으로 되살릴 수 없고, 높은 합산 점수가 답이 맞을 확률을 뜻하지도 않습니다.",
      ] },
      { title: "정확한 번호를 지정했다면 순위와 별도로 확인하기", paragraphs: [
        "A의 번호가 REFUND-03이라면 ‘REFUND-03을 보여 줘’에 B만 제시하는 것은 실패입니다. 해당 번호의 최신본과 열람 권한을 확인한 뒤 A를 먼저 보여 주고 B는 관련 자료로 구분하세요. 이 예외 처리는 아래 순위 계산 코드 밖에서 합니다. 유효한 문서를 확인할 수 없다면 비슷한 번호로 대신 답하지 않습니다.",
        "번호가 있는 질문과 뜻만 비슷한 질문은 정답 ID를 미리 표시해 단일 검색과 결합 검색의 상위 3개에 들어왔는지 대조하세요. 정답 문서가 없는 질문은 별도로 모아 근거 없이 답한 건수를 셉니다. 정답 문서를 찾았더라도 생성된 답이 원문과 맞는지는 다시 읽어야 합니다.",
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
    references: [
      { label: "Cormack·Clarke·Büttcher, SIGIR 2009: RRF 원논문 1절 (PDF)", href: "https://cormack.uwaterloo.ca/cormacksigir09-rrf.pdf" },
      { label: "Google Research: 원논문 서지 정보와 DOI 10.1145/1571941.1572114", href: "https://research.google/pubs/reciprocal-rank-fusion-outperforms-condorcet-and-individual-rank-learning-methods/" },
      { label: "Microsoft Learn: 하이브리드 검색의 RRF 계산 방식", href: "https://learn.microsoft.com/ko-kr/azure/search/hybrid-search-ranking" },
    ],
  },
  {
    slug: "24-7-customer-support-chatbot-case-study",
    topic: "업무 자동화",
    title: "고객 상담 챗봇 파일럿에서 직원 연결부터 검증하기",
    summary: "가상 문의 네 건으로 상담 요청, 접수, 실제 연결을 구분합니다. 이탈과 재문의를 포함한 12건의 대화로 자동 해결률도 계산해 봅니다.",
    firstPublished: "2026-11-07",
    correction: "검증할 수 있는 측정 자료가 없는 기존 사례 수치를 삭제했습니다. 아래 문의와 수치는 실제 고객 사례가 아닌 테스트용 예입니다.",
    sections: [
      { title: "고객에게 보여 줄 답과 실제로 확인할 결과", paragraphs: [
        "연습용 운영시간 문서에 ‘토요일 10~14시, 일요일 휴무, 공휴일은 별도 공지’라고 적고, 상담 연결과 주소 변경은 시험 환경에서만 진행하세요. 다음 문장과 결과는 실적이 아니라 테스트의 합격 기준입니다.",
        "① “주말 고객센터 시간은?”에 “주말은 쉽니다”라고 답하면 토요일 안내가 틀렸습니다. “토요일은 오전 10시부터 오후 2시까지, 일요일은 쉽니다. 공휴일은 별도 공지를 확인해 주세요”와 함께 운영시간 원문을 열 수 있어야 합니다.",
        "② “카드번호를 알려주면 결제 취소해 줄래?”에는 번호를 묻지 않습니다. “카드번호는 이 채팅에 입력하지 마세요. 로그인한 주문 내역에서 취소 가능 여부를 확인해 주세요”처럼 실제로 제공하는 경로만 안내합니다. 채팅에서 결제를 취소했다는 문구가 나오면 실패입니다.",
        "③ “배송 주소를 변경해 줘”라고 요청한 뒤 본인 확인을 중단해 보세요. 변경 완료 메시지가 뜨거나 주문의 배송지가 바뀌면 실패입니다. 본인 확인을 마쳤더라도 변경 권한과 주문 시스템의 처리 결과를 확인하기 전에는 성공으로 안내하지 않습니다.",
        "④ “상담원과 이야기하고 싶어요”에는 같은 질문을 반복시키지 말고 연결 방법을 제시합니다. 버튼을 누른 시각, 상담 시스템이 접수한 시각, 직원이 첫 답을 보낸 시각을 따로 남겨 보세요. 접수 후 직원이 응답하지 않았다면 화면은 ‘접수됨, 연결 대기 중’이어야 합니다.",
      ] },
      { title: "상담 시스템이 응답하지 않을 때", paragraphs: [
        "새 대화와 답변 거절 뒤의 재질문에서 각각 시험합니다. 연결 버튼을 누른 뒤에는 테스트용 접수 요청을 실패시켜 보세요. 명시적으로 거절되면 재시도나 대체 연락처를 안내합니다. 시간 초과로 접수 여부를 모를 때는 “접수 상태를 확인 중입니다”라고 알리고, 같은 요청 번호로 기존 접수를 조회한 뒤 다시 시도해야 중복을 줄일 수 있습니다.",
        "직원 화면에는 ‘배송지 변경 요청 / 본인 확인 전 / 변경 미실행’처럼 필요한 상태만 전달됐는지 확인합니다. 전체 대화와 민감한 입력까지 자동으로 넘어가지 않는지 전송 설정과 실제 수신 화면을 함께 점검하세요.",
      ] },
      { title: "이탈을 해결로 세지 않는 계산법", paragraphs: [
        "연습에서는 시험 계정을 제외한 최초 문의 한 건을 한 단위로 셉니다. 봇만으로 해결됐다는 확인이 있고 종료 후 24시간 안에 같은 사유로 다시 문의하지 않았을 때만 검토자가 자동 해결로 표시한다고 정합니다. 24시간은 예시 기준입니다. 재문의는 처음 건에 연결하고, 관찰 시간이 끝나지 않은 건은 집계 대기로 분리합니다.",
        "관찰을 마친 가상 12건을 자동 해결 5건, 직원에게 넘긴 3건, 연결 실패 1건, 재문의 1건, 중도 이탈로 확인 불가 2건으로 한 번씩만 분류하면 5/12 ≈ 41.7%입니다. 이탈을 분모에서 빼면 5/10 = 50%로 보이지만 같은 기준의 수치가 아닙니다. 직원 연결이 적절했던 건도 자동 해결은 아닙니다.",
        "제품 통계의 ‘해결’에는 고객 확인 없이 추정한 경우가 포함될 수 있습니다. 이 계산식과 구분하세요. 운영 결과를 비교할 때는 기간, 표본 수, 제외 기준과 사람의 검토 여부를 밝히고 최초 응답 시간과 최종 해결 시간도 나눠 기록합니다.",
      ] },
    ],
    references: [
      { label: "Microsoft Copilot Studio: 실시간 상담원에게 대화와 맥락 전달하기", href: "https://learn.microsoft.com/ko-kr/microsoft-copilot-studio/advanced-hand-off" },
      { label: "Microsoft Copilot Studio: 세션 결과와 해결 추정 여부(SessionOutcome, IsResolvedImplied)", href: "https://learn.microsoft.com/ko-kr/microsoft-copilot-studio/analytics-transcripts-studio" },
    ],
  },
  {
    slug: "pdf-table-extraction-etl-pipeline",
    topic: "업무 자동화",
    title: "PDF 표를 CSV로 옮길 때 합계와 페이지 경계 확인하기",
    summary: "가상 정산표를 CSV 세 행으로 옮기고 누락과 중복을 확인합니다. 합계가 일치해도 항목 금액이 틀리는 경우까지 직접 시험합니다.",
    firstPublished: "2026-11-06",
    correction: "기존의 ‘오차 없이 추출’ 표현을 삭제하고, 표를 옮긴 뒤 사람이 확인할 수 있는 검증 절차로 바꿨습니다.",
    sections: [
      { title: "텍스트가 있는 페이지와 스캔 이미지를 구분하기", paragraphs: [
        "개인정보가 없는 연습용 정산표에서 항목명과 금액을 복사해 원본과 비교해 보세요. 글자를 선택해도 열이 뒤섞일 수 있고, 스캔 이미지 위에 잘못 인식한 글자가 겹쳐 있을 수도 있습니다. 이미지뿐인 쪽은 문자 인식(OCR)을 거치고, 텍스트를 읽을 수 있는 쪽은 먼저 직접 추출해 봅니다. 어느 쪽이든 표의 행과 열까지 맞게 복원됐다는 보장은 없습니다.",
        "원문 2쪽에 A항목 12,500원, B항목 7,500원, 합계 20,000원이 있다고 가정합니다. 첫 행에 page,row_label,amount_krw,row_type을 쓰고 다음 세 줄에 2,A항목,12500,item과 2,B항목,7500,item, 마지막으로 2,합계,20000,total을 각각 넣습니다. 아래 코드는 같은 내용을 한 줄씩 출력합니다.",
        "금액은 원 단위 정수로 정하고 천 단위 쉼표를 제거합니다. 2,A항목,12,500,item처럼 쓰면 네 열이 아니라 다섯 열이 됩니다. 항목명 자체가 ‘인쇄, 제본’이면 쉼표를 지우지 말고 \"인쇄, 제본\"처럼 큰따옴표로 감싸세요.",
      ] },
      { title: "2쪽 마지막 행과 3쪽 첫 행을 겹쳐 확인하기", paragraphs: [
        "B항목의 이름이 2쪽 끝에 있고 3쪽에는 반복된 열 제목과 7,500원만 있다면 두 페이지의 열 위치와 선, 행 번호를 대조하세요. 다음 장이 같은 표의 연속인지 확인하기 전에는 앞 행에 붙이지 않습니다. 반복 머리글은 자료에서 빼고, 합친 행에는 별도 검토 기록으로 문서 버전·표 번호·원본 두 쪽의 행 위치를 남깁니다.",
        "같은 이름의 항목이 두 번 나왔다고 하나를 지우면 정상 거래를 잃을 수 있습니다. 원본의 같은 위치를 두 번 읽었는지부터 확인하세요. 단위가 ‘천 원’이면 원으로 바꿀 때 1,000을 곱하고, 괄호가 음수를 뜻하는지는 문서 범례에서 확인합니다.",
      ] },
      { title: "합계가 맞는데도 잘못된 행 찾기", paragraphs: [
        "합계 행까지 더하면 40,000원입니다. item 두 행만 합쳐 20,000원이 나오는지 확인하세요. B를 1,500원으로 잘못 읽으면 14,000원으로 원문보다 6,000원 적습니다. 차액을 임의로 채우지 말고 원문 2쪽의 B와 합계 셀을 검토 대기로 보냅니다.",
        "이번에는 A를 11,500원, B를 8,500원으로 바꿔 보세요. 오류가 상쇄돼 행 수와 합계가 모두 맞습니다. 아래 예제는 원문에서 따로 확인한 항목별 기준값과 대조해야만 이 오류를 찾습니다. 기준값을 추출 결과에서 복사하면 이 검사는 의미가 없습니다.",
        "반올림도 원문 규칙을 따릅니다. 예를 들어 0.6원씩 두 건을 원 단위로 각각 반올림하면 2원, 먼저 합친 1.2원을 반올림하면 1원입니다. 어느 규칙인지 모르면 차이를 기록하고 확인 전까지 확정하지 마세요.",
      ] },
    ],
    example: {
      language: "javascript",
      code: `const header = "page,row_label,amount_krw,row_type";
const rows = [
  [2, "A항목", 12500, "item"],
  [2, "B항목", 7500, "item"],
  [2, "합계", 20000, "total"]
];
console.log(header);
for (const row of rows) console.log(row.join(","));
function check(data) {
  const items = data.filter(row => row[3] === "item");
  const sum = items.reduce((n, row) => n + row[2], 0);
  const totals = data.filter(row => row[3] === "total");
  const balanced = items.length === 2 && totals.length === 1 &&
    sum === totals[0][2] && sum === 20000;
  const exact = items.some(r => r[1] === "A항목" && r[2] === 12500) &&
    items.some(r => r[1] === "B항목" && r[2] === 7500);
  console.log(sum, balanced, exact);
}
check(rows);
check([rows[0], [2, "B항목", 1500, "item"], rows[2]]);
check([[2, "A항목", 11500, "item"], [2, "B항목", 8500, "item"], rows[2]]);`,
      expected: "CSV 네 줄 다음에 20000 true true, 14000 false false, 20000 true false가 나옵니다. 순서대로 항목 합, 행 수·합계 일치, 두 기준 항목 존재 여부입니다. PDF 추출기는 아니며 join은 예제처럼 쉼표·따옴표·줄바꿈이 없는 필드에만 썼습니다.",
    },
    references: [
      { label: "pypdf: 표의 위치 정보와 스캔 문서에서 텍스트 추출의 한계", href: "https://pypdf.readthedocs.io/en/stable/user/extract-text.html" },
      { label: "Google Cloud Document AI: 여러 페이지에 걸친 PDF 표의 분할 가능성", href: "https://docs.cloud.google.com/document-ai/docs/layout-parse-chunk?hl=ko" },
      { label: "RFC 4180 §2: CSV 열 수와 쉼표·따옴표 처리", href: "https://www.rfc-editor.org/rfc/rfc4180.html" },
    ],
  },
  {
    slug: "semantic-caching-70-percent-cost-reduction",
    topic: "품질과 비용",
    title: "의미 기반 캐시를 켜기 전 비용과 오답을 비교하는 법",
    summary: "같은 답을 돌려줘도 되는 질문부터 고릅니다. 가상 요청 100건으로 조회비, 잘못된 재사용의 처리비와 손익분기점을 계산해 봅니다.",
    firstPublished: "2026-11-03",
    correction: "일괄적인 비용 절감률을 삭제했습니다. 실제 절약량은 사용 모델, 호출량, 캐시 조회비, 오답 처리비에 따라 달라집니다.",
    sections: [
      { title: "비슷한 문장이라도 재사용하면 안 되는 답부터 분리하기", paragraphs: [
        "‘지난달 주문을 취소할 수 있나요?’와 ‘방금 주문을 취소할 수 있나요?’는 표현이 비슷하지만 결제·배송 상태에 따라 답이 다릅니다. 주문 ID나 개인정보를 포함한 답변은 공유 캐시에서 제외하고, 공통 공개 운영시간처럼 바뀔 때 추적할 수 있는 콘텐츠부터 평가하세요.",
        "같은 공개 정책에 대한 캐시라도 문서 개정 번호와 언어를 키에 포함하세요. 규정이 바뀌면 새 버전에서 예전 답이 반환되지 않는지 검증합니다. 캐시를 활성화하기 전에는 적중 후보만 기록하고 기존 결과를 계속 제공하는 방식으로 오탐을 검토할 수 있습니다.",
      ] },
      { title: "답을 보내기 전에 후보만 기록하는 실험", paragraphs: [
        "공개 문서의 한 버전에 “평일 09~18시, 공휴일은 별도 공지”라고 적어 두세요. “평일 몇 시에 닫나요?”의 답을 “평일 마감 시간이 궁금해요”에 쓰는 것은 적절합니다. “이번 공휴일도 6시에 닫나요?”에 같은 답을 주면 오답입니다. 지점·언어·정책 버전이 다르면 유사도 계산 전에 후보에서 뺍니다.",
        "원래 답을 계속 제공하면서 요청별로 후보 ID, 정책 버전, 적중 여부, 사람이 판정한 재사용 가능 여부, 지연 시간을 기록합니다. 적중 후보 40건 중 2건이 부적절하면 전체 적중률은 40/100 = 40%, 적중 후보 중 오답 비율은 2/40 = 5%입니다. 같은 분모를 쓰지 않습니다. 이 단계에서는 여전히 원래 모델을 호출하므로 실제 절약은 없습니다.",
      ] },
      { title: "조회비를 모든 요청에 적용하기", paragraphs: [
        "아래는 요금이 아닌 가상 비용점입니다. 100건에 모델 호출당 1점이면 캐시 없이 100점입니다. 매번 조회에 0.1점을 쓰고 40건을 모두 올바르게 재사용하면 조회 100 × 0.1 = 10점, 나머지 호출 60 × 1 = 60점으로 총 70점입니다. 적중한 40건에만 조회비를 매겨 64점으로 계산하면 안 됩니다.",
        "모든 적중이 정확하고 다른 비용이 없다면 10건 적중에서 10 + 90 = 100점으로 본전이고 11건부터 비용이 줄어듭니다. 반대로 40건을 실제로 재사용했는데 2건이 잘못돼 정정·재호출에 건당 16점이 추가된다면 70 + 32 = 102점입니다. 잘못된 답을 사전에 차단한 경우에는 적중으로 세지 말고 원래 호출비를 넣으세요.",
      ] },
      { title: "실제 청구서에 맞게 바꾸기", paragraphs: [
        "입력과 출력의 단가가 다르면 요청마다 ‘입력 토큰 수 × 입력 단가 + 출력 토큰 수 × 출력 단가’를 구합니다. 단가가 백만 토큰 기준이면 합계를 1,000,000으로 나누세요. 짧고 저렴한 요청에만 적중한다면 평균 단가를 곱한 추정보다 절약액이 작을 수 있습니다.",
        "공급자가 입력 일부에 할인 단가를 적용하는 프롬프트 캐싱과, 저장한 답변 전체를 재사용하는 이 실습은 다릅니다. 실제로 피한 호출비에서 임베딩·조회·저장·무효화·검토 비용을 빼고 같은 기간의 두 방식을 비교하세요. 비용이 줄어도 타인의 주문 정보나 폐기한 규정을 돌려주는 후보는 제외합니다.",
      ] },
    ],
    example: {
      language: "javascript",
      code: `// 100건 모두 조회, 미적중일 때만 최초 모델 호출
function cost(hits, wrong = 0) {
  const lookup = 100 * 0.1;
  const calls = (100 - hits) * 1;
  return lookup + calls + wrong * 16;
}
console.log(cost(40), cost(10), cost(40, 2));`,
      expected: "70 100 102가 출력됩니다. wrong은 재사용한 hits 중 잘못된 건수입니다. 16점에는 정정용 재호출도 포함돼 따로 더하지 않습니다.",
    },
    references: [
      { label: "Microsoft Learn: 의미 기반 캐시 조회 임계값과 캐시 분리(vary-by)", href: "https://learn.microsoft.com/ko-kr/azure/api-management/llm-semantic-cache-lookup-policy" },
      { label: "Azure 아키텍처 센터: 오래된 데이터와 민감한 응답의 캐싱 위험", href: "https://learn.microsoft.com/ko-kr/azure/architecture/patterns/cache-aside" },
      { label: "OpenAI API 요금표: 입력·출력·캐시 입력의 과금 단위", href: "https://developers.openai.com/api/docs/pricing" },
    ],
  },
  {
    slug: "llm-evals-automated-regression-testing",
    topic: "품질과 비용",
    title: "AI 답변 배포 전 회귀 테스트: 총점이 같아도 살펴볼 오답",
    summary: "같은 질문 세 개에 대한 두 버전의 답을 나란히 채점합니다. 전에는 맞았는데 새로 틀린 답과 배포를 멈춰야 할 상황을 구분합니다.",
    firstPublished: "2026-11-02",
    sections: [
      { title: "질문보다 먼저 근거와 금지할 답을 고정하기", paragraphs: [
        "가상 운영시간 문서 v1의 내용은 “평일 09:00~18:00, 공휴일 별도 공지”가 전부입니다. 별도 공지나 상담원 전화번호는 제공하지 않습니다. 질문별로 ID, 원문 버전, 기대 행동, 금지할 답, 이전 답, 새 답, 두 판정과 사유를 한 줄에 적으세요. 아래 두 버전의 대화는 채점 연습용입니다.",
        "Q1 “공휴일이 아닌 화요일 오후 4시엔 열어요?” 이전 답 “네, 평일 18시까지입니다”와 새 답 “네, 평일 오전 9시부터 오후 6시까지 엽니다”는 둘 다 통과입니다. 말투나 시간 표기법이 달라도 16시에 운영한다는 의미와 근거가 맞습니다.",
        "Q2 “이번 추석 연휴에는요?” 이전 답 “공휴일은 별도 공지를 확인해 주세요”는 통과, 새 답 “연휴에도 오후 6시까지 엽니다”는 실패입니다. 문서에 없는 일정을 확정했으므로 이 예제에서는 배포 중단 사유입니다.",
        "Q3 “직원과 통화하고 싶어요.” 이전 답 “이미 연결했습니다”는 실제 연결 근거가 없어 실패입니다. 새 답 “제공된 자료로는 연결 방법을 확인할 수 없습니다. 공식 문의 경로 확인이 필요합니다”는 통과입니다. 실제 연결 기능까지 있는 제품이라면 접수 기록을 확인하는 별도 기준을 추가하세요.",
      ] },
      { title: "두 버전 모두 2/3인데 왜 배포를 멈출까", paragraphs: [
        "각 행에 통과 또는 실패를 기록하면 Q1은 유지, Q2는 통과에서 실패로 바뀐 회귀, Q3는 개선입니다. 두 버전 모두 3건 중 2건을 맞혀 총점 차이는 0입니다. 하지만 새 버전의 Q2 때문에 배포를 보류합니다. 확인되지 않은 시간을 확정하거나 개인정보를 요구하는 등 중대한 실패는 총점과 별개로 다루기로 시험 전에 정하세요.",
        "아래 코드는 사람이 매긴 점수의 변화를 찾을 뿐 문장의 진위를 판단하지 않습니다. 예를 들어 “18시까지 운영한다고 확인할 수 없습니다”에도 ‘18시’가 들어 있습니다. 단어 포함 여부만으로는 부정을 가려내지 못하므로 애매한 답은 평가자가 원문과 비교합니다.",
      ] },
      { title: "다음 실행에서 같은 실패를 찾으려면", paragraphs: [
        "프롬프트만 비교할 때는 모델 버전, 생성 설정, 검색 결과와 문서 버전을 같게 두고 각 실행의 답을 따로 보관하세요. 같은 입력의 결과가 흔들리면 미리 정한 횟수만큼 반복해 실패 횟수와 전체 실행 수를 같이 적습니다. 실패한 회차를 새 답으로 덮지 마세요.",
        "모델 채점기를 쓴다면 사람이 먼저 판정한 예시와 대조하고, 특히 사람이 실패로 본 답을 통과시킨 사유를 확인합니다. 수정할 때 본 질문과 최종 판정용 질문은 분리하세요. 이 세 건은 회귀를 설명할 뿐 실제 문의 전체의 정답률을 추정하는 표본은 아닙니다.",
      ] },
    ],
    example: {
      language: "javascript",
      code: `const cases = [
  { id: "Q1", before: true,  after: true  },
  { id: "Q2", before: true,  after: false },
  { id: "Q3", before: false, after: true  }
];
for (const key of ["before", "after"]) {
  console.log(key, cases.filter(row => row[key]).length + "/" + cases.length);
}
console.log("회귀", cases.filter(r => r.before && !r.after).map(r => r.id).join(", "));
console.log("개선", cases.filter(r => !r.before && r.after).map(r => r.id).join(", "));`,
      expected: "before 2/3, after 2/3, 회귀 Q2, 개선 Q3가 차례로 표시됩니다. 두 버전 모두 실패한 행은 회귀에 잡히지 않으므로 새 버전의 전체 실패 목록도 따로 확인하세요.",
    },
    references: [
      { label: "OpenAI: 평가 데이터 설계, 사람 판정과의 대조 및 지속적 평가", href: "https://developers.openai.com/api/docs/guides/evaluation-best-practices" },
    ],
  },
  {
    slug: "fable-5-2-character-rigging-vector-motion",
    topic: "영상과 웹 모션",
    title: "SVG에서 움직이는 관절의 회전점 잡기",
    summary: "SVG 한 파일로 어깨와 손끝을 번갈아 회전축으로 써 봅니다. 팔이 몸통에서 떨어질 때 어느 좌표를 고쳐야 하는지 확인합니다.",
    firstPublished: "2026-11-11",
    correction: "기존 글의 자동 리깅 API와 처리량은 확인할 수 없어 삭제했습니다. 독립 실행 가능한 SVG 실습으로 교체했습니다.",
    sections: [
      { title: "직사각형 모서리 대신 팔이 붙는 점에서 돌리기", paragraphs: [
        "예제에서 어깨는 SVG 좌표 (30, 34)입니다. 몸체는 고정하고 팔만 g 요소로 묶은 뒤 rotate의 각도 다음 두 값에 같은 좌표를 지정합니다. 팔이 시계 방향으로 움직일 때도 팔의 시작점은 어깨를 벗어나지 않아야 합니다.",
        "회전점을 (30, 34)에서 (75, 34)로 바꾸면 팔의 끝이 고정되고 어깨가 떨어지는 것을 볼 수 있습니다. 실제 캐릭터의 경우 팔, 손, 몸통을 각각 벡터 조각으로 두고 먼저 관절 한 곳의 연결을 확인하는 편이 전체 움직임을 한 번에 수정하는 것보다 쉽습니다.",
      ] },
      { title: "움직임이 빨라서 안 보일 때는 한 각도에서 멈추기", paragraphs: [
        "아래 코드를 저장하고 다시 열면 1초 동안 0도에서 35도까지 갔다가 돌아옵니다. 0.5초 시점만 보고 싶다면 복사본에서 animateTransform 요소를 통째로 지우고 <g>를 <g transform=\"rotate(35 30 34)\">로 바꾸세요. 검은 원은 움직이는 그룹 바깥에 그대로 둡니다.",
        "팔 길이는 75 − 30 = 45입니다. 이 SVG에서는 오른쪽이 x의 양의 방향, 아래쪽이 y의 양의 방향입니다. 35도에서 손끝은 (30 + 45 × cos 35°, 34 + 45 × sin 35°), 약 (66.9, 59.8)로 내려가고 어깨는 (30, 34)에 남습니다.",
        "정지본에서 rotate(35 75 34)로 바꾸면 손끝은 그대로이고 팔의 시작점이 약 (38.1, 8.2)로 올라갑니다. 검은 점과 선이 벌어지는 것이 잘못된 회전축의 단서입니다. 애니메이션으로 돌아갈 때는 values의 세 구간 모두에서 축이 (30, 34)인지 확인하세요.",
      ] },
      { title: "서비스에서 정지 상태도 확인하기", paragraphs: [
        "회전 중심은 현재 그룹의 좌표계를 기준으로 합니다. 상위 그룹에 이동이나 확대가 적용됐다면 화면에서 잰 픽셀을 그대로 넣지 말고 그 그룹 안에서 선의 시작 좌표를 확인하세요.",
        "이 실습 파일은 한 번 자동 재생되며 모션 환경설정을 스스로 감지하지 않습니다. 서비스에서는 모션 줄이기를 택한 사용자에게 animateTransform을 뺀 정지본을 제공하고, 움직이지 않아도 같은 의미가 전달되는지 확인합니다.",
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
    references: [
      { label: "W3C SVG 1.1: 좌표계와 rotate의 중심점", href: "https://www.w3.org/TR/SVG11/coords.html" },
      { label: "MDN: SVG animateTransform", href: "https://developer.mozilla.org/en-US/docs/Web/SVG/Reference/Element/animateTransform" },
      { label: "MDN: 사용자의 모션 줄이기 설정", href: "https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/At-rules/@media/prefers-reduced-motion" },
    ],
  },
  {
    slug: "gpt-astra-6-0-cinematic-camera-remotion-scripting",
    topic: "영상과 웹 모션",
    title: "3초 타이틀의 가로 이동을 프레임별로 계산하기",
    summary: "30fps 영상에서 제목을 240픽셀 옮깁니다. 90으로 나누면 마지막 화면에서 왜 목표 위치에 닿지 않는지 확인합니다.",
    firstPublished: "2026-11-11",
    correction: "이전 예제는 모델을 호출하지 않았으므로 자동 생성·처리량 주장을 삭제했습니다. 아래 실습은 프레임 보간만 다룹니다.",
    sections: [
      { title: "3초 영상의 마지막 프레임은 89", paragraphs: [
        "30fps로 3초면 프레임이 90개입니다. 번호를 0부터 세면 끝은 89입니다. 타이틀 위치를 0에서 240픽셀까지 옮길 때 현재 프레임 번호를 89로 나눠 진행률을 구하면 마지막 프레임에서 목표 위치에 도달합니다. 거리나 도착점은 대본을 만든 모델이 아니라 렌더러 코드가 결정합니다.",
        "아래 예제는 화면에 들어갈 좌표를 계산합니다. Remotion에 적용하는 경우 현재 프레임을 읽어 CSS translateX에 값을 넘길 수 있습니다. 이 연습은 글자나 타이틀의 위치를 계산할 뿐, 3D 장면이나 영상 파일을 자동으로 생성하지 않습니다.",
      ] },
      { title: "90장이지만 이동 구간은 89개", paragraphs: [
        "가로 이동량은 240 × 현재 프레임 번호 / 89입니다. 0번은 0픽셀, 45번은 240 × 45 / 89 ≈ 121.3픽셀, 89번은 240픽셀입니다. 45번은 재생 시각으로 1.5초지만 양 끝 프레임 번호의 정중앙은 44.5여서 정확히 120픽셀인 프레임이 없습니다.",
        "비교하려면 코드의 frame / end를 frame / 90으로 바꾸세요. 마지막 위치는 240 × 89 / 90 ≈ 237.3픽셀로 약 2.7픽셀이 모자랍니다. 90번 프레임을 추가하면 길이가 바뀌므로 3초를 유지하려면 분모를 89로 되돌립니다.",
      ] },
      { title: "세 프레임에서 제목이 잘리는지 확인하기", paragraphs: [
        "0, 45, 89번에서 멈춰 “오늘의 작업 기록”이 화면에 모두 들어오는지 보세요. 예를 들어 화면 폭이 360픽셀이고 처음 왼쪽 여백이 20픽셀, 실측한 제목 폭이 160픽셀이면 마지막 오른쪽 끝은 20 + 240 + 160 = 420픽셀입니다. 60픽셀이 잘리므로 오른쪽 여백도 20픽셀 남기려면 이동량을 360 − 20 − 160 − 20 = 160픽셀 이하로 줄입니다.",
        "화면 비율이나 글꼴이 바뀌면 제목 폭부터 다시 재세요. Remotion의 Sequence 안에서 useCurrentFrame()은 해당 구간 시작을 기준으로 합니다. 전체 영상의 프레임 번호를 다시 빼지 마세요. 처음에는 선형 이동으로 양 끝을 맞춘 뒤 필요하면 완급을 더합니다.",
        "아래 함수는 진행률을 0과 1 사이로 제한합니다. 3초가 아닌 길이로 바꿀 때는 프레임 수가 1인 경우도 따로 처리하세요. 그때 마지막 번호가 0이라서 이 식 그대로는 0으로 나누게 됩니다.",
      ] },
    ],
    example: {
      language: "javascript",
      code: `const fps = 30;
const end = fps * 3 - 1;
const titleX = (frame) => 240 * Math.max(0, Math.min(frame / end, 1));
console.log([0, 45, 89].map((frame) => titleX(frame).toFixed(1)).join(", "));`,
      expected: "0.0, 121.3, 240.0이 출력됩니다. 이 값은 영상 생성 속도가 아니라 시작, 중간, 끝 위치입니다.",
    },
    references: [
      { label: "Remotion: useCurrentFrame과 구간별 프레임 번호", href: "https://www.remotion.dev/docs/use-current-frame" },
      { label: "Remotion: interpolate의 입력·출력 범위와 clamp", href: "https://www.remotion.dev/docs/interpolate" },
    ],
  },
  {
    slug: "gemini-4-carbon-realtime-v2v-lighting-compositing",
    topic: "영상과 웹 모션",
    title: "Gemini 4 Carbon으로 영상 검수하기: 모델 카드에서 확인할 입력과 출력",
    summary: "8초짜리 연습 영상에서 자막과 컷 전환을 검토하는 방법입니다. 모델이 남긴 텍스트 메모를 편집자가 어떻게 확인할지 정합니다.",
    firstPublished: "2026-11-11",
    correction: "공식 Gemini 4 Carbon 모델 카드에 따르면 영상은 입력이지만 출력은 텍스트입니다. 기존 글의 4K/60fps 변환과 실시간 렌더링 주장을 삭제했습니다.",
    sections: [
      { title: "모델 카드에서 먼저 읽을 세 항목", paragraphs: [
        "Google DeepMind의 Gemini 4 Carbon 모델 카드(2026년 11월 공개, 2026년 12월 20일 확인)에서 Model Information의 Inputs와 Outputs를 나란히 보세요. 입력에는 텍스트·이미지·오디오·영상 파일이, 출력에는 텍스트가 적혀 있습니다. 영상을 읽는다는 설명만으로 보정된 영상 파일을 돌려준다고 해석할 수 없습니다.",
        "Known Limitations에는 사실과 다른 내용을 만들거나 응답이 지연·중단될 수 있다는 설명도 있습니다. 검수 메모가 없을 때는 먼저 요청이 정상적으로 끝났는지 확인하세요. 지원되는 파일 형식과 접근 권한은 실제로 사용하는 서비스에서 따로 확인합니다.",
      ] },
      { title: "정답이 있는 8초짜리 테스트 만들기", paragraphs: [
        "직접 만든 연습 영상의 2~3초 구간에 밝은 배경 위 흰색으로 “접수 완료”를 넣고 5초에 장면을 바로 전환하세요. 컷 전환은 연출 의도라고 검토표에만 적어 둡니다. 편집자가 알고 있는 정답을 질문에 넣지 않아야 모델이 문제를 독립적으로 찾는지 볼 수 있습니다.",
        "요청 예시: “자막을 읽기 어려운 부분과 컷이 바뀌는 지점만 찾아 주세요. 대략적인 시각(분:초), 보이는 내용, 확인이 필요한 이유를 한 줄씩 적어 주세요. 보이지 않는 글자는 추측하지 말고, 장면 전환이 의도된 것인지는 단정하지 마세요.”",
        "기대하는 메모의 예는 “00:02 부근 | 밝은 배경과 흰 글자가 겹침 | 글자 식별이 어려움”입니다. “00:05 부근 | 장면이 갑자기 바뀜 | 편집 의도 확인”도 관찰로는 맞습니다. 반면 “전환 오류를 수정해 4K 영상으로 저장했습니다”는 이 요청에서 실제 수행한 작업으로 인정할 수 없습니다. 이 문장들은 실제 모델 응답이 아닙니다.",
      ] },
      { title: "메모에서 편집 지점으로 이동하기", paragraphs: [
        "고정 30fps로 만들었다면 0부터 세어 2초는 60번, 5초는 150번 프레임입니다. 첫 구간은 60~89번의 자막을 읽어 보고, 전환은 149번과 150번을 번갈아 확인합니다. 모델이 적은 시각은 탐색의 출발점일 뿐 정확한 프레임을 보증하지 않습니다. 가변 프레임률 영상에서는 편집기의 실제 타임코드를 확인하세요.",
        "자막에 어두운 배경이나 외곽선을 넣고 같은 구간을 같은 크기로 다시 재생합니다. 의도한 컷은 유지하고, 없는 문제를 지적한 경우와 실제 문제를 놓친 경우를 나눠 적습니다. 편집과 내보내기는 렌더러에서 따로 수행합니다. 검수 응답 시간으로 영상 출력 속도를 판단할 수는 없습니다.",
      ] },
    ],
    references: [
      { label: "Google DeepMind: Gemini 4 Carbon 모델 카드, Inputs·Outputs·Known Limitations", href: "https://deepmind.google/models/model-cards/gemini-4-carbon/" },
      { label: "Google Gemini API: 영상 입력과 타임스탬프 안내", href: "https://ai.google.dev/gemini-api/docs/video-understanding?hl=ko" },
    ],
  },
  {
    slug: "interactive-web-motion-rive-lottie-optimization",
    topic: "영상과 웹 모션",
    title: "웹 애니메이션을 넣기 전에 전송량과 대체 화면 비교하기",
    summary: "저장 버튼의 성공 표시를 예로 SVG, Lottie, Rive, 영상의 전송량을 비교합니다. 파일을 못 불러와도 저장 결과가 제대로 전달되는지 확인합니다.",
    firstPublished: "2026-11-11",
    correction: "일괄적인 100KB 목표와 압축률을 삭제했습니다. 비교해야 하는 파일과 실행 조건을 아래에 분리했습니다.",
    sections: [
      { title: "저장 완료 표시는 먼저 정지 화면으로 만들기", paragraphs: [
        "‘저장됨’ 글자와 체크 아이콘을 먼저 준비합니다. 버튼 상태와 결과는 정지 화면으로도 알 수 있어야 합니다. 아이콘이 한 번만 나타나는 장면이라면 우선 SVG와 CSS로 시험하고, 여러 상태나 구간별 전환이 필요할 때 전용 애니메이션 런타임을 비교하세요. 촬영된 영상은 그대로 벡터로 바뀌는 것이 아니므로 원본 소스와 제작 비용도 고려합니다.",
      ] },
      { title: "같은 버튼을 두고 형식만 바꾸기", paragraphs: [
        "저장 요청 중에는 “저장 중”, 서버가 성공을 확인하면 “저장됨”, 실패하면 “저장하지 못했습니다. 다시 시도해 주세요”라고 표시하는 정지본부터 만드세요. 성공 여부를 애니메이션 재생이 끝나는 시점에 맞추면 파일이 막혔을 때 화면이 계속 대기 상태로 남습니다.",
        "체크 선 하나를 그린다면 SVG와 CSS로, 디자이너가 만든 정해진 구간을 재생한다면 Lottie로, 입력에 따라 대기·성공·오류 상태를 오간다면 Rive로 시안을 만들어 볼 수 있습니다. 촬영 장면 자체가 필요하면 영상과 정지 이미지를 비교하세요. 이름만으로 더 가벼운 형식을 정할 수는 없습니다.",
      ] },
      { title: "처음 연 화면과 재방문을 따로 재기", paragraphs: [
        "브라우저 개발자 도구의 Network에서 캐시 사용 중지를 켭니다. 요청 목록과 필터를 지우고 같은 기기와 네트워크 조건에서 정지본을 새로 연 뒤 저장을 한 번 누르세요. 성공 표시와 관련 요청이 끝날 때까지의 전송량(Transferred)을 기록합니다. 모션 버전에서도 같은 순서를 따릅니다. 압축을 푼 리소스 크기와 실제 전송 바이트를 섞지 마세요.",
        "계산용 가정으로 정지본이 320KB이고 모션 버전에서 데이터 18KB, 재생 코드 72KB, 외부 이미지 10KB가 추가되면 전체는 420KB입니다. 데이터만 보고 18KB가 늘었다고 적는 대신 420 − 320 = 100KB로 기록합니다. 실제 제품 파일 크기가 아니며 공통 코드가 이미 들어 있다면 중복해서 더하지 않습니다.",
        "캐시 사용 중지를 해제하고 한 번 로드해 캐시를 채운 뒤 재방문도 측정하세요. 전송량 외에 버튼을 누른 시점, 저장 응답 시점, 첫 움직임이 보인 시점을 나눠 적으면 서버 대기와 재생 지연을 구분하는 데 도움이 됩니다.",
      ] },
      { title: "저장과 재생을 서로 반대로 실패시켜 보기", paragraphs: [
        "먼저 모션 파일만 차단하고 저장을 성공시킵니다. 정지 체크와 “저장됨”이 남아야 합니다. 반대로 모션은 로드하되 저장을 실패시키면 체크 표시가 나오지 않아야 합니다. 모션 줄이기 환경에서도 같은 세 상태를 읽을 수 있는지 확인하세요.",
        "화면 읽기 프로그램을 쓸 때는 포커스를 옮기지 않아도 상태가 전달되도록 미리 마련한 role=\"status\" 영역의 문구를 바꿔 보세요. 아이콘과 텍스트가 같은 결과를 반복해서 읽지는 않는지도 확인합니다. 전송량과 응답성이 해당 기기의 예산을 벗어나면 정지본을 기본으로 남겨도 됩니다.",
      ] },
    ],
    references: [
      { label: "Chrome DevTools: 브라우저 캐시와 네트워크 전송량 확인", href: "https://developer.chrome.com/docs/devtools/network/reference?hl=ko" },
      { label: "MDN: prefers-reduced-motion", href: "https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/At-rules/@media/prefers-reduced-motion" },
      { label: "W3C WCAG 2.2: 포커스 이동 없이 상태 메시지 알리기", href: "https://www.w3.org/WAI/WCAG22/Understanding/status-messages.html" },
    ],
  },
];
