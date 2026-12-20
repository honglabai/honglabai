import PublisherScript from "@/components/PublisherScript";
import { CacheLab, RankLab } from "@/components/board/GuideLab";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { EDITORIAL_ARTICLES, EDITORIAL_AUTHOR, EDITORIAL_REVISED } from "@/domain/board/editorial";
import { getSiteUrl } from "@/lib/site-url";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return EDITORIAL_ARTICLES.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const post = EDITORIAL_ARTICLES.find((item) => item.slug === slug);
  if (!post) return { robots: { index: false, follow: false } };
  const url = `/ai-board/${slug}`;
  return {
    title: post.title,
    description: post.summary,
    alternates: { canonical: url },
    openGraph: {
      title: `${post.title} | HongLabAI`,
      description: post.summary,
      type: "article",
      url,
      publishedTime: `${post.firstPublished}T00:00:00+09:00`,
      modifiedTime: `${EDITORIAL_REVISED}T00:00:00+09:00`,
      authors: [getSiteUrl() + "/about"],
    },
  };
}

export default async function BoardPostPage({ params }: Props) {
  const { slug } = await params;
  const post = EDITORIAL_ARTICLES.find((item) => item.slug === slug);
  if (!post) notFound();

  const siteUrl = getSiteUrl();
  const author = { "@type": "Organization", name: EDITORIAL_AUTHOR, url: `${siteUrl}/about` };
  const structuredData = {
    "@context": "https://schema.org",
    "@type": "TechArticle",
    headline: post.title,
    description: post.summary,
    mainEntityOfPage: `${siteUrl}/ai-board/${slug}`,
    author,
    publisher: author,
    datePublished: `${post.firstPublished}T00:00:00+09:00`,
    dateModified: `${EDITORIAL_REVISED}T00:00:00+09:00`,
    inLanguage: "ko-KR",
  };
  const related = EDITORIAL_ARTICLES.filter((item) => item.topic === post.topic && item.slug !== slug);

  return (
    <div className="min-h-screen bg-paper text-zinc-950">
      <PublisherScript />
      <Navbar />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData).replace(/</g, "\\u003c") }} />
      <main id="main-content" className="mx-auto max-w-4xl px-6 pt-32 pb-20">
        <nav aria-label="현재 위치" className="mb-5 text-sm text-zinc-600">
          <Link href="/" className="underline underline-offset-4">홈</Link> / <Link href="/ai-board" className="underline underline-offset-4">AI 활용 기술 가이드</Link> / {post.topic}
        </nav>
        <article className="rounded-3xl border border-zinc-200 bg-white p-5 sm:p-10">
          <header className="border-b border-zinc-200 pb-6">
            <h1 className="text-2xl leading-tight font-black tracking-tight sm:text-4xl">{post.title}</h1>
            <p className="mt-4 text-lg leading-7 text-zinc-700">{post.summary}</p>
            <p className="mt-5 text-sm text-zinc-600">
              <Link href="/about#editorial" className="font-semibold underline underline-offset-4">{EDITORIAL_AUTHOR}</Link>
              {" · 처음 게시 "}<time dateTime={post.firstPublished}>{post.firstPublished}</time>
              {" · 수정 "}<time dateTime={EDITORIAL_REVISED}>{EDITORIAL_REVISED}</time>
            </p>
            {(slug === "hybrid-search-rag-architecture" || slug === "semantic-caching-70-percent-cost-reduction") && (
              <a className="mt-5 inline-block rounded-full bg-zinc-950 px-5 py-3 text-sm font-bold text-lime-200" href="#lab">입력값을 바꿔 직접 계산하기</a>
            )}
          </header>
          {post.correction && <p className="mt-6 rounded-xl border border-lime-200 bg-lime-50 px-4 py-3 text-sm leading-6 text-zinc-800"><strong>정정 안내</strong>{" · "}{post.correction}</p>}
          {post.sections.map((section) => (
            <section key={section.title} className="mt-8 space-y-3">
              <h2 className="text-xl font-bold sm:text-2xl">{section.title}</h2>
              {section.paragraphs.map((paragraph) => <p key={paragraph} className="leading-7 text-zinc-700">{paragraph}</p>)}
            </section>
          ))}
          {slug === "hybrid-search-rag-architecture" && <RankLab />}
          {slug === "semantic-caching-70-percent-cost-reduction" && <CacheLab />}
          {post.example && (
            <section className="mt-8 space-y-3">
              <h2 className="text-xl font-bold sm:text-2xl">직접 실행해 보기</h2>
              <pre aria-label="예제 코드" className="whitespace-pre-wrap wrap-anywhere rounded-xl bg-zinc-950 p-4 text-sm leading-relaxed text-lime-200"><code>{post.example.code}</code></pre>
              <p className="leading-7 text-zinc-700"><strong>예상 결과:</strong> {post.example.expected}</p>
            </section>
          )}
          {post.references && (
            <section className="mt-8 space-y-3">
              <h2 className="text-xl font-bold">참고 문서</h2>
              <ul className="list-disc space-y-2 pl-5">
                {post.references.map((reference) => <li key={reference.href}><a href={reference.href} className="text-lime-800 underline underline-offset-4">{reference.label}</a></li>)}
              </ul>
            </section>
          )}
          <footer className="mt-8 border-t border-zinc-200 pt-5 text-sm leading-6 text-zinc-600">
            내용 오류나 재현되지 않는 부분은 <Link href="/contact" className="font-semibold text-lime-800 underline underline-offset-4">문의 페이지</Link>로 알려주세요.
          </footer>
        </article>
        {related.length > 0 && (
          <section className="mt-8">
            <h2 className="text-xl font-bold">이어서 읽기</h2>
            <ul className="mt-3 space-y-2">
              {related.map((item) => <li key={item.slug}><Link href={`/ai-board/${item.slug}`} className="text-lime-800 underline underline-offset-4">{item.title}</Link></li>)}
            </ul>
          </section>
        )}
      </main>
      <Footer />
    </div>
  );
}
