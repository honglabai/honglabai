import type { Metadata } from "next";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { EDITORIAL_ARTICLES, EDITORIAL_TOPICS } from "@/domain/board/editorial";

export const metadata: Metadata = {
  title: "AI 활용 기술 가이드",
  description: "작은 예제와 예상 결과로 AI 응답, 문서 검색, 업무 자동화, 품질 평가, 웹 모션을 살펴보는 홍랩에이아이 기술 가이드입니다.",
  alternates: { canonical: "/ai-board" },
};

export default function AiBoardPage() {
  return (
    <div className="min-h-screen bg-paper text-zinc-950">
      <Navbar />
      <main id="main-content" className="mx-auto max-w-6xl px-6 pt-32 pb-20">
        <header className="rounded-3xl border border-zinc-200 bg-white p-7 sm:p-10">
          <p className="text-sm font-bold text-lime-800">HongLabAI 기술 노트</p>
          <h1 className="mt-2 text-3xl font-black tracking-tight sm:text-5xl">AI 활용 기술 가이드</h1>
          <p className="mt-4 max-w-2xl leading-7 text-zinc-700">
            AI의 답을 앱에서 검증하는 법부터 문서 검색, 상담원 연결, 웹 모션까지 작은 예제부터 따라 해 보세요. 예제에서 관찰한 결과와 실제 운영에서 따로 검증할 내용을 구분했습니다.
          </p>
          <Link href="/about#editorial" className="mt-4 inline-block font-semibold text-lime-800 underline underline-offset-4">콘텐츠 편집 기준</Link>
        </header>
        <section aria-labelledby="labs-heading" className="my-8">
          <h2 id="labs-heading" className="text-xl font-bold">브라우저에서 바로 실습하기</h2>
          <p className="mt-2 text-sm text-zinc-700">가입이나 API 키 없이 예제 값만 바꿔 보세요. 입력은 서버로 보내지 않습니다.</p>
          <div className="mt-4 grid gap-3 sm:grid-cols-2">
            <Link href="/ai-board/hybrid-search-rag-architecture#lab" className="rounded-2xl bg-zinc-950 p-5 font-bold leading-7 text-white hover:text-lime-200">검색 순위 실험 <span className="mt-1 block text-sm font-normal text-zinc-200">두 목록에서 2위인 문서가 1위가 되는 이유</span></Link>
            <Link href="/ai-board/semantic-caching-70-percent-cost-reduction#lab" className="rounded-2xl border border-lime-300 bg-lime-100 p-5 font-bold leading-7 hover:border-lime-700">캐시 비용 계산기 <span className="mt-1 block text-sm font-normal text-zinc-800">조회·검토 비용까지 포함한 손익분기점 찾기</span></Link>
          </div>
        </section>
        <nav aria-label="가이드 주제" className="mt-6 flex flex-wrap gap-3">
          {EDITORIAL_TOPICS.map((topic, index) => (
            <a key={topic} href={`#topic-${index}`} className="rounded-full border border-zinc-200 bg-white px-4 py-2 text-sm font-semibold text-zinc-800 hover:border-lime-600">{topic}</a>
          ))}
        </nav>
        {EDITORIAL_TOPICS.map((topic, index) => (
          <section key={topic} id={`topic-${index}`} className="mt-12 scroll-mt-28" aria-labelledby={`title-${index}`}>
            <h2 id={`title-${index}`} className="mb-5 text-2xl font-bold">{topic}</h2>
            <ul className="grid gap-4 sm:grid-cols-2">
              {EDITORIAL_ARTICLES.filter((post) => post.topic === topic).map((post) => (
                <li key={post.slug}>
                  <article className="h-full rounded-2xl border border-zinc-200 bg-white p-5 sm:p-6">
                    <h3 className="text-lg font-bold">
                      <Link href={`/ai-board/${post.slug}`} className="text-zinc-950 underline decoration-lime-500 decoration-2 underline-offset-4 hover:text-lime-800">{post.title}</Link>
                    </h3>
                    <p className="mt-3 text-sm leading-6 text-zinc-700">{post.summary}</p>
                  </article>
                </li>
              ))}
            </ul>
          </section>
        ))}
      </main>
      <Footer />
    </div>
  );
}
