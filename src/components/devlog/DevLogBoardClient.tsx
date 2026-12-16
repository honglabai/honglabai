"use client";

import { useMemo, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  DEVLOG_STAGES,
  type DevLogAppFolder,
  type DevLogPost,
  type DevLogStage,
} from "@/domain/devlog/index";

type DevLogBoardClientProps = {
  folders: DevLogAppFolder[];
  posts: DevLogPost[];
  initialAppSlug?: string;
};

const stageBadgeStyle: Record<DevLogStage, string> = {
  "기획·설계": "bg-amber-100 text-amber-900 border-amber-200",
  "핵심 구현": "bg-lime-100 text-lime-900 border-lime-200",
  "UI/UX": "bg-sky-100 text-sky-900 border-sky-200",
  "최적화·검증": "bg-violet-100 text-violet-900 border-violet-200",
  "배포·출시": "bg-emerald-100 text-emerald-900 border-emerald-200",
};

export default function DevLogBoardClient({
  folders,
  posts,
  initialAppSlug,
}: DevLogBoardClientProps) {
  const defaultApp =
    initialAppSlug && folders.some((f) => f.appSlug === initialAppSlug)
      ? initialAppSlug
      : folders[0]?.appSlug ?? "all";

  const [selectedApp, setSelectedApp] = useState<string>(defaultApp);
  const [expandedFolders, setExpandedFolders] = useState<Record<string, boolean>>(() => ({
    [defaultApp]: true,
  }));
  const [selectedStage, setSelectedStage] = useState<DevLogStage | "전체">("전체");
  const [searchQuery, setSearchQuery] = useState("");

  const postsByApp = useMemo(() => {
    const map: Record<string, DevLogPost[]> = {};
    for (const folder of folders) {
      map[folder.appSlug] = posts
        .filter((p) => p.appSlug === folder.appSlug)
        .sort((a, b) => a.stepNumber - b.stepNumber);
    }
    return map;
  }, [folders, posts]);

  const activeFolder = useMemo(
    () => folders.find((f) => f.appSlug === selectedApp) ?? null,
    [folders, selectedApp]
  );

  const filteredPosts = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return posts.filter((post) => {
      if (selectedApp !== "all" && post.appSlug !== selectedApp) return false;
      if (selectedStage !== "전체" && post.stage !== selectedStage) return false;
      if (q) {
        const hay = `${post.title} ${post.summary} ${post.problem} ${post.tags.join(" ")}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
  }, [posts, selectedApp, selectedStage, searchQuery]);

  const handleSelectFolder = (appSlug: string) => {
    setSelectedApp(appSlug);
    setSelectedStage("전체");
    if (appSlug !== "all") {
      setExpandedFolders((prev) => ({ ...prev, [appSlug]: true }));
    }
  };

  const toggleExpand = (appSlug: string) => {
    setExpandedFolders((prev) => ({ ...prev, [appSlug]: !prev[appSlug] }));
  };

  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 pt-28 pb-24">
      {/* Page Hero */}
      <header className="mb-8 rounded-3xl border border-zinc-200 bg-white p-6 sm:p-9 shadow-sm">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <div className="mb-2 inline-flex items-center gap-2 rounded-full bg-accent/35 px-3 py-1 text-xs font-bold text-zinc-950">
              <span className="h-2 w-2 rounded-full bg-lime-600" />
              <span>HongLabAI 앱 제작 아카이브</span>
            </div>
            <h1 className="text-3xl sm:text-4xl font-black tracking-tight text-zinc-950">
              앱 개발 과정 게시판
            </h1>
            <p className="mt-3 max-w-3xl text-sm sm:text-base leading-relaxed text-zinc-600">
              홍랩에이아이가 직접 기획·설계·구현·출시한{" "}
              <strong className="text-zinc-900">{folders.length}개 앱</strong>의 실제 제작 과정을
              좌측 앱별 폴더에{" "}
              <strong className="text-zinc-900">총 {posts.length}개 상세 게시물</strong>로
              기록했습니다. 실제 앱 화면과 아키텍처 의사결정, 문제 해결 과정을 단계별로 확인해
              보세요.
            </p>
          </div>
          <div className="flex items-center gap-3">
            <div className="rounded-2xl border border-zinc-200 bg-zinc-50 px-4 py-3 text-center">
              <p className="text-[11px] font-semibold text-zinc-500">제작 앱 폴더</p>
              <p className="font-robot text-2xl font-black text-zinc-950">{folders.length}</p>
            </div>
            <div className="rounded-2xl border border-zinc-200 bg-zinc-50 px-4 py-3 text-center">
              <p className="text-[11px] font-semibold text-zinc-500">개발 과정 기록</p>
              <p className="font-robot text-2xl font-black text-lime-700">{posts.length}</p>
            </div>
          </div>
        </div>
      </header>

      {/* Mobile Horizontal Folder Switcher */}
      <div className="mb-5 lg:hidden">
        <p className="mb-2 text-xs font-bold text-zinc-500 uppercase tracking-wider">
          앱 폴더 선택 ({folders.length}개)
        </p>
        <div className="flex gap-2 overflow-x-auto pb-2 no-scrollbar">
          <button
            type="button"
            onClick={() => handleSelectFolder("all")}
            className={`shrink-0 rounded-full px-3.5 py-2 text-xs font-bold transition ${
              selectedApp === "all"
                ? "bg-zinc-950 text-accent shadow-sm"
                : "border border-zinc-200 bg-white text-zinc-700"
            }`}
          >
            전체 ({posts.length})
          </button>
          {folders.map((folder) => {
            const count = postsByApp[folder.appSlug]?.length ?? 0;
            const active = selectedApp === folder.appSlug;
            return (
              <button
                key={folder.appSlug}
                type="button"
                onClick={() => handleSelectFolder(folder.appSlug)}
                className={`shrink-0 inline-flex items-center gap-1.5 rounded-full px-3.5 py-2 text-xs font-bold transition ${
                  active
                    ? "bg-zinc-950 text-accent shadow-sm"
                    : "border border-zinc-200 bg-white text-zinc-700"
                }`}
              >
                <span>{folder.icon}</span>
                <span>{folder.shortName}</span>
                <span className="opacity-70">({count})</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Main 2-Column Layout: Left App Folder Tree + Right Post Feed */}
      <div className="grid grid-cols-1 gap-7 lg:grid-cols-12 items-start">
        {/* Left Sidebar: 12 App Folders */}
        <aside className="hidden lg:block lg:col-span-4 xl:col-span-3 sticky top-24">
          <div className="rounded-2xl border border-zinc-200 bg-white p-4 shadow-sm">
            <div className="mb-3 flex items-center justify-between border-b border-zinc-100 pb-3">
              <div className="flex items-center gap-2">
                <span className="flex h-6 w-6 items-center justify-center rounded-md bg-zinc-950 text-xs font-bold text-accent">
                  📁
                </span>
                <h2 className="text-xs font-bold tracking-wider text-zinc-950 uppercase">
                  앱별 개발 폴더
                </h2>
              </div>
              <span className="rounded-full bg-zinc-100 px-2 py-0.5 text-[11px] font-bold text-zinc-600">
                {folders.length}개 앱
              </span>
            </div>

            {/* All Apps Folder */}
            <button
              type="button"
              onClick={() => handleSelectFolder("all")}
              className={`mb-2.5 flex w-full items-center justify-between rounded-xl px-3 py-2.5 text-xs font-bold transition ${
                selectedApp === "all"
                  ? "bg-zinc-950 text-white shadow-sm"
                  : "text-zinc-700 hover:bg-zinc-100"
              }`}
            >
              <span className="flex items-center gap-2">
                <span>🗂️</span>
                <span>전체 앱 개발 과정</span>
              </span>
              <span
                className={`rounded-full px-2 py-0.5 text-[10px] font-bold ${
                  selectedApp === "all"
                    ? "bg-accent text-zinc-950"
                    : "bg-zinc-200 text-zinc-700"
                }`}
              >
                {posts.length}
              </span>
            </button>

            {/* 12 App Folders */}
            <div className="max-h-[calc(100vh-15rem)] space-y-1.5 overflow-y-auto pr-1">
              {folders.map((folder, idx) => {
                const appPosts = postsByApp[folder.appSlug] ?? [];
                const isSelected = selectedApp === folder.appSlug;
                const isOpen = !!expandedFolders[folder.appSlug];

                return (
                  <div
                    key={folder.appSlug}
                    className={`rounded-xl border transition-colors ${
                      isSelected
                        ? "border-lime-400 bg-lime-50/40"
                        : "border-zinc-100 bg-white hover:border-zinc-200"
                    }`}
                  >
                    <div className="flex items-center justify-between p-2">
                      <button
                        type="button"
                        onClick={() => handleSelectFolder(folder.appSlug)}
                        className="flex min-w-0 flex-1 items-center gap-2 text-left"
                      >
                        <span className="text-sm shrink-0">
                          {isOpen ? "📂" : "📁"}
                        </span>
                        <span className="text-sm shrink-0">{folder.icon}</span>
                        <div className="min-w-0 flex-1">
                          <p
                            className={`truncate text-xs font-bold ${
                              isSelected ? "text-zinc-950" : "text-zinc-700"
                            }`}
                          >
                            {String(idx + 1).padStart(2, "0")}. {folder.shortName}
                          </p>
                          <p className="truncate text-[10px] text-zinc-500">
                            {folder.category}
                          </p>
                        </div>
                      </button>

                      <div className="ml-1.5 flex items-center gap-1">
                        <span
                          className={`rounded-full px-1.5 py-0.5 text-[10px] font-bold ${
                            isSelected
                              ? "bg-zinc-950 text-accent"
                              : "bg-zinc-100 text-zinc-600"
                          }`}
                        >
                          {appPosts.length}
                        </span>
                        <button
                          type="button"
                          onClick={() => toggleExpand(folder.appSlug)}
                          aria-label={`${folder.shortName} 폴더 ${isOpen ? "접기" : "펼치기"}`}
                          className="flex h-6 w-6 items-center justify-center rounded-md text-zinc-400 hover:bg-zinc-100 hover:text-zinc-700"
                        >
                          <span
                            className={`text-[10px] transition-transform ${
                              isOpen ? "rotate-90" : ""
                            }`}
                          >
                            ▶
                          </span>
                        </button>
                      </div>
                    </div>

                    {/* Expanded 10 Step Sub-links */}
                    {isOpen && (
                      <ul className="border-t border-zinc-100 px-2 py-1.5 space-y-0.5">
                        {appPosts.map((post) => (
                          <li key={post.id}>
                            <Link
                              href={`/dev-log/${post.appSlug}/${post.slug}`}
                              className="flex items-start gap-1.5 rounded-lg px-2 py-1.5 text-[11px] leading-snug text-zinc-600 transition hover:bg-white hover:text-zinc-950"
                            >
                              <span className="shrink-0 font-mono text-[10px] font-bold text-lime-700">
                                {String(post.stepNumber).padStart(2, "0")}
                              </span>
                              <span className="line-clamp-1">{post.title}</span>
                            </Link>
                          </li>
                        ))}
                      </ul>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </aside>

        {/* Right Column: Selected Folder Banner + Filters + Posts */}
        <section className="lg:col-span-8 xl:col-span-9 space-y-5">
          {/* Active App Folder Info Banner */}
          {activeFolder && (
            <div className="overflow-hidden rounded-3xl border border-zinc-200 bg-white shadow-sm">
              <div className="grid grid-cols-1 sm:grid-cols-12">
                <div className="relative aspect-[4/3] sm:aspect-auto sm:col-span-4 bg-zinc-100">
                  <Image
                    src={activeFolder.coverImage}
                    alt={activeFolder.name}
                    fill
                    unoptimized={true}
                    className="object-cover object-top"
                    style={{ imageRendering: "-webkit-optimize-contrast" }}
                  />
                </div>
                <div className="p-5 sm:p-6 sm:col-span-8 flex flex-col justify-between gap-4">
                  <div>
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="inline-flex items-center gap-1 rounded-full bg-zinc-950 px-2.5 py-0.5 text-[11px] font-bold text-accent">
                        📂 {activeFolder.icon} {activeFolder.category}
                      </span>
                      <span className="rounded-full bg-lime-100 px-2.5 py-0.5 text-[11px] font-bold text-lime-900">
                        개발 과정 {(postsByApp[activeFolder.appSlug] ?? []).length}편 완결
                      </span>
                    </div>
                    <h2 className="mt-2.5 text-xl sm:text-2xl font-black text-zinc-950">
                      {activeFolder.name}
                    </h2>
                    <p className="mt-1.5 text-sm leading-relaxed text-zinc-600">
                      {activeFolder.summary}
                    </p>
                    <div className="mt-3 flex flex-wrap gap-1.5">
                      {activeFolder.stack.map((tech) => (
                        <span
                          key={tech}
                          className="rounded-md bg-zinc-100 px-2 py-0.5 text-[11px] font-semibold text-zinc-700"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="flex flex-wrap items-center gap-2.5 pt-2 border-t border-zinc-100">
                    <a
                      href={activeFolder.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-full bg-accent px-4 py-2 text-xs font-bold text-zinc-950 transition hover:bg-accent-strong"
                    >
                      실제 앱 바로 실행 ↗
                    </a>
                    <Link
                      href={`/apps/${activeFolder.appSlug}`}
                      className="inline-flex items-center gap-1.5 rounded-full border border-zinc-200 bg-white px-4 py-2 text-xs font-bold text-zinc-700 transition hover:border-zinc-400 hover:text-zinc-950"
                    >
                      포트폴리오 상세 보기
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Search & Stage Filter Toolbar */}
          <div className="rounded-2xl border border-zinc-200 bg-white p-4 shadow-sm space-y-3">
            <div className="flex flex-col sm:flex-row gap-3 sm:items-center sm:justify-between">
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="게시물 제목, 기술 키워드(예: PWA, SQLite, 3D, Web Audio) 검색..."
                className="w-full sm:max-w-md rounded-xl border border-zinc-200 bg-zinc-50 px-3.5 py-2 text-sm text-zinc-900 placeholder:text-zinc-400 focus:border-zinc-950 focus:bg-white focus:outline-none"
              />
              <span className="text-xs font-semibold text-zinc-500 shrink-0">
                표시 중: <strong className="text-zinc-950">{filteredPosts.length}</strong>개 게시물
              </span>
            </div>

            <div className="flex flex-wrap gap-1.5">
              {(["전체", ...DEVLOG_STAGES] as const).map((stage) => {
                const active = selectedStage === stage;
                return (
                  <button
                    key={stage}
                    type="button"
                    onClick={() => setSelectedStage(stage)}
                    className={`rounded-full px-3 py-1 text-xs font-bold transition ${
                      active
                        ? "bg-zinc-950 text-accent"
                        : "border border-zinc-200 bg-white text-zinc-600 hover:border-zinc-400"
                    }`}
                  >
                    {stage}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Posts Grid */}
          {filteredPosts.length === 0 ? (
            <div className="rounded-2xl border border-dashed border-zinc-300 bg-white p-12 text-center">
              <p className="text-sm font-semibold text-zinc-600">
                검색 조건에 맞는 개발 과정 게시물이 없습니다.
              </p>
              <button
                type="button"
                onClick={() => {
                  setSearchQuery("");
                  setSelectedStage("전체");
                }}
                className="mt-3 rounded-full bg-zinc-950 px-4 py-2 text-xs font-bold text-accent"
              >
                필터 초기화
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
              {filteredPosts.map((post) => {
                const folder = folders.find((f) => f.appSlug === post.appSlug);
                return (
                  <article
                    key={post.id}
                    className="group flex flex-col overflow-hidden rounded-2xl border border-zinc-200 bg-white shadow-sm transition hover:-translate-y-0.5 hover:border-lime-500 hover:shadow-md"
                  >
                    <Link
                      href={`/dev-log/${post.appSlug}/${post.slug}`}
                      className="flex h-full flex-col"
                    >
                      {/* Real App Image Preview */}
                      <div className="relative aspect-[16/10] w-full overflow-hidden bg-zinc-100 border-b border-zinc-100">
                        <Image
                          src={post.heroImage}
                          alt={post.imageCaption}
                          fill
                          unoptimized={true}
                          className="object-cover object-top transition duration-500 group-hover:scale-105"
                          style={{ imageRendering: "-webkit-optimize-contrast" }}
                        />
                        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/45 via-transparent to-black/10" />
                        <div className="absolute top-3 left-3 flex items-center gap-1.5">
                          <span className="rounded-full bg-zinc-950/85 px-2.5 py-0.5 font-mono text-[11px] font-bold text-accent backdrop-blur-sm">
                            STEP {String(post.stepNumber).padStart(2, "0")}
                          </span>
                          <span
                            className={`rounded-full border px-2.5 py-0.5 text-[10px] font-bold ${stageBadgeStyle[post.stage]}`}
                          >
                            {post.stage}
                          </span>
                        </div>
                        {selectedApp === "all" && folder && (
                          <span className="absolute bottom-2.5 left-3 rounded-full bg-white/90 px-2.5 py-0.5 text-[10px] font-bold text-zinc-900 backdrop-blur-sm">
                            {folder.icon} {folder.shortName}
                          </span>
                        )}
                      </div>

                      {/* Card Content */}
                      <div className="flex flex-1 flex-col justify-between p-5">
                        <div>
                          <div className="mb-2 flex items-center justify-between text-[11px] text-zinc-500">
                            <span>{post.date}</span>
                            <span>읽기 {post.readTime}</span>
                          </div>
                          <h3 className="text-base font-bold leading-snug text-zinc-950 group-hover:text-lime-800 transition-colors">
                            {post.title}
                          </h3>
                          <p className="mt-2 line-clamp-2 text-xs leading-relaxed text-zinc-600">
                            {post.summary}
                          </p>
                        </div>

                        <div className="mt-4 flex items-center justify-between border-t border-zinc-100 pt-3">
                          <div className="flex flex-wrap gap-1">
                            {post.tags.slice(0, 2).map((tag) => (
                              <span
                                key={tag}
                                className="rounded bg-zinc-100 px-2 py-0.5 text-[10px] font-semibold text-zinc-600"
                              >
                                #{tag}
                              </span>
                            ))}
                          </div>
                          <span className="text-xs font-bold text-lime-800 group-hover:translate-x-0.5 transition-transform">
                            상세 과정 보기 →
                          </span>
                        </div>
                      </div>
                    </Link>
                  </article>
                );
              })}
            </div>
          )}
        </section>
      </div>
    </div>
  );
}
