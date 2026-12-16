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
]);

export async function generateMetadata({ params }: AppDetailPageProps): Promise<Metadata> {
  const { slug } = await params;
  const app = await getPublishedAppBySlug(slug);

  if (!app) return { title: "앱을 찾을 수 없습니다", robots: { index: false, follow: false } };

  const siteUrl = getSiteUrl();
  const title = `${app.seo_title || app.name} | HongLabAI 앱 포트폴리오`;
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

  // SoftwareApplication markup so each portfolio entry can surface as a rich
  // result rather than a generic page.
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
    offers: {
      "@type": "Offer",
      price: "0",
      priceCurrency: "KRW",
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
                        실제 개발 과정 ({devLogPosts.length}단계 아카이브)
                      </h2>
                      <p className="mt-2 text-sm leading-relaxed text-zinc-600">
                        기획, 핵심 아키텍처 구현, UI/UX 개선, 최적화 및 출시까지 {app.name}의 제작 전 과정을 기록했습니다.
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
