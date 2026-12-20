import type { DevLogAppFolder, DevLogPost, DevLogStage } from "./types";
import { DEVLOG_POSTS_PART1 } from "./data-part1";
import { DEVLOG_POSTS_PART2 } from "./data-part2";
import { DEVLOG_POSTS_PART3 } from "./data-part3";
import { DEVLOG_POSTS_PART4 } from "./data-part4";

export type { DevLogAppFolder, DevLogPost, DevLogStage };

export const DEVLOG_REVISED = "2026-12-21";

export const DEVLOG_STAGES: DevLogStage[] = [
  "기획·설계",
  "핵심 구현",
  "UI/UX",
  "최적화·검증",
  "배포·출시",
];

export const DEVLOG_APP_FOLDERS: DevLogAppFolder[] = [
  {
    appSlug: "couponz",
    name: "쿠폰즈 (Couponz)",
    shortName: "쿠폰즈",
    category: "유틸리티 & 라이프스타일",
    icon: "🎟️",
    coverImage: "/uploads/couponz-portfolio.webp",
    liveUrl: "https://cupons-seven.vercel.app",
    stack: ["Next.js", "TypeScript", "IndexedDB", "Web Crypto", "PWA"],
    summary: "쿠폰·기프티콘을 만료일 순으로 관리하고 바코드를 매장에서 제시하는 로컬 우선 지갑",
  },
  {
    appSlug: "korean-crossword-puzzle",
    name: "지식 탐구 낱말퍼즐",
    shortName: "지식 탐구 낱말퍼즐",
    category: "퍼즐 & 에듀테크",
    icon: "🧩",
    coverImage: "/uploads/korean-crossword-portfolio.webp",
    liveUrl: "https://korean-crossword-puzzle.vercel.app",
    stack: ["React", "TypeScript", "Unicode IME", "Vite", "Tailwind CSS"],
    summary: "한국어 8개 지식 분야의 낱말과 한글 입력을 지원하는 십자말풀이 웹앱",
  },
  {
    appSlug: "my-love-sudoku",
    name: "내사랑 스도쿠 (My Love Sudoku)",
    shortName: "내사랑 스도쿠",
    category: "퍼즐 & 두뇌훈련",
    icon: "🔢",
    coverImage: "/uploads/my-love-sudoku-portfolio.webp",
    liveUrl: "https://my-love-sudoku.vercel.app",
    stack: ["React", "TypeScript", "Bitmask Solver", "Web Audio", "PWA"],
    summary: "5개 월드 50개 스테이지와 유일해를 확인하는 솔버, 논리 추론 힌트를 갖춘 수묵화 RPG 스도쿠",
  },
  {
    appSlug: "mbtitarot",
    name: "MBTI 타로 (MBTI Tarot)",
    shortName: "MBTI 타로",
    category: "라이프스타일 & 엔터테인먼트",
    icon: "🔮",
    coverImage: "/uploads/mbti-tarot-portfolio.webp",
    liveUrl: "https://mbtitarot.co.kr",
    stack: ["Next.js", "TypeScript", "CSS 3D Flip", "Structured LLM", "SEO"],
    summary: "16가지 MBTI 인지 기능과 78장 타로 상징을 결합한 오락용 카드 리딩 서비스",
  },
  {
    appSlug: "miliyday",
    name: "슬기로운 병영생활",
    shortName: "슬기로운 병영생활",
    category: "라이프스타일 & 유틸리티",
    icon: "🎖️",
    coverImage: "/uploads/miliyday-portfolio.webp",
    liveUrl: "https://miliyday.vercel.app",
    stack: ["React", "TypeScript", "Date Engine", "Tailwind CSS", "PWA"],
    summary: "전 군별 전역일·실시간 소수점 복무율·진급 디데이·휴가·적금을 한눈에 관리하는 병영 도우미",
  },
  {
    appSlug: "network-crm",
    name: "마이맥 (MyMaek)",
    shortName: "마이맥 (MyMaek)",
    category: "비즈니스 & AI 솔루션",
    icon: "🤝",
    coverImage: "/uploads/mymaek-portfolio.webp",
    liveUrl: "https://network-crm-theta.vercel.app",
    stack: ["Next.js", "TypeScript", "AI Briefing", "Zod", "Human-in-the-Loop"],
    summary: "매일 아침 연락할 핵심 인맥과 한국어 호칭 맞춤 안부 초안을 제안하는 능동형 AI 인맥 비서",
  },
  {
    appSlug: "pxguide",
    name: "PX 구매 가이드",
    shortName: "PX 구매 가이드",
    category: "쇼핑 & 생활정보",
    icon: "🛒",
    coverImage: "/uploads/pxguide-portfolio.webp",
    liveUrl: "https://pxguide.zeromorow.chatgpt.site",
    stack: ["React", "TypeScript", "Price Compare", "PWA", "Android"],
    summary: "국군복지단 PX 월별 할인, 시중 가격 비교, 영외 PX 위치 검색 및 장바구니 공유 가이드",
  },
  {
    appSlug: "pagol",
    name: "가자, 파골!",
    shortName: "가자, 파골!",
    category: "스포츠 & 라이프스타일",
    icon: "⛳",
    coverImage: "/uploads/pagol-portfolio.webp",
    liveUrl: "https://pagol.zeromorow.chatgpt.site",
    stack: ["React", "TypeScript", "Senior UX", "Offline PWA", "Android"],
    summary: "가입 없이 큰 글씨·큰 버튼 1~4인 시니어 친화 파크골프 디지털 스코어카드",
  },
  {
    appSlug: "cuenote",
    name: "큐노트 (CueNote)",
    shortName: "큐노트 (CueNote)",
    category: "생산성 & 미디어 도구",
    icon: "🎬",
    coverImage: "/uploads/cuenote-portfolio.webp",
    liveUrl: "https://cuenote.zeromorow.chatgpt.site",
    stack: ["React", "TypeScript", "requestAnimationFrame", "Wake Lock", "Mirror Mode"],
    summary: "속도를 조절하는 자동 스크롤과 하프미러 좌우 반전을 지원하는 무설치 발표·촬영용 웹 텔레프롬프터",
  },
  {
    appSlug: "merge-bistro",
    name: "머지 비스트로 (Merge Bistro)",
    shortName: "머지 비스트로",
    category: "퍼즐 & 타이쿤 게임",
    icon: "🥐",
    coverImage: "/uploads/merge-bistro-portfolio.webp",
    liveUrl: "https://merge-bistro.vercel.app",
    stack: ["React 19", "TypeScript", "Zustand 5", "Web Audio", "Vite 6"],
    summary: "63타일 머지 보드, 5대 요리 체인, 7단계 레스토랑 복원 스토리를 담은 바닷마을 머지-2 게임",
  },
  {
    appSlug: "last-trench",
    name: "최후의 참호 (LAST TRENCH)",
    shortName: "최후의 참호",
    category: "3D 액션 & 디펜스 게임",
    icon: "🛡️",
    coverImage: "/uploads/last-trench-portfolio.webp",
    liveUrl: "https://last-trench.vercel.app",
    stack: ["Godot 4.7", "GDScript", "3D WebGL", "WASM", "Android"],
    summary: "고정 방어 슬롯 기관총 포탑과 3D TPS 사격으로 보병·자폭 드론·보스를 막아내는 참호 디펜스 슈팅",
  },
  {
    appSlug: "maeumgongdeok",
    name: "마음공덕 (Mindful Merit)",
    shortName: "마음공덕",
    category: "라이프스타일 & 명상·힐링",
    icon: "🪷",
    coverImage: "/uploads/maeumgongdeok-portfolio.webp",
    liveUrl: "https://scroll-the-buddhist-texts.vercel.app",
    stack: ["Expo", "React Native", "SQLite", "Studio TTS", "Google Play"],
    summary: "만해 한용운 『불교대전』 1,000편 쇼츠 스크롤, 중저음 음성 낭독, 몰입 명상 타이머 & 말씀 알람 앱",
  },
];

export const ALL_DEVLOG_POSTS: DevLogPost[] = [
  ...DEVLOG_POSTS_PART1,
  ...DEVLOG_POSTS_PART2,
  ...DEVLOG_POSTS_PART3,
  ...DEVLOG_POSTS_PART4,
];

export function getDevLogAppFolder(appSlug: string): DevLogAppFolder | undefined {
  return DEVLOG_APP_FOLDERS.find((folder) => folder.appSlug === appSlug);
}

export function getDevLogPostsByApp(appSlug: string): DevLogPost[] {
  return ALL_DEVLOG_POSTS.filter((post) => post.appSlug === appSlug).sort(
    (a, b) => a.stepNumber - b.stepNumber
  );
}

export function getDevLogPost(appSlug: string, postSlug: string): DevLogPost | undefined {
  return ALL_DEVLOG_POSTS.find(
    (post) => post.appSlug === appSlug && post.slug === postSlug
  );
}
