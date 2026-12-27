import WorkedExample from "@/components/devlog/WorkedExample";
import { getWorkedExample } from "@/domain/devlog/expansions";
import ObservedRun from "@/components/ObservedRun";
import WorkshopRunner from "@/components/WorkshopRunner";
import { features } from "@/domain/board/workshops";
import { CheckRecord, FieldLab } from "@/components/FieldLab";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { getSiteUrl } from "@/lib/site-url";
import {
  ALL_DEVLOG_POSTS,
  DEVLOG_APP_FOLDERS,
  DEVLOG_REVISED,
  getDevLogAppFolder,
  getDevLogPost,
  getDevLogPostsByApp,
} from "@/domain/devlog/index";

type Params = { appSlug: string; postSlug: string };

export function generateStaticParams(): Params[] {
  return ALL_DEVLOG_POSTS.map((post) => ({
    appSlug: post.appSlug,
    postSlug: post.slug,
  }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<Params>;
}): Promise<Metadata> {
  const { appSlug, postSlug } = await params;
  const post = getDevLogPost(appSlug, postSlug);
  const folder = getDevLogAppFolder(appSlug);

  if (!post || !folder) {
    return { title: "개발 과정 게시물을 찾을 수 없습니다" };
  }

  return {
    title: `[${folder.shortName} STEP ${String(post.stepNumber).padStart(2, "0")}] ${post.title}`,
    description: post.summary,
    alternates: { canonical: `/dev-log/${post.appSlug}/${post.slug}` },
    openGraph: {
      type: "article", locale: "ko_KR", title: post.title, description: post.summary,
      url: `/dev-log/${post.appSlug}/${post.slug}`, images: [post.heroImage],
      modifiedTime: `${DEVLOG_REVISED}T00:00:00+09:00`,
    },
  };
}

export default async function DevLogPostDetailPage({
  params,
}: {
  params: Promise<Params>;
}) {
  const { appSlug, postSlug } = await params;
  const post = getDevLogPost(appSlug, postSlug);
  const folder = getDevLogAppFolder(appSlug);

  if (!post || !folder) {
    notFound();
  }

  const workedExample = getWorkedExample(post.id);
  const siblingPosts = getDevLogPostsByApp(appSlug);
  const feature = features.get(appSlug);
  const focus = siblingPosts.find(p => p.stepNumber === feature?.step);
  const featured = focus?.slug === post.slug;
  const sharedCover = post.heroImage === folder.coverImage || siblingPosts.filter((item) => item.heroImage === post.heroImage).length > 1;
  const currentIdx = siblingPosts.findIndex((p) => p.slug === post.slug);
  const prevPost = currentIdx > 0 ? siblingPosts[currentIdx - 1] : null;
  const nextPost =
    currentIdx >= 0 && currentIdx < siblingPosts.length - 1
      ? siblingPosts[currentIdx + 1]
      : null;

  const siteUrl = getSiteUrl();
  const articleUrl = `${siteUrl}/dev-log/${post.appSlug}/${post.slug}`;
  const articleJsonLd = {
    "@context": "https://schema.org",
    "@type": "TechArticle",
    headline: post.title,
    description: post.summary,
    image: `${siteUrl}${post.heroImage}`,
    datePublished: `${post.date}T00:00:00+09:00`,
    dateModified: `${DEVLOG_REVISED}T00:00:00+09:00`,
    inLanguage: "ko-KR",
    mainEntityOfPage: articleUrl,
    author: {
      "@type": "Organization",
      name: "HongLabAI",
      url: `${siteUrl}/about`,
    },
    publisher: {
      "@type": "Organization",
      name: "HongLabAI",
      url: siteUrl,
      logo: {
        "@type": "ImageObject",
        url: `${siteUrl}/icon.svg`,
      },
    },
    keywords: post.tags.join(", "),
  };

  const breadcrumbJsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "홈", item: siteUrl },
      { "@type": "ListItem", position: 2, name: "앱 설계 노트", item: `${siteUrl}/dev-log` },
      { "@type": "ListItem", position: 3, name: folder.name, item: `${siteUrl}/dev-log?app=${folder.appSlug}` },
      { "@type": "ListItem", position: 4, name: post.title, item: articleUrl },
    ],
  };

  return (
    <div className="min-h-screen bg-paper text-zinc-950">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />
      <Navbar />
      <main id="main-content" className="mx-auto max-w-7xl px-4 sm:px-6 pt-28 pb-24">
        {/* Breadcrumb */}
        <nav aria-label="경로" className="mb-6 flex flex-wrap items-center gap-2 text-xs font-semibold text-zinc-500">
          <Link href="/dev-log" className="hover:text-zinc-950">
            앱 설계 노트
          </Link>
          <span>/</span>
          <Link
            href={`/dev-log?app=${folder.appSlug}`}
            className="hover:text-zinc-950"
          >
            {folder.icon} {folder.name}
          </Link>
          <span>/</span>
          <span className="text-zinc-900">
            STEP {String(post.stepNumber).padStart(2, "0")}
          </span>
        </nav>

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 items-start">
          {/* Left Sticky Sidebar: Current App's 10 Steps + Other 11 App Folders */}
          <aside className="order-2 lg:order-1 lg:col-span-4 xl:col-span-3 space-y-4 lg:sticky lg:top-24 lg:max-h-[calc(100dvh-7rem)] lg:overflow-y-auto">
            <div className="rounded-2xl border border-zinc-200 bg-white p-4 shadow-sm">
              <div className="mb-3 flex items-center justify-between border-b border-zinc-100 pb-2.5">
                <Link
                  href={`/dev-log?app=${folder.appSlug}`}
                  className="flex items-center gap-1.5 text-xs font-bold text-zinc-950 hover:text-lime-800"
                >
                  <span>📂</span>
                  <span>{folder.icon} {folder.shortName}</span>
                </Link>
                <span className="rounded-full bg-zinc-950 px-2 py-0.5 text-[10px] font-bold text-accent">
                  {siblingPosts.length}편
                </span>
              </div>
              <ol className="space-y-1">
                {siblingPosts.map((item) => {
                  const isCurrent = item.slug === post.slug;
                  return (
                    <li key={item.id}>
                      <Link
                        href={`/dev-log/${item.appSlug}/${item.slug}`}
                        className={`flex items-start gap-2 rounded-xl px-2.5 py-2 text-xs leading-snug transition ${
                          isCurrent
                            ? "bg-zinc-950 font-bold text-white"
                            : "text-zinc-600 hover:bg-zinc-100 hover:text-zinc-950"
                        }`}
                      >
                        <span
                          className={`shrink-0 font-mono text-[10px] font-bold mt-0.5 ${
                            isCurrent ? "text-accent" : "text-lime-700"
                          }`}
                        >
                          {String(item.stepNumber).padStart(2, "0")}
                        </span>
                        <span className="line-clamp-2">{item.title}</span>
                      </Link>
                    </li>
                  );
                })}
              </ol>
            </div>

            <div className="rounded-2xl border border-zinc-200 bg-white p-4 shadow-sm">
              <p className="mb-2.5 text-[11px] font-bold uppercase tracking-wider text-zinc-500">
                앱별 설계 노트 ({DEVLOG_APP_FOLDERS.length}개)
              </p>
              <div className="flex flex-wrap gap-1.5">
                {DEVLOG_APP_FOLDERS.map((f) => (
                  <Link
                    key={f.appSlug}
                    href={`/dev-log?app=${f.appSlug}`}
                    className={`rounded-full px-2.5 py-1 text-[11px] font-semibold transition ${
                      f.appSlug === folder.appSlug
                        ? "bg-accent text-zinc-950 font-bold"
                        : "bg-zinc-100 text-zinc-700 hover:bg-zinc-200"
                    }`}
                  >
                    {f.icon} {f.shortName}
                  </Link>
                ))}
              </div>
            </div>
          </aside>

          {/* Right Main Article */}
          <article className="order-1 min-w-0 lg:order-2 lg:col-span-8 xl:col-span-9 rounded-3xl border border-zinc-200 bg-white p-5 sm:p-10 shadow-sm">
            {/* Article Header */}
            <header className="border-b border-zinc-100 pb-6">
              <div className="flex flex-wrap items-center gap-2">
                <span className="rounded-full bg-zinc-950 px-3 py-1 font-mono text-xs font-bold text-accent">
                  STEP {String(post.stepNumber).padStart(2, "0")} / {siblingPosts.length}
                </span>
                <span className="rounded-full bg-lime-100 px-3 py-1 text-xs font-bold text-lime-900">
                  {post.stage}
                </span>
                <span className="text-xs text-zinc-500">
                  HongLabAI · 기록 {post.date} · 수정 <time dateTime={DEVLOG_REVISED}>{DEVLOG_REVISED}</time>
                </span>
              </div>

              <h1 className="mt-4 text-2xl sm:text-4xl font-black tracking-tight leading-tight text-zinc-950">
                {post.title}
              </h1>

              <p className="mt-4 text-base leading-relaxed text-zinc-600">
                {post.summary}
              </p>

              <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
                <div className="flex flex-wrap gap-1.5">
                  {post.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-full bg-zinc-100 px-2.5 py-1 text-xs font-semibold text-zinc-700"
                    >
                      #{tag}
                    </span>
                  ))}
                </div>
                {folder.appSlug === "mbtitarot" ? (
                  <span className="text-sm font-semibold text-zinc-700">외부 앱 연결 점검 중 · 아래 설계 사례는 계속 읽을 수 있습니다.</span>
                ) : <a
                  href={folder.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 rounded-full bg-accent px-4 py-1.5 text-xs font-bold text-zinc-950 hover:bg-accent-strong transition"
                >
                  {folder.shortName} 실행하기 ↗
                </a>}
              </div>
            </header>

            <nav aria-label="본문 바로가기" className="my-6 flex flex-wrap gap-x-5 gap-y-3 text-sm font-semibold text-lime-800 underline underline-offset-4">
              <a href="#design">설계 선택</a>
              {workedExample && <a href="#worked-example">이 글의 예제 따라 하기</a>}
              {feature && focus && <Link href={featured ? "#workshop" : `/dev-log/${appSlug}/${focus.slug}#workshop`}>
                {featured ? "" : folder.shortName + " · "}{feature.observed ? "실제 화면 기록" : "입력 실습"}
              </Link>}
              <a href="#check">직접 점검하고 기록하기</a>
              <Link href={`/apps/${post.appSlug}#quick-start`}>{folder.shortName} 사용법</Link>
            </nav>

            {/* Section 1: Problem */}
            <section className="space-y-3">
              <h2 className="text-lg font-extrabold text-zinc-950 flex items-center gap-2">
                <span className="inline-block h-5 w-1.5 rounded-full bg-amber-500" />
                해결할 문제
              </h2>
              <p className="rounded-2xl border border-amber-200/70 bg-amber-50/50 p-5 text-sm sm:text-base leading-7 text-zinc-800">
                {post.problem}
              </p>
            </section>

            {/* Section 2: Approach */}
            <section id="design" className="mt-8 space-y-3">
              <h2 className="text-lg font-extrabold text-zinc-950 flex items-center gap-2">
                <span className="inline-block h-5 w-1.5 rounded-full bg-lime-600" />
                설계 선택과 이유
              </h2>
              <div className="space-y-4 text-sm sm:text-base leading-7 text-zinc-700">
                {post.approach.map((paragraph, i) => (
                  <p key={i}>{paragraph}</p>
                ))}
              </div>
            </section>

            {/* Optional Section: Core Code / Config Snippet */}
            {post.codeSnippet && (
              <section className="mt-8 space-y-2.5">
                <h2 className="text-base font-extrabold text-zinc-950">
                  설명용 코드 · {post.codeSnippet.title}
                </h2>
                <pre className="overflow-x-auto whitespace-pre-wrap wrap-anywhere rounded-2xl bg-zinc-950 p-5 text-xs sm:text-sm leading-relaxed text-lime-200">
                  <code>{post.codeSnippet.code}</code>
                </pre>
              </section>
            )}

            {!sharedCover && (
              <figure className="my-8 overflow-hidden rounded-2xl border border-zinc-200 bg-zinc-50">
                <Image src={post.heroImage} alt={post.imageCaption} width={900} height={900} unoptimized className="mx-auto h-auto max-h-[460px] w-auto object-contain" />
                <figcaption className="border-t border-zinc-200 bg-white px-4 py-2.5 text-center text-sm text-zinc-600">{post.imageCaption}</figcaption>
              </figure>
            )}
            {featured && feature && <section id="workshop" className="mt-9 min-w-0 scroll-mt-28 border-t border-zinc-200 pt-7">
              {feature.observed ? <ObservedRun slug={appSlug} /> : <WorkshopRunner slug={appSlug} />}
            </section>}
            {workedExample && <WorkedExample example={workedExample} />}
            <FieldLab path={`/dev-log/${post.appSlug}/${post.slug}`} />
            <section id="check" className="mt-8 scroll-mt-28 space-y-3">
              <h2 className="text-lg font-extrabold text-zinc-950 flex items-center gap-2">
                <span className="inline-block h-5 w-1.5 rounded-full bg-emerald-600" />
                직접 점검하기
              </h2>
              <p className="rounded-2xl border border-emerald-200 bg-emerald-50/60 p-5 text-sm sm:text-base leading-7 font-medium text-emerald-950">
                {post.outcome}
              </p>
              <CheckRecord key={post.id} title={post.title} checks={post.implementationDetails} expected={post.outcome} url={articleUrl} />
            </section>

            <aside className="mt-8 rounded-2xl border border-zinc-200 p-5 text-sm leading-6 text-zinc-700">
              <strong>이 글의 범위</strong>
              <p className="mt-1">{folder.shortName}을 사례로 든 설계 노트입니다. 직접 점검하기의 항목은 기대 동작입니다. 실제 화면 기록으로 표시한 부분만 해당 조건에서 관찰한 결과입니다.</p>
              <div className="mt-3 flex flex-wrap gap-x-5 gap-y-2 font-semibold text-lime-800 underline underline-offset-4">
                <Link href="/about#editorial">편집·수정 내역</Link>
                <Link href="/contact">오류 제보</Link>
              </div>
            </aside>

            {/* Prev / Next Step Navigation */}
            <footer className="mt-10 grid grid-cols-1 gap-3 border-t border-zinc-200 pt-7 sm:grid-cols-2">
              {prevPost ? (
                <Link
                  href={`/dev-log/${prevPost.appSlug}/${prevPost.slug}`}
                  className="rounded-2xl border border-zinc-200 bg-zinc-50 p-4 transition hover:border-zinc-950 hover:bg-white"
                >
                  <p className="text-[11px] font-bold text-zinc-500">
                    ← 이전 단계 (STEP {String(prevPost.stepNumber).padStart(2, "0")})
                  </p>
                  <p className="mt-1 line-clamp-1 text-sm font-bold text-zinc-950">
                    {prevPost.title}
                  </p>
                </Link>
              ) : (
                <div />
              )}

              {nextPost ? (
                <Link
                  href={`/dev-log/${nextPost.appSlug}/${nextPost.slug}`}
                  className="rounded-2xl border border-zinc-200 bg-zinc-50 p-4 text-right transition hover:border-zinc-950 hover:bg-white"
                >
                  <p className="text-[11px] font-bold text-zinc-500">
                    다음 단계 (STEP {String(nextPost.stepNumber).padStart(2, "0")}) →
                  </p>
                  <p className="mt-1 line-clamp-1 text-sm font-bold text-zinc-950">
                    {nextPost.title}
                  </p>
                </Link>
              ) : (
                <Link
                  href={`/dev-log?app=${folder.appSlug}`}
                  className="rounded-2xl border border-lime-300 bg-lime-50 p-4 text-right transition hover:bg-lime-100"
                >
                  <p className="text-[11px] font-bold text-lime-800">시리즈 마지막 글</p>
                  <p className="mt-1 text-sm font-bold text-zinc-950">
                    {folder.shortName} 설계 노트 목록으로 →
                  </p>
                </Link>
              )}
            </footer>
          </article>
        </div>
      </main>
      <Footer />
    </div>
  );
}
