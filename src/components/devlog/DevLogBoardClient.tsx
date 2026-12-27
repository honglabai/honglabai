"use client";

import { features } from "@/domain/board/workshops";
import Link from "next/link";
import { useState } from "react";
import type { DevLogAppFolder, DevLogPost, DevLogStage } from "@/domain/devlog/types";

type Entry = Pick<DevLogPost, "id" | "slug" | "appSlug" | "title" | "summary" | "stage" | "stepNumber" | "tags"> & { exampleTitle?: string };
type Props = { folders: DevLogAppFolder[]; posts: Entry[]; initialAppSlug?: string };

const stages: (DevLogStage | "전체")[] = ["전체", "기획·설계", "핵심 구현", "UI/UX", "최적화·검증", "배포·출시"];
const pill = (on: boolean) => `inline-flex min-h-10 items-center rounded-full border px-3 py-2 text-sm font-semibold transition ${on ? "border-zinc-950 bg-zinc-950 text-accent" : "border-zinc-200 bg-white text-zinc-800 hover:border-lime-600"}`;

export default function DevLogBoardClient({ folders, posts, initialAppSlug }: Props) {
  const [stage, setStage] = useState<DevLogStage | "전체">("전체");
  const [query, setQuery] = useState("");
  const [showAll, setShowAll] = useState(false);
  const selected = folders.find(f => f.appSlug === initialAppSlug);
  const names = new Map(folders.map(f => [f.appSlug, f.shortName]));
  const q = query.trim().toLowerCase();
  const curated = !selected && !q && stage === "전체" && !showAll;
  const entries = posts.filter(post => {
    if (selected && post.appSlug !== selected.appSlug) return false;
    if (curated && features.get(post.appSlug)?.step !== post.stepNumber) return false;
    if (stage !== "전체" && stage !== post.stage) return false;
    const featuredTitle = features.get(post.appSlug)?.step === post.stepNumber ? features.get(post.appSlug)?.title : undefined;
    return !q || [names.get(post.appSlug), featuredTitle, post.title, post.summary, post.exampleTitle, ...post.tags]
      .filter(Boolean).join(" ").toLowerCase().includes(q);
  });
  const clear = () => { setStage("전체"); setQuery(""); setShowAll(false); };

  return (
    <div className="mx-auto max-w-6xl px-4 pb-24 pt-28 sm:px-6">
      <header className="mb-6 rounded-3xl border border-zinc-200 bg-white p-5 sm:p-9">
        <p className="text-sm font-bold text-lime-800">HongLabAI · 개발 과정</p>
        <h1 className="mt-2 text-3xl font-black tracking-tight sm:text-5xl">앱 설계 노트</h1>
        <p className="mt-4 max-w-3xl leading-7 text-zinc-700">만료일은 자정에 어떻게 바뀔까요? 같은 원고를 천천히 넘기면 시간이 얼마나 더 필요할까요? {folders.length}개 앱에서 만나는 문제를 설계 이유와 직접 해 볼 점검 예시로 풀었습니다.</p>
        {curated && <a href="#note-index" className="mt-3 inline-block text-sm font-bold text-lime-800 underline underline-offset-4">전체 {posts.length}편 목차로 바로가기</a>}
        <nav aria-label="앱별 설계 노트" className="mt-6 flex flex-wrap gap-2">
          <Link className={pill(!selected)} href="/dev-log" aria-current={!selected ? "page" : undefined}>전체 앱</Link>
          {folders.map(f => (
            <Link key={f.appSlug} href={`/dev-log?app=${f.appSlug}`} prefetch={false} scroll={false}
              aria-current={selected === f ? "page" : undefined} className={pill(selected === f)}>{f.shortName}</Link>
          ))}
        </nav>
        {selected && <div className="mt-6 border-t border-zinc-200 pt-5">
          <h2 className="text-xl font-bold">{selected.name}</h2>
          <p className="mt-2 text-sm leading-6 text-zinc-700">{selected.summary}</p>
          <Link className="mt-3 inline-block text-sm font-semibold text-lime-800 underline underline-offset-4" href={`/apps/${selected.appSlug}#quick-start`}>첫 사용 실습과 앱 정보 보기</Link>
        </div>}
      </header>
      <section id="experiments" aria-label="설계 노트 찾기" className="scroll-mt-28 space-y-4">
        <label className="block">
          <span className="mb-2 block text-sm font-semibold">{selected ? selected.shortName : "전체 앱"}에서 검색</span>
          <input type="search" value={query} onChange={e => setQuery(e.target.value)} placeholder="제목, 예제, 앱 이름, 기술 키워드 검색" className="min-h-12 w-full rounded-xl border border-zinc-300 bg-white px-4 text-base placeholder:text-zinc-500" />
        </label>
        <div className="flex flex-wrap gap-2" role="group" aria-label="개발 단계">
          {stages.map(s => <button type="button" key={s} aria-pressed={stage === s} onClick={() => setStage(s)} className={pill(stage === s)}>{s}</button>)}
        </div>
        <div className="flex flex-wrap items-center justify-between gap-3 pt-4">
          <h2 className="text-xl font-black" aria-live="polite">{curated ? "앱별 대표 실습과 관찰 기록" : "조건에 맞는 노트"} · {entries.length}편</h2>
          {!selected && !q && stage === "전체" && <button type="button" onClick={() => setShowAll(!showAll)} className="min-h-10 text-sm font-semibold text-lime-800 underline underline-offset-4">{curated ? `전체 ${posts.length}편 펼치기` : "추천 글만 보기"}</button>}
        </div>
        {!entries.length && <div className="rounded-2xl border border-zinc-200 bg-white p-6"><p>일치하는 글이 없습니다. 검색어나 개발 단계를 바꿔 보세요.</p><button type="button" className="mt-4 font-semibold underline" onClick={clear}>검색과 필터 초기화</button></div>}
        <ol className="grid gap-4 md:grid-cols-2">
          {entries.map(post => {
            const feature = features.get(post.appSlug);
            const focus = feature?.step === post.stepNumber;
            return (
            <li key={post.id}>
              <Link prefetch={false} href={`/dev-log/${post.appSlug}/${post.slug}${curated ? "#workshop" : ""}`} className="group block h-full rounded-2xl border border-zinc-200 bg-white p-5 transition hover:border-lime-600 sm:p-6">
                <div className="flex flex-wrap items-center gap-2 text-xs font-bold">
                  <span className="rounded-md bg-zinc-950 px-2 py-1 font-mono text-accent">{String(post.stepNumber).padStart(2,"0")}</span>
                  <span>{names.get(post.appSlug)}</span><span className="text-lime-800">{post.stage}</span>
                </div>
                <h3 className="mt-3 text-lg font-bold leading-snug group-hover:text-lime-800">{curated && feature ? feature.title : post.title}</h3>
                <p className="mt-2 text-sm leading-6 text-zinc-700">{post.summary}</p>
                {post.exampleTitle && <p className="mt-3 text-sm leading-6 text-zinc-700"><span className="font-semibold text-lime-900">예제:</span> {post.exampleTitle}</p>}
                {focus ? <p className="mt-4 text-sm font-bold text-lime-800">{feature.observed ? "실제 화면 · 입력과 캡처 보기" : "독립 실습 · 값 바꿔 보기"}</p> : <p className="mt-4 text-xs font-semibold leading-5 text-zinc-600">{post.tags.join(" · ")}</p>}
              </Link>
            </li>
          );})}
        </ol>
      </section>
      {curated && (
        <section id="note-index" aria-labelledby="note-index-title" className="mt-14 scroll-mt-28 border-t border-zinc-200 pt-8">
          <h2 id="note-index-title" className="text-2xl font-black tracking-tight">앱별 전체 목차 · {posts.length}편</h2>
          <p className="mt-2 text-sm leading-6 text-zinc-700">앱을 선택하면 해당 목차로 이동합니다. 짧은 노트에도 직접 따라 할 수 있는 가상 입력과 기대 결과를 담았습니다.</p>
          <nav aria-label="앱별 목차 바로가기" className="mt-4 flex flex-wrap gap-2">
            {folders.map(folder => (
              <a key={folder.appSlug} className={pill(false)} href={`#notes-${folder.appSlug}`}>{folder.shortName}</a>
            ))}
          </nav>
          <div className="mt-6 grid items-start gap-5 lg:grid-cols-2">
            {folders.map(folder => {
              const notes = posts.filter(post => post.appSlug === folder.appSlug)
                .sort((a, b) => a.stepNumber - b.stepNumber);
              return (
                <section key={folder.appSlug} id={`notes-${folder.appSlug}`} className="scroll-mt-28 rounded-2xl border border-zinc-200 bg-white p-5 sm:p-6">
                  <div className="flex items-center justify-between gap-3">
                    <h3 className="text-lg font-bold">{folder.shortName}</h3>
                    <a href="#note-index" className="shrink-0 text-sm text-lime-800 underline underline-offset-4">목차 위로</a>
                  </div>
                  <ol className="mt-3 divide-y divide-zinc-100">
                    {notes.map(post => (
                      <li key={post.id}>
                        <Link prefetch={false} href={`/dev-log/${post.appSlug}/${post.slug}`} className="flex min-h-11 items-baseline gap-3 py-2.5 text-sm font-medium leading-6 text-zinc-800 hover:text-lime-800 hover:underline focus-visible:outline-2">
                          <span className="font-mono text-xs font-bold text-lime-800">{String(post.stepNumber).padStart(2, "0")}</span>
                          <span className="break-words">{post.title}</span>
                        </Link>
                      </li>
                    ))}
                  </ol>
                </section>
              );
            })}
          </div>
        </section>
      )}
    </div>
  );
}
