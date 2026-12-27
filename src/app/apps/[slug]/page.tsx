import { features } from "@/domain/board/workshops";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import Footer from "@/components/Footer";
import Navbar from "@/components/Navbar";
import { productLabels } from "@/domain/apps/types";
import { getDevLogPostsByApp } from "@/domain/devlog/index";
import { getPublishedAppBySlug } from "@/server/apps";
import { getSiteUrl } from "@/lib/site-url";

type AppDetailPageProps = {
  params: Promise<{ slug: string }>;
};

type FirstUseGuide = {
  title: string;
  intro: string;
  steps: string[];
  practice: { title: string; instructions: string; example: string; result: string };
  note?: string;
};

const firstUseGuides = new Map<string, FirstUseGuide>([
  [
    "cuenote",
    {
      title: "발표 원고를 소리 내어 읽기",
      intro: "촬영할 때처럼 화면을 놓고, 평소 말하는 속도에 원고의 스크롤 속도를 맞춰 보세요.",
      steps: [
        "첫 화면에 안내가 뜨면 ‘큐노트 시작하기’를 누르세요. ‘홈’의 ‘현재 원고’에 ‘예시 원고’가 보이면, 원고를 따로 만들지 않고 읽기부터 해 볼 수 있어요.",
        "내 원고로 연습하려면 ‘원고’ → ‘+ 새 원고’를 열어 제목과 내용을 넣으세요. ‘저장’을 누른 뒤 ‘홈’으로 돌아와 ‘현재 원고’에 방금 저장한 제목이 보이는지 확인하세요.",
        "‘홈’의 ‘읽기 조절’에서 ‘속도’를 1.0x, ‘글자 크기’를 ‘크게’로 맞춰 보세요. ‘시작방법’을 ‘바로’로 두고 ‘자동 스크롤’을 눌러 평소 말투로 읽으세요.",
      ],
      practice: {
        title: "연습: 메모지 만드는 법 소개하기",
        instructions: "아래 원고를 붙여넣고, 문장이 끝날 때마다 잠깐 쉬면서 읽어 보세요.",
        example: "오늘은 한쪽만 쓴 종이를 메모지로 바꿔 볼게요.\n종이 세 장을 골라 빈 면이 위로 오게 포개 주세요.\n반으로 접고 접은 선을 따라 자릅니다.\n모서리 한쪽을 집게로 고정하면 메모지가 완성됩니다.\n맨 위에 내일 할 일을 한 가지 적어 보세요.",
        result: "문장을 다 말하기 전에 글이 지나가면 0.75x로 낮춰 다시 읽어 보세요. 1.0x보다 천천히 원고가 움직입니다. 속도를 맞춘 뒤에는 같은 거리에서 ‘크게’와 ‘아주 크게’를 비교해, 몸을 앞으로 기울이지 않고 다섯 문장을 끝까지 읽을 수 있는 크기를 고르세요.",
      },
    },
  ],
  [
    "korean-crossword-puzzle",
    {
      title: "가로 낱말 하나를 풀고 세로로 이어가기",
      intro: "‘지식 분야 선택’에서 정치, 사회, 문화, 스포츠, 한국사, 세계사, 음악, 미술 중 익숙한 주제 하나를 골라 보세요. 첫 목표는 판을 끝내는 게 아니라 교차하는 두 낱말을 연결하는 거예요.",
      steps: [
        "하단의 ‘도전’을 열고 ‘가로 열쇠’에서 뜻을 아는 단서를 고르세요. 위쪽에 표시되는 번호, 방향, 글자 수를 확인한 뒤 선택한 칸에 한 음절씩 넣으세요. ‘직접 입력’ 옆 ‘한글 타이핑’ 입력란도 쓸 수 있어요.",
        "두 낱말이 겹치는 칸을 선택한 뒤 같은 칸을 한 번 더 누르면 가로와 세로를 바꿀 수 있어요. 단서 위의 방향 표시를 보고 이미 채운 음절이 세로 낱말의 몇 번째 글자인지 확인하세요.",
        "뜻과 교차 글자만으로 떠오르지 않으면 ‘초성 힌트’를 눌러, 표시된 자음과 글자 수를 함께 확인하세요.",
      ],
      practice: {
        title: "연습: 교차 칸에 들어갈 한 음절 찾기",
        instructions: "아래는 교차 원리를 설명하기 위해 만든 예시예요. 실제 관문의 정답이 아니라, 가로의 끝 칸이 세로의 첫 칸과 겹친다고 생각하고 풀어 보세요.",
        example: "가로 3칸: 건반을 누르면 작은 망치가 줄을 쳐서 소리가 나는 악기.\n세로 2칸: 말에 곡조를 붙여 부르는 것. 초성은 ㄴㄹ.",
        result: "가로는 ‘피아노’, 세로는 ‘노래’입니다. 두 답의 ‘노’는 같은 칸에 들어가요. 실제 퍼즐에서도 방향만 바꾸고, 그 칸의 음절은 두 답에서 같아야 합니다.",
      },
    },
  ],
  [
    "my-love-sudoku",
    {
      title: "추측 없이 빈칸 하나 채우기",
      intro: "각 가로줄, 세로줄, 3×3 박스에는 1부터 9까지가 한 번씩 들어갑니다. 빈칸이 적은 줄부터 보면 후보를 줄이기 쉬워요.",
      steps: [
        "하단의 ‘빠른 시작’을 누르세요. 처음이라 ‘초보자 가이드’가 열리면 ‘다음’으로 기본 규칙을 읽거나 ‘건너뛰기’로 보드를 보세요.",
        "빈칸이 적은 가로줄에서 빠진 숫자를 찾아보세요. 빈칸이 속한 3×3 박스와 세로줄을 보고, 그곳에 이미 적힌 숫자를 후보에서 뺍니다.",
        "후보가 하나만 남으면 빈칸을 선택하고 하단 숫자 버튼을 누르세요. 답을 확정할 때는 ‘메모’를 끈 상태로 입력하세요.",
      ],
      practice: {
        title: "연습: 둘째 줄의 왼쪽 빈칸",
        instructions: "둘째 줄이 아래와 같고, 왼쪽 위 3×3 박스에 5와 7이 적혀 있다고 해 보세요. 둘째 줄에 빠진 숫자는 5, 6, 7입니다.",
        example: "둘째 줄: 8  1  □  │  2  3  4  │  9  □  □",
        result: "왼쪽 빈칸은 그 박스 안에 있으므로 5와 7을 넣을 수 없어요. 셋째 세로줄에도 6이 없는지 확인하면 답은 6입니다. 보드에서 같은 배열을 만나면 둘째 줄 셋째 칸을 선택해 ‘6’을 누르세요. 선택한 빈칸에 6이 채워집니다.",
      },
    },
  ],
  [
    "couponz",
    {
      title: "먼저 써야 할 쿠폰 찾기",
      intro: "쿠폰 두 장을 만료일이 늦은 것부터 등록해 보세요. 등록 순서와 사용 순서가 어떻게 다른지 알 수 있어요.",
      steps: [
        "하단의 ‘등록’에서 ‘직접 입력’을 고르세요. 연습할 때는 실제 바코드 사진 대신 가상의 상품명과 코드를 쓰세요.",
        "첫 쿠폰의 만료일을 오늘부터 7일 뒤로 정해 저장하세요. 두 번째 쿠폰은 내일 만료되도록 등록하세요.",
        "‘홈’의 ‘전체 쿠폰’에서 두 항목의 날짜와 순서를 비교하세요.",
      ],
      practice: {
        title: "연습: 빵과 차 중 먼저 쓸 쿠폰 고르기",
        instructions: "아래 두 장을 차례로 입력한 뒤, 내일 매장에 간다면 어떤 쿠폰을 먼저 꺼낼지 정해 보세요.",
        example: "연습용 빵 · 가상 코드 00000001 · 7일 뒤 만료\n연습용 차 · 가상 코드 00000002 · 내일 만료",
        result: "나중에 등록한 차 쿠폰이 빵 쿠폰보다 먼저 보이면 만료일 순서가 맞습니다. 반대라면 두 날짜의 연도와 월부터 확인하세요.",
      },
      note: "연습용 코드는 결제에 쓸 수 없어요. 실제 쿠폰은 자동 판독한 번호와 유효기간을 원본과 대조하고, 사용 가능 여부는 발행처에서 확인하세요.",
    },
  ],
  [
    "mbtitarot",
    {
      title: "오늘의 카드에서 실천할 일 하나 찾기",
      intro: "막연한 조언을 오늘 직접 해 볼 수 있는 작은 행동으로 바꿔 보세요.",
      steps: [
        "‘오늘운세’에서 MBTI를 알면 ‘유형 선택’, 잘 모르면 ‘몰라도 시작’을 고르세요.",
        "‘오늘의 무료 운세 보기’로 한 장의 카드와 조언을 살펴보세요. 읽는 방식만 익히려면 ‘결과 예시 보기’를 이용해도 됩니다.",
        "마음에 남는 표현 하나를 골라 언제, 무엇을 해 볼지 별도 메모에 적으세요.",
      ],
      practice: {
        title: "연습: 조언을 한 문장으로 바꾸기",
        instructions: "아래는 실제 운세 결과가 아닌 가상 예시입니다. 같은 방식으로 내 카드의 조언을 바꿔 보세요.",
        example: "조언: 대화에 여유를 두기\n오늘 할 일: 점심 대화에서 내 의견을 말하기 전에 상대의 말을 한 번 요약해 보기",
        result: "저녁에 메모를 다시 읽고 실천했는지 답할 수 있으면 충분히 구체적입니다. 어렵다면 ‘다음 대화에서 질문 하나 하기’처럼 범위를 줄이세요.",
      },
      note: "타로와 MBTI 해석은 오락과 자기 성찰을 위한 참고 자료입니다. 미래를 예측하거나 심리 상태를 진단하지 않으며, 투자·대출 같은 금전 결정의 근거로 삼지 마세요.",
    },
  ],
  [
    "miliyday",
    {
      title: "전역일까지 남은 날과 복무율 구분하기",
      intro: "전역 디데이는 남은 날짜를, 복무율은 전체 기간 중 이미 지난 비율을 보여 줍니다. 두 숫자를 따로 읽어 보세요.",
      steps: [
        "처음이라면 ‘로그인 없이 비회원으로 체험하기’를 선택하세요. 실명이나 소속 부대 정보는 연습에 쓰지 마세요.",
        "연습용으로 군별은 육군, 입대일은 오늘 기준 30일 전으로 설정해 보세요.",
        "전역 예정일과 남은 일수를 나란히 적고, 복무율이 지난 기간을 나타내는지 확인하세요. 진급 디데이는 전역 디데이와 따로 읽으세요.",
      ],
      practice: {
        title: "연습: 전체 기간의 얼마가 지났을까요?",
        instructions: "먼저 계산하기 쉽게 줄인 가상의 기간으로 풀어 보세요. 아래 숫자는 실제 군별 복무 기간이나 앱에 입력할 값이 아닙니다.",
        example: "전체 100일 중 30일 경과\n남은 일수 = 전체 일수 − 지난 일수\n복무율 = 지난 일수 ÷ 전체 일수 × 100",
        result: "남은 기간은 70일, 복무율은 30%입니다. 앱에서도 하루가 더 지나면 남은 일수는 줄고 복무율은 높아지는 방향으로 읽으면 됩니다.",
      },
      note: "표시된 날짜와 비율은 입력값에 따른 참고치입니다. 실제 전역·진급·휴가 일정은 소속 부대나 병무청의 공식 안내를 따르세요. 급여와 적금 조건은 담당 기관과 금융기관에 확인하세요.",
    },
  ],
  [
    "network-crm",
    {
      title: "만남 메모에서 다음 약속 확인하기",
      intro: "가입 없이 체험할 수 있는 입력란에서 AI가 대화 상대와 내가 맡은 일을 잘 구분하는지 확인해 보세요.",
      steps: [
        "첫 화면의 예시 입력란에서 기존 문장을 읽어 보세요. 입력 내용은 처리를 위해 OpenAI로 전송되므로 실제 명함이나 연락처 대신 가상 메모를 사용하세요.",
        "누구를 만났는지, 누가 무엇을 언제까지 하기로 했는지를 한 문장씩 적고 ‘AI로 정리해보기’를 누르세요.",
        "정리된 내용과 원문을 대조하세요. 특히 할 일을 맡은 사람과 기한이 서로 바뀌거나 빠지지 않았는지 살펴보세요.",
      ],
      practice: {
        title: "연습: 자료를 보낼 사람 구분하기",
        instructions: "아래 가상 메모를 입력하고, 결과를 보기 전에 내가 해야 할 일을 먼저 한 줄로 적어 보세요.",
        example: "가상 독서 모임에서 달빛서가의 나예시 편집자를 만났다. 나예시 편집자가 추천 도서 목록을 요청했다. 내가 금요일까지 목록을 보내기로 했다.",
        result: "연락 상대는 나예시 편집자이고, 목록을 보낼 사람은 나입니다. 금요일까지 보낼 자료가 ‘추천 도서 목록’인지도 확인하세요. 특정 날짜를 정하지 않았으므로 날짜가 표시되면 원문과 다시 대조하세요.",
      },
      note: "체험 결과는 저장되지 않습니다. AI가 추정한 직함·소속·기한은 사실과 다를 수 있으니 실제 연락 전에는 원래 메모를 확인하세요.",
    },
  ],
  [
    "pxguide",
    {
      title: "할인 상품과 온라인 묶음 상품의 단가 비교하기",
      intro: "할인율이 높아도 묶음 수량이나 배송비가 다르면 실제로 더 비쌀 수 있어요. 한 개를 사는 데 드는 비용을 같은 기준으로 비교해 보세요.",
      steps: [
        "‘월별 할인 전체 보기’에서 행사 연월을 확인하고 관심 있는 상품의 기존가와 할인가를 적으세요.",
        "‘전체 상품 보기’에서 같은 제품을 찾아 이름뿐 아니라 용량과 개수도 맞는지 확인하세요. 할인 전 가격과 온라인 비교가는 서로 다른 기준입니다.",
        "온라인 상품은 묶음 가격에 배송비를 더한 뒤 개수로 나누세요. 용량이 다르면 같은 무게나 부피를 기준으로 다시 계산하세요.",
      ],
      practice: {
        title: "연습: 같은 용량의 과자 세 봉지 비교하기",
        instructions: "실제 판매가가 아닌 아래 가상 가격으로 세 봉지를 살 때의 총액과 한 봉지당 가격을 구해 보세요.",
        example: "PX: 한 봉지 900원\n온라인: 세 봉지 2,400원 + 배송비 600원",
        result: "PX는 세 봉지에 2,700원, 온라인은 3,000원입니다. 배송비를 포함하면 온라인은 한 봉지에 1,000원으로 PX보다 100원 비쌉니다. 배송비가 없다면 반대로 온라인이 한 봉지에 100원 저렴합니다.",
      },
      note: "등록된 가격은 현재 최저가나 재고를 보장하지 않습니다. 구매 전 해당 매장의 행사 기간·재고·판매가와 온라인 결제 총액을 확인하세요.",
    },
  ],
  [
    "pagol",
    {
      title: "두 사람의 첫 두 홀 타수 기록하기",
      intro: "동반자와 합계가 같아도 홀마다 기록은 다를 수 있어요. 두 홀만 입력해 누가 어느 홀에서 몇 타를 쳤는지 확인해 보세요.",
      steps: [
        "시작 화면이 보이면 ‘시작하기’를 누른 뒤 홈에서 ‘점수 기록 시작’을 여세요.",
        "‘함께 치는 인원’은 ‘2명’, ‘오늘 기록할 홀 수’는 ‘9홀’을 고르세요. 이름을 입력하지 않아도 ‘바로 시작’으로 진행할 수 있어요.",
        "첫 홀에서 두 사람의 타수를 각각 입력하고 순서를 확인하세요. 다음 홀에서도 같은 순서로 점수를 기록하세요.",
      ],
      practice: {
        title: "연습: 같은 합계, 다른 홀별 기록",
        instructions: "아래는 가상의 경기입니다. 첫 번째 사람부터 차례로 입력하고 두 홀의 합계를 손으로 더해 보세요.",
        example: "1번 홀: 첫 번째 사람 3타, 두 번째 사람 4타\n2번 홀: 첫 번째 사람 5타, 두 번째 사람 4타",
        result: "두 사람 모두 8타입니다. 첫 번째 사람은 3타와 5타, 두 번째 사람은 두 번 모두 4타여야 합니다. 합계만 보면 사람을 바꿔 입력한 실수를 놓칠 수 있어요.",
      },
      note: "기록은 이용한 기기에 저장됩니다. 실제 경기와 연습 기록을 구분하고, 기기를 바꾸기 전에는 ‘설정’에서 백업을 확인하세요.",
    },
  ],
  [
    "merge-bistro",
    {
      title: "첫 주문에 맞춰 재료 합치기",
      intro: "‘바로 시작’을 누르고 보드 위의 주문 하나를 골라 보세요.",
      steps: [
        "주문에 적힌 이름과 레벨을 확인하고 보드에서 똑같은 아이템 두 개를 찾으세요.",
        "하나를 다른 하나 위로 끌어 합치세요. 주문과 일치하고 ‘납품’이 보이면 그 버튼을 누르세요.",
      ],
      practice: {
        title: "연습: 한 쌍만 합치기",
        instructions: "먼저 한 번만 합치고 결과를 주문과 대조하세요.",
        example: "예: ‘유기농 밀가루’가 두 개 있다면 서로 합쳐 보세요.",
        result: "두 아이템이 한 단계 높은 아이템 하나로 바뀌는지 확인하세요.",
      },
      note: "예시 재료가 없으면 현재 보드에서 합칠 수 있는 다른 한 쌍을 고르세요.",
    },
  ],
  [
    "last-trench",
    {
      title: "첫 출격 전 조작법 익히기",
      intro: "웹 버전 첫 화면의 ‘작전지침 및 조작법’에서 시점과 조준 방법을 확인하세요.",
      steps: [
        "메뉴로 돌아와 ‘전투 출격’을 선택하세요.",
        "플레이 화면에서 조준점과 남은 탄약 표시를 찾아보세요.",
      ],
      practice: {
        title: "연습: 화면 표시 읽기",
        instructions: "게임 안에서 한 번 사격한 뒤 탄약 표시를 비교하세요.",
        example: "사격 전 남은 탄약 확인 → 한 번 사격 → 남은 탄약 다시 확인",
        result: "탄약 수가 줄어드는 위치를 찾았다면 다음에는 시선을 짧게 옮겨 잔량을 확인해 보세요.",
      },
      note: "PC와 모바일은 조작 방식이 다릅니다. 사용 중인 기기의 게임 내 안내를 따르세요.",
    },
  ],
  [
    "maeumgongdeok",
    {
      title: "한 구절을 읽고 다시 찾기",
      intro: "짧은 문장 하나를 읽고, 낭독으로 다시 들은 뒤, 나중에 돌아볼 수 있도록 표시해 보세요.",
      steps: [
        "하단 ‘스크롤’에서 한 문장을 골라 조용히 읽으세요. ‘이전’과 ‘다음’으로 다른 구절도 살펴볼 수 있어요.",
        "‘낭독’으로 들으면서 처음 읽을 때 지나쳤던 단어를 찾아보세요. ‘해설·원문 공부’에서 그 표현이 쓰인 맥락을 확인하세요.",
        "다시 읽고 싶은 구절에 ‘찜’을 누른 뒤 ‘서재’의 ‘찜한 구절’에서 같은 문장을 찾아보세요.",
      ],
      practice: {
        title: "연습: 구절과 내 생각 구분하기",
        instructions: "고른 문장의 출처와 기억할 단어를 적고, 그 단어에서 떠오른 내 생각을 별도 줄에 써 보세요.",
        example: "기록 예시: 여래장경 · 불교대전 1쪽 / 보물\n내 생각: 오늘 이미 갖고 있는 것 중 고마운 일 하나를 적어 보자.",
        result: "‘찜한 구절’에서 다시 연 문장의 출처와 단어가 메모와 맞는지 확인하세요. 내 생각을 가리고 원문을 다시 읽으면 처음과 다르게 느껴지는 표현을 찾을 수 있어요.",
      },
      note: "예시의 ‘내 생각’은 경전 원문이나 앱의 해설이 아닙니다. 구절을 인용할 때는 원문과 출처를 따로 확인하세요.",
    },
  ],
]);

export async function generateMetadata({ params }: AppDetailPageProps): Promise<Metadata> {
  const { slug } = await params;
  const app = await getPublishedAppBySlug(slug);

  if (!app) return { title: "앱을 찾을 수 없습니다", robots: { index: false, follow: false } };

  const siteUrl = getSiteUrl();
  const title = app.seo_title || app.name;
  const description = app.seo_description || app.summary || app.tagline;
  const images = app.hero_image_url ? [{ url: app.hero_image_url, alt: app.image_alt }] : undefined;

  return {
    title,
    description,
    keywords: [
      app.name,
      app.category,
      ...app.platforms,
      "HongLabAI",
      "홍랩에이아이",
      "AI 앱",
      "모바일 앱",
    ],
    // Absolute canonical prevents duplicate-content splits between the
    // vercel.app origin and any custom domain added later.
    alternates: { canonical: `/apps/${app.slug}` },
    openGraph: {
      type: "website",
      title,
      description,
      url: `${siteUrl}/apps/${app.slug}`,
      siteName: "HongLabAI (홍랩에이아이)",
      locale: "ko_KR",
      images,
    },
    twitter: {
      card: images ? "summary_large_image" : "summary",
      title,
      description,
      images: images?.map((image) => image.url),
    },
  };
}

export default async function AppDetailPage({ params }: AppDetailPageProps) {
  const { slug } = await params;
  const app = await getPublishedAppBySlug(slug);
  if (!app) notFound();

  const siteUrl = getSiteUrl();
  const links = [
    ["App Store", app.app_store_url],
    ["Google Play", app.play_store_url],
    ["웹·데모", app.web_url],
  ].filter((entry): entry is [string, string] => Boolean(entry[1]));
  const firstUseGuide = firstUseGuides.get(app.slug);
  const devLogPosts = getDevLogPostsByApp(app.slug);
  const feature = features.get(app.slug);
  const focus = devLogPosts.find(p => p.stepNumber === feature?.step);

  const appJsonLd = {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    "@id": `${siteUrl}/apps/${app.slug}#software`,
    name: app.name,
    description: app.summary || app.tagline,
    applicationCategory: app.category,
    operatingSystem: app.platforms.join(", ") || "Web, iOS, Android",
    url: app.web_url || `${siteUrl}/apps/${app.slug}`,
    image: app.hero_image_url ?? undefined,
    author: {
      "@type": "Organization",
      name: "HongLabAI",
      url: siteUrl,
    },
  };

  const breadcrumbsJsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: "홈",
        item: siteUrl,
      },
      {
        "@type": "ListItem",
        position: 2,
        name: "앱 포트폴리오",
        item: `${siteUrl}/apps`,
      },
      {
        "@type": "ListItem",
        position: 3,
        name: app.name,
        item: `${siteUrl}/apps/${app.slug}`,
      },
    ],
  };

  return (
    <div className="min-h-screen bg-paper text-zinc-950">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(appJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbsJsonLd) }}
      />
      <Navbar />
      <main id="main-content" className="px-6 pt-36 pb-24">
        <article className="container mx-auto max-w-4xl">
          <Link
            href="/apps"
            className="mb-8 inline-flex text-sm text-zinc-900 transition-colors hover:text-zinc-950"
          >
            ← 포트폴리오로 돌아가기
          </Link>
          <div className="overflow-hidden rounded-3xl border border-zinc-200 bg-white">
            {app.hero_image_url ? (
              <div className="relative aspect-[16/8] w-full">
                <Image
                  src={app.hero_image_url}
                  alt={app.image_alt}
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 896px"
                  className="object-cover object-top"
                />
              </div>
            ) : null}
            <div className="p-8 md:p-12">
              <div className="mb-8 flex flex-col gap-6 sm:flex-row sm:items-center">
                {app.icon_url ? (
                  <div className="relative h-24 w-24 overflow-hidden rounded-3xl">
                    <Image
                      src={app.icon_url}
                      alt={`${app.name} 아이콘`}
                      fill
                      sizes="96px"
                      className="object-cover"
                    />
                  </div>
                ) : (
                  <div className="flex h-24 w-24 items-center justify-center rounded-3xl bg-zinc-950 font-robot text-4xl font-bold text-accent">
                    {app.name.slice(0, 1)}
                  </div>
                )}
                <div>
                  <p className="mb-2 text-sm font-bold tracking-widest text-zinc-500 uppercase">
                    {productLabels[app.product_status]} · {app.platforms.join(" · ")}
                  </p>
                  <h1 className="text-3xl font-black md:text-5xl">{app.name}</h1>
                  <p className="mt-3 text-lg text-zinc-500">{app.tagline}</p>
                </div>
              </div>
              <p className="mb-8 whitespace-pre-wrap text-lg leading-relaxed text-zinc-600">
                {app.description || app.summary}
              </p>
              <div className="flex flex-wrap gap-3">
                {links.map(([label, url], index) => (
                  <a
                    key={label}
                    href={url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`rounded-xl px-5 py-3 font-bold transition ${
                      index === 0
                        ? "bg-accent text-zinc-950 hover:bg-accent-strong"
                        : "border border-zinc-200 text-zinc-950 hover:border-zinc-950"
                    }`}
                  >
                    {label} ↗
                  </a>
                ))}
              </div>
              {focus && feature && <aside className="mt-8 rounded-2xl bg-zinc-950 p-5 text-white sm:p-7">
                <p className="text-sm font-bold text-lime-200">{feature.observed ? "실제 화면 기록 · 2026. 12. 27." : "독립 실습 · 가상 데이터"}</p>
                <h2 className="mt-2 text-xl font-bold leading-snug">{feature.title}</h2>
                <p className="mt-2 text-sm leading-6 text-zinc-200">{feature.observed ? "입력 조건과 화면 캡처를 대조하고, 결과가 달라질 수 있는 부분을 확인하세요." : "앱을 설치하지 않고도 입력을 바꿔 결과를 비교할 수 있습니다. 실제 앱과 별개로 만든 교육용 예시입니다."}</p>
                <Link className="mt-4 inline-block font-bold text-lime-200 underline underline-offset-4" href={`/dev-log/${app.slug}/${focus.slug}#workshop`}>{feature.observed ? "입력과 관찰 결과 보기" : "사례를 골라 실습하기"}</Link>
              </aside>}
              {firstUseGuide ? (
                <section
                  id="quick-start"
                  aria-labelledby="first-use-title"
                  className="mt-10 scroll-mt-32 border-t border-zinc-200 pt-8"
                >
                  <h2 id="first-use-title" className="text-2xl font-black md:text-3xl">
                    처음 사용하기: {firstUseGuide.title}
                  </h2>
                  <p className="mt-3 leading-relaxed text-zinc-600">{firstUseGuide.intro}</p>
                  <ol className="mt-5 list-decimal space-y-3 pl-5 leading-relaxed text-zinc-700 marker:font-bold">
                    {firstUseGuide.steps.map((step) => (
                      <li key={step} className="pl-1">
                        {step}
                      </li>
                    ))}
                  </ol>
                  <div className="mt-6 rounded-2xl border border-zinc-200 bg-zinc-50 p-5 md:p-6">
                    <h3 className="text-lg font-bold">{firstUseGuide.practice.title}</h3>
                    <p className="mt-2 leading-relaxed text-zinc-600">
                      {firstUseGuide.practice.instructions}
                    </p>
                    <p className="mt-3 whitespace-pre-line leading-relaxed text-zinc-900">
                      {firstUseGuide.practice.example}
                    </p>
                    <p className="mt-3 leading-relaxed text-zinc-700">
                      <strong>결과 확인:</strong> {firstUseGuide.practice.result}
                    </p>
                    {firstUseGuide.note ? (
                      <p className="mt-3 border-t border-zinc-200 pt-3 text-sm leading-relaxed text-zinc-600">
                        <strong>참고:</strong> {firstUseGuide.note}
                      </p>
                    ) : null}
                  </div>
                </section>
              ) : null}

              {devLogPosts.length > 0 ? (
                <section
                  aria-labelledby="app-devlog-title"
                  className="mt-10 border-t border-zinc-200 pt-8"
                >
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <div>
                      <h2 id="app-devlog-title" className="text-2xl font-black md:text-3xl">
                        앱 설계 노트 ({devLogPosts.length}편)
                      </h2>
                      <p className="mt-2 text-sm leading-relaxed text-zinc-600">
                        {app.name}의 주요 기능을 중심으로 설계와 구현 원리를 설명하고, 동작을 점검하는 예시를 소개합니다.
                      </p>
                    </div>
                    <Link
                      href={`/dev-log?app=${app.slug}`}
                      className="rounded-full border border-zinc-300 bg-white px-4 py-2 text-xs font-bold text-zinc-900 hover:border-zinc-950 transition"
                    >
                      전체 폴더 열기 →
                    </Link>
                  </div>
                  <ol className="mt-6 grid gap-3 sm:grid-cols-2">
                    {devLogPosts.map((post) => (
                      <li key={post.id}>
                        <Link
                          href={`/dev-log/${post.appSlug}/${post.slug}`}
                          className="block h-full rounded-2xl border border-zinc-200 bg-zinc-50/70 p-4 transition hover:border-lime-500 hover:bg-white"
                        >
                          <div className="flex items-center gap-2 text-[11px] font-bold">
                            <span className="rounded bg-zinc-950 px-2 py-0.5 font-mono text-accent">
                              STEP {String(post.stepNumber).padStart(2, "0")}
                            </span>
                            <span className="text-lime-800">{post.stage}</span>
                          </div>
                          <p className="mt-2 text-sm font-bold text-zinc-950 leading-snug">
                            {post.title}
                          </p>
                          <p className="mt-1.5 line-clamp-2 text-xs leading-relaxed text-zinc-600">
                            {post.summary}
                          </p>
                        </Link>
                      </li>
                    ))}
                  </ol>
                </section>
              ) : null}
            </div>
          </div>
        </article>
      </main>
      <Footer />
    </div>
  );
}
