import PublisherScript from "@/components/PublisherScript";
import { FieldLab } from "@/components/FieldLab";
import Link from "next/link";
import Contact from "@/components/Contact";
import Features from "@/components/Features";
import FeaturedApps from "@/components/FeaturedApps";
import Footer from "@/components/Footer";
import Navbar from "@/components/Navbar";
import ScrollReveal from "@/components/ScrollReveal";
import ScrollVideoHero from "@/components/ScrollVideoHero";
import { getPublishedApps } from "@/server/apps";

export const revalidate = 60;

const startGuides = [
  { slug: "cuenote", title: "CueNote로 발표 리허설하기", description: "짧은 발표 원고를 읽으면서 화면의 글자 크기와 스크롤 속도를 맞춥니다." },
  { slug: "korean-crossword-puzzle", title: "가로세로 낱말퍼즐의 교차점 찾기", description: "단서의 답을 적고 가로·세로에서 공유하는 한 글자로 다음 답을 좁힙니다." },
  { slug: "my-love-sudoku", title: "내사랑 스도쿠에서 첫 칸 결정하기", description: "가로줄, 세로줄, 3×3 구역을 대조해 숫자가 하나로 좁혀지는 칸을 찾습니다." },
];

const homeFaqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: [
    {
      "@type": "Question",
      name: "HongLabAI에서는 어떤 AI 개발 및 기술 서비스를 제공하나요?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "거대언어모델(LLM) 기반 솔루션, RAG(검색 증강 생성) 사내 지식 검색 엔진, 기업 맞춤형 24/7 AI 상담 챗봇, 비정형 PDF/계약서 데이터 추출 자동화 파이프라인 및 풀스택 반응형 웹/앱 개발 서비스를 제공합니다.",
      },
    },
    {
      "@type": "Question",
      name: "AI 도입 및 외주 개발 프로젝트의 일반적인 소요 기간은 어떻게 되나요?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "프로젝트의 범위, 데이터 준비 상태, 외부 시스템 연동과 검증 요구사항에 따라 달라집니다. 문의 시 목표와 필요한 기능을 알려주시면 기술 타당성을 검토해 일정과 범위를 협의합니다.",
      },
    },
    {
      "@type": "Question",
      name: "기존 사내 시스템이나 데이터베이스에 AI 기능을 연동할 수 있나요?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "기존 REST API나 PostgreSQL·MySQL 데이터베이스의 접근 권한과 데이터 반출 기준을 먼저 확인합니다. 그 범위 안에서 조회만 필요한지, 승인 후 기록을 변경해야 하는지에 따라 연동 방식을 제안합니다.",
      },
    },
    {
      "@type": "Question",
      name: "개발 의뢰 및 견적 상담은 어떻게 신청하나요?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "웹사이트 상단의 '문의하기' 메뉴 또는 공식 이메일(honglabai@gmail.com)을 통해 프로젝트 개요를 남겨주시면 기술 타당성과 필요한 개발 범위를 검토해 안내해 드립니다.",
      },
    },
  ],
};

export default async function HomePage() {
  const portfolioApps = (await getPublishedApps()).filter(app => app.product_status === "live");

  return (
    <div className="min-h-screen bg-paper text-zinc-950">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(homeFaqJsonLd) }}
      />
      <link rel="preload" as="image" href="/media/hero-poster.webp" fetchPriority="high" />
      <PublisherScript />
      <Navbar />
      <ScrollReveal />
      <main id="main-content">
        <ScrollVideoHero
          src="/media/hero-scroll.mp4"
          poster="/media/hero-poster.webp"
          eyebrow="AI Software & Consulting"
          headline={
            <>
              인간을 널리 이롭게!
              <br />
              <span className="font-robot tracking-wide text-zinc-950">
                HongLab<span className="text-zinc-500">AI</span>
              </span>
            </>
          }
          description="묶음 상품은 배송비를 더해도 저렴할까요? 내 원고는 2분 안에 읽을 수 있을까요? 직접 계산하고 앱을 만든 과정을 살펴보세요."
          apps={portfolioApps}
        >
          <Link
            href="#field-lab"
            className="group inline-flex items-center justify-center gap-2 rounded-full bg-accent px-8 py-4 text-base font-bold text-zinc-950 shadow-[0_18px_36px_-14px_rgba(180,212,49,0.7)] transition-all duration-300 ease-out hover:-translate-y-0.5 hover:bg-accent-strong active:scale-[0.98] sm:text-lg"
          >
            생활 계산기 열기
            <span aria-hidden="true" className="transition-transform duration-300 group-hover:translate-x-1">
              →
            </span>
          </Link>
          <Link
            href="/apps"
            className="inline-flex items-center justify-center rounded-full border border-zinc-300 bg-white/70 px-8 py-4 text-base font-bold text-zinc-900 backdrop-blur-sm transition-all duration-300 ease-out hover:-translate-y-0.5 hover:border-zinc-950 active:scale-[0.98] sm:text-lg"
          >
            만든 앱 둘러보기
          </Link>
        </ScrollVideoHero>

        <div className="px-5 pt-8 sm:px-6"><FieldLab />
          <nav aria-label="AI 실습 바로가기" className="mx-auto flex max-w-6xl flex-wrap gap-4 border-t border-zinc-200 py-5 text-sm font-bold text-lime-800">
            <Link href="/ai-board/hybrid-search-rag-architecture#lab" className="underline underline-offset-4">두 검색 결과를 합쳐 순위 비교하기</Link>
            <Link href="/ai-board/semantic-caching-70-percent-cost-reduction#lab" className="underline underline-offset-4">AI 응답 재사용 손익분기점 구하기</Link>
            <Link href="/dev-log#experiments" className="underline underline-offset-4">공개 앱 관찰 기록 3건과 입력 실습 9개 보기</Link>
            <Link href="/dev-log#note-index" className="underline underline-offset-4">앱별 설계 노트와 점검표 찾기</Link>
          </nav>
        </div>
        <FeaturedApps apps={portfolioApps} />
        <section id="start-guides" aria-labelledby="start-guides-title" className="mx-auto max-w-6xl px-6 py-12">
          <h2 id="start-guides-title" className="text-2xl font-bold tracking-tight sm:text-3xl">앱 사용 가이드</h2>
          <p className="mt-3 max-w-2xl leading-7 text-zinc-700">앱을 열기 전에 짧은 연습 예제로 조작법과 확인할 결과를 살펴보세요.</p>
          <ul className="mt-6 grid gap-4 sm:grid-cols-3">
            {startGuides.map((guide) => (
              <li key={guide.slug} className="rounded-2xl border border-zinc-200 bg-white p-5">
                <h3 className="text-base font-bold">
                  <Link href={`/apps/${guide.slug}#quick-start`} className="underline decoration-lime-500 decoration-2 underline-offset-4 hover:text-lime-800">{guide.title}</Link>
                </h3>
                <p className="mt-2 text-sm leading-6 text-zinc-700">{guide.description}</p>
              </li>
            ))}
          </ul>
          <div className="mt-6 flex flex-wrap items-center gap-6">
            <Link href="/apps" className="inline-block font-semibold text-lime-800 underline underline-offset-4">12개 앱의 첫 사용 실습 보기</Link>
            <Link href="/dev-log" className="inline-block font-semibold text-lime-800 underline underline-offset-4">앱별 설계 노트와 점검 예시 보기</Link>
            <Link href="/ai-board" className="inline-block font-semibold text-lime-800 underline underline-offset-4">AI 활용 기술 가이드 보기</Link>
          </div>
        </section>
        <Features />
        <section aria-labelledby="home-faq-title" className="mx-auto max-w-4xl px-6 py-16">
          <h2 id="home-faq-title" className="text-2xl font-bold tracking-tight">AI 개발 및 기술 컨설팅 자주 묻는 질문</h2>
          <div className="mt-8 space-y-6">
            {homeFaqJsonLd.mainEntity.map((faq) => (
              <div key={faq.name}>
                <h3 className="text-lg font-semibold">{faq.name}</h3>
                <p className="mt-2 leading-7 text-zinc-600">{faq.acceptedAnswer.text}</p>
              </div>
            ))}
          </div>
          <p className="mt-8"><Link href="/contact" className="font-semibold text-lime-800 underline underline-offset-4">프로젝트 문의하기</Link></p>
        </section>
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
