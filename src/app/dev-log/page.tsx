import type { Metadata } from "next";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import DevLogBoardClient from "@/components/devlog/DevLogBoardClient";
import { getWorkedExample } from "@/domain/devlog/expansions";
import { ALL_DEVLOG_POSTS, DEVLOG_APP_FOLDERS } from "@/domain/devlog/index";

export const metadata: Metadata = {
  title: "앱 설계 노트",
  description:
    "쿠폰 만료일, 한글 입력, 스도쿠 힌트 등 12개 앱의 문제를 설계 선택과 점검 예시로 살펴봅니다. 앱과 기술 주제, 가상 입력으로 따라 하는 사례를 찾아보세요.",
  alternates: { canonical: "/dev-log" },
};

type DevLogPageProps = {
  searchParams?: Promise<{ app?: string }>;
};

export default async function DevLogPage({ searchParams }: DevLogPageProps) {
  const params = searchParams ? await searchParams : undefined;
  return (
    <div className="min-h-screen bg-paper text-zinc-950">
      <Navbar />
      <main id="main-content">
        <DevLogBoardClient
          key={params?.app ?? "all"}
          folders={DEVLOG_APP_FOLDERS}
          posts={ALL_DEVLOG_POSTS.map(({ id, slug, appSlug, title, summary, stage, stepNumber, tags }) => ({
            id, slug, appSlug, title, summary, stage, stepNumber, tags,
            exampleTitle: getWorkedExample(id)?.title,
          }))}
          initialAppSlug={params?.app}
        />
      </main>
      <Footer />
    </div>
  );
}
