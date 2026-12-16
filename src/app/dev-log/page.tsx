import type { Metadata } from "next";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import DevLogBoardClient from "@/components/devlog/DevLogBoardClient";
import { ALL_DEVLOG_POSTS, DEVLOG_APP_FOLDERS } from "@/domain/devlog/index";

export const metadata: Metadata = {
  title: "앱 개발 과정 게시판",
  description:
    "홍랩에이아이가 직접 제작한 12개 앱의 실제 화면 이미지와 기획·아키텍처·핵심 구현·최적화·출시 전 과정을 120개 상세 개발 기록으로 공개합니다.",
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
          folders={DEVLOG_APP_FOLDERS}
          posts={ALL_DEVLOG_POSTS}
          initialAppSlug={params?.app}
        />
      </main>
      <Footer />
    </div>
  );
}
