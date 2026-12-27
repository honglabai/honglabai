import type { Metadata } from "next";
import Link from "next/link";
import Footer from "@/components/Footer";
import Navbar from "@/components/Navbar";
import { getSiteUrl } from "@/lib/site-url";

export const metadata: Metadata = {
  title: "회사 소개 및 기술 전문성 | HongLabAI",
  description:
    "HongLabAI의 설립 목적, AI 소프트웨어 엔지니어링 원칙, 기술 콘텐츠 편집 기준 및 비즈니스 거버넌스를 소개합니다.",
  keywords: [
    "HongLabAI 소개",
    "홍랩에이아이",
    "AI 엔지니어링",
    "홍은선 대표",
    "AI 소프트웨어 스튜디오",
    "LLM 컨설팅",
    "RAG 시스템",
  ],
  alternates: { canonical: "/about" },
  openGraph: {
    type: "website",
    title: "회사 소개 및 기술 전문성 | HongLabAI",
    description:
      "HongLabAI는 비즈니스 현장에서 실제로 작동하는 고품질 AI 솔루션과 차세대 웹/앱 서비스를 연구·개발합니다.",
    url: "/about",
    siteName: "HongLabAI (홍랩에이아이)",
    locale: "ko_KR",
  },
};

const domains = [
  {
    icon: "🧠",
    title: "거대언어모델(LLM) 엔지니어링",
    description: "단순 API 호출을 넘어 Structured Outputs, 시스템 프롬프트 가드레일, 멀티 에이전트 루프를 엔터프라이즈 환경에 적용합니다.",
  },
  {
    icon: "🔍",
    title: "하이브리드 RAG & 검색 엔진",
    description: "BM25 형태소 분석과 고차원 벡터 임베딩을 상호 순위 융합(RRF)하여 지식 검색 정확도를 극한으로 끌어올립니다.",
  },
  {
    icon: "⚡",
    title: "비즈니스 DX & 워크플로우 자동화",
    description: "24/7 고객 상담 챗봇, 비정형 PDF/계약서 데이터 추출 파이프라인으로 반복 작업을 자동화하고 사람이 확인해야 할 단계를 설계합니다.",
  },
  {
    icon: "🚀",
    title: "풀스택 차세대 웹 애플리케이션",
    description: "Next.js App Router, Vercel AI SDK 실시간 스트리밍, 반응형 모바일 웹 게임을 기획부터 배포까지 원스톱으로 제작합니다.",
  },
];

const editorialStandards = [
  {
    number: "01",
    title: "예제와 실제 운영 결과의 구분",
    description: "연습용 입력은 가상 예제로 명시하고, 운영 결과인 경우 확인한 환경과 적용 범위를 함께 밝힙니다.",
  },
  {
    number: "02",
    title: "수치의 근거 확인",
    description: "속도·정확도·비용을 비교할 때는 측정 조건, 표본과 산정 방법을 제시합니다. 확인할 수 없는 성과 수치는 게시하지 않습니다.",
  },
  {
    number: "03",
    title: "실행 방법과 정정 기록",
    description: "따라 할 수 있는 글에는 입력과 예상 결과를 적습니다. 중대한 오류를 고친 글에는 바뀐 내용과 수정일을 표시합니다.",
  },
];

export default function AboutPage() {
  const siteUrl = getSiteUrl();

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
        name: "회사 소개",
        item: `${siteUrl}/about`,
      },
    ],
  };

  const aboutJsonLd = {
    "@context": "https://schema.org",
    "@type": "AboutPage",
    name: "About HongLabAI",
    description: "HongLabAI 회사 소개 및 AI 엔지니어링 운영 원칙",
    url: `${siteUrl}/about`,
    mainEntity: {
      "@type": "Organization",
      name: "HongLabAI",
      url: siteUrl,
      founder: {
        "@type": "Person",
        name: "홍은선",
      },
    },
  };

  return (
    <div className="min-h-screen bg-paper text-zinc-950">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbsJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(aboutJsonLd) }}
      />
      <Navbar />
      <main id="main-content" className="relative overflow-hidden px-6 pt-36 pb-24">
        {/* Background ambient lighting */}
        <div className="pointer-events-none absolute top-0 left-1/2 h-96 w-96 -translate-x-1/2 rounded-full bg-accent/15 blur-[120px]" />

        <div className="container relative mx-auto max-w-4xl space-y-16">
          {/* Header */}
          <div>
            <p className="mb-3 text-xs font-bold tracking-[0.28em] text-zinc-500 uppercase flex items-center gap-2">
              <span className="h-1.5 w-1.5 rounded-full bg-accent-strong" />
              About HongLabAI
            </p>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black text-zinc-950 leading-tight tracking-tight">
              아이디어가 실제로 작동하는
              <br />
              <span className="text-lime-700">검증된 제품</span>이 될 때까지.
            </h1>
            <p className="mt-6 text-base sm:text-lg leading-relaxed text-zinc-600">
              홍랩에이아이(HongLabAI)는 AI 기술과 현대 소프트웨어 엔지니어링을 결합하여,
              실제 비즈니스 현장에서 안정적으로 운영되는 디지털 솔루션과 웹 서비스를 연구·개발하는 AI 소프트웨어 스튜디오입니다.
            </p>
          </div>

          {/* Core Research & Technical Domains */}
          <div>
            <h2 className="text-2xl sm:text-3xl font-black text-zinc-950 mb-6">
              주요 핵심 기술 및 연구 분야
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {domains.map((item) => (
                <div
                  key={item.title}
                  className="rounded-3xl border border-zinc-200 bg-white p-6 sm:p-8 shadow-xs"
                >
                  <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-zinc-100 text-xl mb-4">
                    {item.icon}
                  </span>
                  <h3 className="text-lg font-bold text-zinc-950 mb-2">{item.title}</h3>
                  <p className="text-xs sm:text-sm leading-relaxed text-zinc-600">
                    {item.description}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Editorial Guidelines (E-E-A-T) */}
          <div id="editorial" className="scroll-mt-28 rounded-3xl border border-zinc-200 bg-zinc-900 p-8 sm:p-10 text-white">
            <div className="mb-8">
              <span className="rounded-full bg-accent/20 px-3 py-1 text-xs font-bold text-accent">
                콘텐츠 운영
              </span>
              <h2 className="mt-3 text-2xl sm:text-3xl font-black">
                HongLabAI 기술 콘텐츠 편집 기준
              </h2>
              <p className="mt-2 text-xs sm:text-sm text-zinc-400 leading-relaxed">
                글의 작성·수정 주체는 HongLabAI입니다. 기술 문서의 정리와 예제 작성에는 생성형 AI를 활용합니다. 예시와 측정 결과를 구분하고, 독자가 확인할 수 있는 입력과 판단 기준을 함께 적습니다. 오류는 <Link href="/contact" className="text-accent underline">문의 페이지</Link>로 글 주소와 함께 알려주세요.
              </p>
              <p className="mt-3 text-sm leading-6 text-zinc-300">
                <strong>2026. 12. 28. 관찰 기록과 입력 실습</strong> · <Link href="/dev-log#experiments" className="text-accent underline">앱별 대표 노트</Link>에 PX 구매 가이드·큐노트·슬기로운 병영생활의 공개 화면과 입력 조건을 남겼습니다. 다른 9개 앱의 실습 40개 사례는 실제 앱의 시험 결과가 아니라 설계 원리를 따로 계산해 보는 예제입니다. 이어 <Link href="/dev-log#note-index" className="text-accent underline">나머지 설계 노트 108편</Link>에도 글마다 다른 가상 입력·재현 절차·기대 결과·경계 조건을 넣었습니다.
              </p>
              <p className="mt-3 text-sm leading-6 text-zinc-300">
                <strong>2026. 12. 27. 실습 추가</strong> · <Link href="/#field-lab" className="text-accent underline">생활 계산기 3종</Link>과 <Link href="/dev-log#note-index" className="text-accent underline">앱별 점검표</Link>를 공개했습니다. 설계 노트마다 구현 항목을 직접 확인하고 기대 동작과 관찰 결과를 텍스트 파일로 남길 수 있습니다.
              </p>
              <details className="mt-3 rounded-xl border border-zinc-600 p-4 text-sm leading-6 text-zinc-200">
                <summary className="cursor-pointer font-bold text-white">계산기 검산 기록과 재현 방법</summary>
                <p className="mt-3">2026년 12월 27일 배포 전 브라우저에서 예제 값을 바꿔 확인한 결과입니다. 실제 매장 가격이나 발행처의 쿠폰 유효성, 개인의 발화 속도를 측정한 결과는 아닙니다.</p>
                <ul className="mt-3 list-disc space-y-2 pl-5">
                  <li>단가 반올림: 낱개 3,000원과 3개 8,400원을 비교했습니다. 배송비 600원은 동액, 599원은 온라인이 1원 저렴했습니다. 개당 가격을 원 단위로 먼저 반올림하면 이 차이가 사라집니다.</li>
                  <li>시간 제한: 640자, 분당 320자, 휴식 20초에서 총 140초였습니다. 제한이 120초라면 낭독에 쓸 수 있는 100초에 맞춰 최대 533자입니다. 속도 0은 계산하지 않고 입력 안내를 표시했습니다.</li>
                  <li>윤일 경계: 만료일을 2028년 2월 29일로 두고 기준일을 2월 28일에서 3월 1일까지 하루씩 옮겼습니다. 하루 남음, 당일까지 가능, 하루 지남 순으로 표시됐습니다.</li>
                </ul>
              </details>
              <p className="mt-3 text-sm leading-6 text-zinc-300">
                <strong>2026. 12. 21. 수정</strong> · 앱 설계 노트의 측정 조건이 없는 성능 수치와 보장 표현을 정리하고, 결과 보고 대신 직접 해 볼 수 있는 점검 예시를 실었습니다. 공용 홍보 이미지는 개별 기능의 증빙으로 쓰지 않습니다.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {editorialStandards.map((std) => (
                <div key={std.number} className="rounded-2xl bg-zinc-800/80 p-5 border border-zinc-700/60">
                  <span className="font-mono text-2xl font-black text-accent">{std.number}</span>
                  <h3 className="mt-2 text-base font-bold text-white mb-2">{std.title}</h3>
                  <p className="text-xs text-zinc-300 leading-relaxed">{std.description}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Organization & Representative Information */}
          <div className="rounded-3xl border border-zinc-200 bg-white p-8 sm:p-10 shadow-xs">
            <h2 className="text-2xl font-black text-zinc-950 mb-6">
              사업자 정보 및 거버넌스
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs sm:text-sm leading-relaxed text-zinc-600">
              <div>
                <span className="font-bold text-zinc-900">상호명:</span> 홍랩에이아이 (HongLabAI)
              </div>
              <div>
                <span className="font-bold text-zinc-900">대표자:</span> 홍은선
              </div>
              <div>
                <span className="font-bold text-zinc-900">사업자 등록번호:</span> 571-22-02410
              </div>
              <div>
                <span className="font-bold text-zinc-900">대표 이메일:</span>{" "}
                <a href="mailto:honglabai@gmail.com" className="text-zinc-950 underline hover:text-lime-700">
                  honglabai@gmail.com
                </a>
              </div>
              <div className="sm:col-span-2">
                <span className="font-bold text-zinc-900">주요 사업:</span> AI 소프트웨어 개발, 클라우드 아키텍처 컨설팅, 웹·모바일 디지털 제품 기획 및 제작
              </div>
            </div>

            <div className="mt-8 pt-6 border-t border-zinc-100 flex flex-wrap gap-4 text-xs font-semibold text-zinc-500">
              <Link href="/privacy" className="hover:text-zinc-950 underline">개인정보처리방침</Link>
              <span>·</span>
              <Link href="/terms" className="hover:text-zinc-950 underline">서비스 이용약관</Link>
              <span>·</span>
              <Link href="/contact" className="hover:text-zinc-950 underline">프로젝트 문의</Link>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
