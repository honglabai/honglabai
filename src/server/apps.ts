import "server-only";

import { createPublicSupabaseClient } from "@/lib/supabase/public";
import { logger } from "@/server/logger";
import { createServerSupabaseClient } from "@/lib/supabase/server";
import type { AppRecord } from "@/domain/apps/types";

const appSelect = "id,slug,name,tagline,summary,description,category,platforms,publication_status,product_status,featured,featured_rank,icon_url,hero_image_url,image_alt,app_store_url,play_store_url,web_url,seo_title,seo_description,published_at,created_at,updated_at";

export const STATIC_PORTFOLIO_APPS: AppRecord[] = [
  {
    id: "app-couponz",
    slug: "couponz",
    name: "쿠폰즈 (Couponz)",
    tagline: "쿠폰과 기프티콘을 만료일 순서로 관리하는 로컬 우선 지갑",
    summary: "기프티콘과 쿠폰을 만료일 순으로 정리하고 매장에서 바코드를 찾는 로컬 우선 지갑입니다.",
    description: "쿠폰즈(Couponz)는 메신저와 갤러리에 흩어진 모바일 쿠폰과 기프티콘을 만료일 순서로 한곳에서 깔끔하게 관리하는 로컬 우선(Local-First) 스마트 지갑입니다. 기기에 보관하는 방식이므로 브라우저 데이터를 지우거나 기기를 바꾸기 전에 원본과 백업을 따로 확인하세요. 만료 임박 자동 알림, 사용 완료 상태 추적, 간편 복구키 지원 등 실생활에 꼭 필요한 편리함을 제공합니다.",
    category: "유틸리티 & 라이프스타일",
    platforms: ["Web", "Mobile", "PWA"],
    publication_status: "published",
    product_status: "live",
    featured: true,
    featured_rank: 1,
    icon_url: "/uploads/couponz-portfolio.webp",
    hero_image_url: "/uploads/couponz-portfolio.webp",
    image_alt: "쿠폰즈 모바일 지갑 대표 화면",
    app_store_url: null,
    play_store_url: null,
    web_url: "https://cupons-seven.vercel.app",
    seo_title: "쿠폰즈 - 쿠폰·기프티콘 만료일 관리 로컬 우선 스마트 지갑",
    seo_description: "쿠폰과 기프티콘을 만료일 순으로 정리하고 매장에서 바코드를 확인하는 로컬 우선 모바일 지갑",
    published_at: "2026-08-04T00:00:00.000Z",
    created_at: "2026-08-04T00:00:00.000Z",
    updated_at: "2026-08-04T00:00:00.000Z",
  },
  {
    id: "app-crossword",
    slug: "korean-crossword-puzzle",
    name: "지식 탐구 낱말퍼즐",
    tagline: "한국어 8대 지식 영역을 아우르는 반응형 낱말퍼즐 웹 앱",
    summary: "정치, 사회, 문화, 스포츠, 역사, 예술 등 8개 지식 분야와 2,480개 어휘를 수록한 단계별 관문형 십자말풀이 게임입니다.",
    description: "지식 탐구 낱말퍼즐은 한국어 8대 지식 영역(정치, 사회, 문화, 스포츠, 한국사, 세계사, 음악, 미술)을 기반으로 총 240개 보드와 2,480개의 어휘를 즐길 수 있는 반응형 십자말풀이 애플리케이션입니다. 한글 자모음 조합 가상 키패드, 실력 진단 테스트(Placement Test), 관문 승급 시스템, 오토 포커스 등 사용자 친화적인 퍼즐 경험을 제공합니다.",
    category: "퍼즐 & 에듀테크",
    platforms: ["Web", "Desktop", "Mobile"],
    publication_status: "published",
    product_status: "live",
    featured: true,
    featured_rank: 2,
    icon_url: "/uploads/korean-crossword-portfolio.webp",
    hero_image_url: "/uploads/korean-crossword-portfolio.webp",
    image_alt: "지식 탐구 낱말퍼즐 대표 이미지",
    app_store_url: null,
    play_store_url: null,
    web_url: "https://korean-crossword-puzzle.vercel.app",
    seo_title: "지식 탐구 낱말퍼즐 - 한국어 8대 지식 영역 크로스워드",
    seo_description: "한국어 8대 지식 영역과 2,480개 어휘를 아우르는 반응형 십자말풀이 웹 게임",
    published_at: "2026-08-01T00:00:00.000Z",
    created_at: "2026-08-01T00:00:00.000Z",
    updated_at: "2026-08-01T00:00:00.000Z",
  },
  {
    id: "app-sudoku",
    slug: "my-love-sudoku",
    name: "내사랑 스도쿠 (My Love Sudoku)",
    tagline: "한 칸씩 풀고, 한 단계씩 성장하는 RPG형 스도쿠",
    summary: "5개 월드와 50개 정규 스테이지, 3단계 별점 보상 및 논리적 힌트 엔진을 탑재한 반응형 스도쿠 게임입니다.",
    description: "내사랑 스도쿠(My Love Sudoku)는 5개 월드, 50개 정규 스테이지(보스전 포함)와 유일해를 확인하는 백트래킹 솔버를 갖춘 고품질 스도쿠 게임입니다. 초보자를 위한 단계별 가이드부터 Naked Single, Hidden Single 논리 추론 힌트, RPG형 레벨업 및 업적 배지 시스템, 오프라인 PWA 지원까지 완성도 높은 플레이 경험을 선사합니다.",
    category: "퍼즐 & 두뇌훈련",
    platforms: ["Web", "Desktop", "Mobile"],
    publication_status: "published",
    product_status: "live",
    featured: true,
    featured_rank: 3,
    icon_url: "/uploads/my-love-sudoku-portfolio.webp",
    hero_image_url: "/uploads/my-love-sudoku-portfolio.webp",
    image_alt: "내사랑 스도쿠 대표 이미지",
    app_store_url: null,
    play_store_url: null,
    web_url: "https://my-love-sudoku.vercel.app",
    seo_title: "내사랑 스도쿠 - 논리적 힌트와 50개 스테이지의 두뇌 퍼즐",
    seo_description: "5개 월드, 50개 정규 스테이지와 RPG 성장 시스템을 갖춘 스도쿠 웹 게임",
    published_at: "2026-08-02T00:00:00.000Z",
    created_at: "2026-08-02T00:00:00.000Z",
    updated_at: "2026-08-02T00:00:00.000Z",
  },
  {
    id: "app-mbtitarot",
    slug: "mbtitarot",
    name: "MBTI 타로 (MBTI Tarot)",
    tagline: "성격 유형과 타로의 직관이 만나는 인터랙티브 운세 상담",
    summary: "16가지 MBTI 성격 유형에 맞춘 타로 카드 리딩과 심층 성향 해석을 제공하는 서비스입니다.",
    description: "MBTI 타로는 현대적인 성격 유형 이론(MBTI)과 전통 타로 리딩을 결합하여, 카드의 상징을 읽고 자신의 생각을 돌아보는 오락용 서비스입니다. 성격 진단이나 미래 예측을 위한 검사는 아닙니다.",
    category: "라이프스타일 & 엔터테인먼트",
    platforms: ["Web", "Mobile"],
    publication_status: "published",
    product_status: "live",
    featured: true,
    featured_rank: 4,
    icon_url: "/uploads/mbti-tarot-portfolio.webp",
    hero_image_url: "/uploads/mbti-tarot-portfolio.webp",
    image_alt: "MBTI 타로 대표 이미지",
    app_store_url: null,
    play_store_url: null,
    web_url: "https://mbtitarot.co.kr",
    seo_title: "MBTI 타로 - 성격 유형 맞춤 인터랙티브 타로 리딩",
    seo_description: "16가지 MBTI 성향에 최적화된 카드 리딩과 깊이 있는 운세 해석",
    published_at: "2026-08-03T00:00:00.000Z",
    created_at: "2026-08-03T00:00:00.000Z",
    updated_at: "2026-08-03T00:00:00.000Z",
  },
  {
    id: "app-miliyday",
    slug: "miliyday",
    name: "슬기로운 병영생활",
    tagline: "군 생활의 든든한 동반자, 복무일수 계산 및 군 생활 필수 가이드",
    summary: "입력한 복무 일정에 따라 남은 일수와 진행률을 계산하고 진급 예정일과 휴가를 기록하는 도구입니다.",
    description: "슬기로운 병영생활(MiliyDay)은 입대일과 전역 예정일을 기준으로 기념일과 복무율을 계산하고 휴가 일정을 정리하는 웹앱입니다. 계산 결과는 계획을 세우기 위한 참고용입니다. 실제 전역·진급일이나 급여는 소속 기관의 안내를 확인하세요.",
    category: "라이프스타일 & 유틸리티",
    platforms: ["Web", "Mobile", "PWA"],
    publication_status: "published",
    product_status: "live",
    featured: true,
    featured_rank: 5,
    icon_url: "/uploads/miliyday-portfolio.webp",
    hero_image_url: "/uploads/miliyday-portfolio.webp",
    image_alt: "슬기로운 병영생활 모바일 앱 대표 화면",
    app_store_url: null,
    play_store_url: null,
    web_url: "https://miliyday.vercel.app",
    seo_title: "슬기로운 병영생활 - 전역일 디데이 및 군 복무 올인원 가이드",
    seo_description: "전역일 실시간 계산, 진급일 디데이, 복무율 및 휴가 관리까지 군 생활의 든든한 동반자 모바일 웹앱",
    published_at: "2026-08-05T00:00:00.000Z",
    created_at: "2026-08-05T00:00:00.000Z",
    updated_at: "2026-08-05T00:00:00.000Z",
  },
  {
    id: "app-mymaek",
    slug: "network-crm",
    name: "마이맥 (MyMaek)",
    tagline: "성공을 위한 인맥관리, AI가 직접 관리해주는 나의 AI 비서",
    summary: "소중한 비즈니스 인맥과 관계를 AI가 능동적으로 분석하여, 매일 아침 맞춤형 안부 연락 추천과 호칭을 반영한 메시지 초안을 제안하는 스마트 CRM입니다.",
    description: "마이맥(MyMaek)은 복잡하고 잊기 쉬운 비즈니스 인맥 관리를 AI가 알아서 챙겨주는 지능형 개인 인맥 비서(Personal CRM)입니다. 매일 아침 맞춤형 브리핑을 통해 오늘 누구에게 어떤 계기로 연락해야 하는지 알려주며, 상대방의 직함과 기수에 맞춘 정중한 연락 메시지 초안을 자동으로 생성합니다. 추천 이유와 메시지 속 이름, 직함, 일정은 실제 연락하기 전에 직접 확인하세요.",
    category: "비즈니스 & AI 솔루션",
    platforms: ["Web", "Desktop", "Mobile"],
    publication_status: "published",
    product_status: "live",
    featured: true,
    featured_rank: 6,
    icon_url: "/uploads/mymaek-portfolio.webp",
    hero_image_url: "/uploads/mymaek-portfolio.webp",
    image_alt: "마이맥 AI 인맥 비서 대표 화면",
    app_store_url: null,
    play_store_url: null,
    web_url: "https://network-crm-theta.vercel.app",
    seo_title: "마이맥(MyMaek) - AI가 직접 챙겨주는 나의 스마트 인맥 비서 CRM",
    seo_description: "성공을 위한 능동적 인맥 관리, AI 맞춤형 아침 브리핑과 연락 메시지 초안을 제안하는 개인 맞춤형 AI CRM",
    published_at: "2026-08-06T00:00:00.000Z",
    created_at: "2026-08-06T00:00:00.000Z",
    updated_at: "2026-08-06T00:00:00.000Z",
  },
  {
    id: "app-pxguide",
    slug: "pxguide",
    name: "PX 구매 가이드",
    tagline: "이달의 할인 현황, PX 상품 소개와 스마트 쇼핑 가이드",
    summary: "국군복지단 PX 매장의 월별 할인 품목과 인기 상품 큐레이션, 일반 쇼핑몰 가격 비교 및 가까운 영외 PX 위치 검색 서비스를 제공합니다.",
    description: "PX 구매 가이드는 화장품과 식품 등 관심 상품의 구성과 표시 가격을 비교하고 가까운 영외 매장을 찾는 웹앱입니다. 할인 기간·재고·영업시간은 매장별로 다를 수 있습니다. 출발 전 이용 자격과 당일 운영 여부를 해당 매장에 확인하세요.",
    category: "쇼핑 & 생활정보",
    platforms: ["Web", "Mobile", "PWA"],
    publication_status: "published",
    product_status: "live",
    featured: true,
    featured_rank: 7,
    icon_url: "/uploads/pxguide-portfolio.webp",
    hero_image_url: "/uploads/pxguide-portfolio.webp",
    image_alt: "PX 구매 가이드 대표 화면",
    app_store_url: null,
    play_store_url: null,
    web_url: "https://pxguide.zeromorow.chatgpt.site",
    seo_title: "PX 구매 가이드 - 국군복지단 PX 월별 할인 및 쇼핑 안내",
    seo_description: "PX 인기 화장품·식품 큐레이션, 이달의 할인 행사, 가격비교 및 영외 PX 위치 찾기 스마트 가이드",
    published_at: "2026-08-07T00:00:00.000Z",
    created_at: "2026-08-07T00:00:00.000Z",
    updated_at: "2026-11-18T10:35:00.000Z",
  },
  {
    id: "app-pagol",
    slug: "pagol",
    name: "가자, 파골!",
    tagline: "점수는 간단하게, 파크골프는 즐겁게! 큰 버튼 디지털 스코어카드",
    summary: "회원가입 없이 1~4명이 함께 라운드를 돌며 큰 글씨와 원터치 버튼으로 타수를 기록하고 누적 통계를 확인하는 시니어 친화형 파크골프 앱입니다.",
    description: "가자, 파골!(Pagol)은 어르신들과 파크골프 동호인을 위해 직관적이고 큰 글씨·큰 버튼 인터페이스로 설계된 모바일 디지털 스코어카드입니다. 복잡한 가입 절차나 로그인 없이 구장 입장 즉시 1명에서 4명까지 동반자를 등록하여 18홀 타수를 원터치로 간편하게 기록할 수 있으며, 홀별 파(Par) 대비 스코어, 총타수 합산, 이전 라운드 기록 보관 기능을 제공합니다.",
    category: "스포츠 & 라이프스타일",
    platforms: ["Web", "Mobile", "PWA"],
    publication_status: "published",
    product_status: "live",
    featured: true,
    featured_rank: 8,
    icon_url: "/uploads/pagol-portfolio.webp",
    hero_image_url: "/uploads/pagol-portfolio.webp",
    image_alt: "가자 파골 디지털 스코어카드 대표 화면",
    app_store_url: null,
    play_store_url: null,
    web_url: "https://pagol.zeromorow.chatgpt.site",
    seo_title: "가자, 파골! - 누구나 쉬운 큰 버튼 파크골프 디지털 스코어카드",
    seo_description: "가입 없이 1~4명 동반자 라운드 점수 기록, 시니어 친화형 큰 글씨 인터페이스의 파크골프 점수판",
    published_at: "2026-08-08T00:00:00.000Z",
    created_at: "2026-08-08T00:00:00.000Z",
    updated_at: "2026-08-08T00:00:00.000Z",
  },
  {
    id: "app-cuenote",
    slug: "cuenote",
    name: "큐노트 (CueNote)",
    tagline: "원고를 보며 나의 속도로 자연스럽게 말하는 스마트 텔레프롬프터",
    summary: "유튜브 촬영, 강의, 발표 시 원고를 큰 글씨로 띄워두고 스크롤 속도, 글자 크기, 좌우 반전을 맞춤 조절할 수 있는 무설치 웹 텔레프롬프터입니다.",
    description: "큐노트(CueNote)는 영상 크리에이터, 강사, 발표자를 위해 프로그램 설치 없이 웹 브라우저에서 즉시 실행되는 전문 텔레프롬프터 서비스입니다. 원고 텍스트를 붙여넣기만 하면 사용자가 읽기 속도를 조절할 수 있으며, 폰트 크기, 줄 간격, 텍스트 대비 조절뿐만 아니라 하프미러 및 카메라 프롬프터 장비용 상하좌우 반전(Mirror Mode) 기능을 제공합니다.",
    category: "생산성 & 미디어 도구",
    platforms: ["Web", "Desktop", "Mobile"],
    publication_status: "published",
    product_status: "live",
    featured: true,
    featured_rank: 9,
    icon_url: "/uploads/cuenote-portfolio.webp",
    hero_image_url: "/uploads/cuenote-portfolio.webp",
    image_alt: "큐노트 스마트 텔레프롬프터 대표 화면",
    app_store_url: null,
    play_store_url: null,
    web_url: "https://cuenote.zeromorow.chatgpt.site",
    seo_title: "큐노트(CueNote) - 무설치 발표·촬영용 스마트 웹 텔레프롬프터",
    seo_description: "발표와 영상 촬영을 위한 자동 스크롤 프롬프터. 속도 조절, 글자 크기, 하프미러 반전 모드 지원",
    published_at: "2026-08-09T00:00:00.000Z",
    created_at: "2026-08-09T00:00:00.000Z",
    updated_at: "2026-11-18T10:35:00.000Z",
  },
  {
    id: "app-merge-bistro",
    slug: "merge-bistro",
    name: "머지 비스트로 (Merge Bistro)",
    tagline: "바닷마을 레스토랑 복원 & 고대 유적의 비밀을 푸는 63타일 머지 퍼즐",
    summary: "7×9 머지 보드에서 5대 요리 체인을 합성하고 동물 주민들의 주문을 서빙하며, 고대 유적과 실종된 사장님의 비밀을 밝혀내는 스토리형 머지-2 게임입니다.",
    description: "머지 비스트로: 유적의 비밀(Merge Bistro: Mystery of the Ruins)은 폭풍우로 파산 위기에 처한 바닷마을 해변 레스토랑을 재건하는 63타일(7×9) 머지-2 퍼즐 & 타이쿤 게임입니다. 화덕 베이커리, 바리스타 카페, 항구 그릴 요리, 비스트로 텃밭, 유적 탐사 도구 등 5대 생산 체인의 아이템을 합성해 상위 요리로 진화시키고, 부엉이 촌장·고양이 밀로 등 동물 주민들의 주문을 완료해 7단계 챕터별 인테리어를 복원할 수 있습니다. Web Audio API 기반 절차적 사운드 신시사이저와 오프라인 에너지 회복을 지원합니다.",
    category: "퍼즐 & 타이쿤 게임",
    platforms: ["Web", "Desktop", "Mobile"],
    publication_status: "published",
    product_status: "live",
    featured: true,
    featured_rank: 10,
    icon_url: "/uploads/merge-bistro-portfolio.webp",
    hero_image_url: "/uploads/merge-bistro-portfolio.webp",
    image_alt: "머지 비스트로 유적의 비밀 게임 대표 화면",
    app_store_url: null,
    play_store_url: null,
    web_url: "https://merge-bistro.vercel.app",
    seo_title: "머지 비스트로: 유적의 비밀 - 63타일 머지-2 레스토랑 퍼즐 게임",
    seo_description: "5대 요리 생산 체인과 7단계 레스토랑 복원 스토리를 즐길 수 있는 63타일 머지-2 웹 게임",
    published_at: "2026-11-19T00:00:00.000Z",
    created_at: "2026-11-19T00:00:00.000Z",
    updated_at: "2026-11-27T06:30:00.000Z",
  },
  {
    id: "app-last-trench",
    slug: "last-trench",
    name: "최후의 참호 (LAST TRENCH)",
    tagline: "적들의 파상공세를 막아내고 최후의 전선을 사수하는 3D 참호 디펜스 슈팅",
    summary: "참호 거점을 중심으로 밀려오는 지상 보병, 자폭 드론, 중장갑 보스를 소총과 고정 방어 기관총 포탑으로 섬멸하는 크로스 플랫폼 3D 전술 슈팅 게임입니다.",
    description: "최후의 참호(LAST TRENCH)는 Godot 4.7 엔진으로 제작된 3D TPS 슈팅 & 참호 타워 디펜스(Trench Defense) 게임입니다. 참호 좌우의 지정 방어 슬롯에 기관총 포탑을 설치·수리하고, 전방 시야에서 몰려오는 지상 보병과 공중 자폭 드론, 중장갑 보스 로봇을 소총·수류탄·포탑 화력으로 저지해야 합니다. 1회 긴급 자동 부활, 참호 거점 방어, PC 웹(WebGL) 마우스 조준 및 모바일(Android) 터치 컨트롤을 모두 지원합니다.",
    category: "3D 액션 & 디펜스 게임",
    platforms: ["Web", "Android", "Desktop"],
    publication_status: "published",
    product_status: "live",
    featured: true,
    featured_rank: 11,
    icon_url: "/uploads/last-trench-portfolio.webp",
    hero_image_url: "/uploads/last-trench-portfolio.webp",
    image_alt: "최후의 참호 3D 전술 디펜스 슈팅 게임 대표 화면",
    app_store_url: null,
    play_store_url: null,
    web_url: "https://last-trench.vercel.app",
    seo_title: "최후의 참호 (LAST TRENCH) - 3D 참호 방어 TPS 슈팅 게임",
    seo_description: "소총과 방어 포탑으로 적 보병과 드론, 보스를 막아내는 PC 웹·모바일 크로스 플랫폼 3D 참호 디펜스 게임",
    published_at: "2026-11-26T00:00:00.000Z",
    created_at: "2026-11-26T00:00:00.000Z",
    updated_at: "2026-11-27T06:30:00.000Z",
  },
  {
    id: "app-maeumgongdeok",
    slug: "maeumgongdeok",
    name: "마음공덕 (Mindful Merit)",
    tagline: "하루 1분, 흔들리는 마음을 비우고 공덕을 채우는 불교 명상·힐링 앱",
    summary: "만해 한용운의 『불교대전』에서 구절을 골라 읽고 낭독으로 들어 볼 수 있는 명상 앱입니다. 다시 읽을 문장을 저장하거나 읽기 계획을 세울 수 있습니다.",
    description: "마음공덕(Mindful Merit)은 『불교대전』의 구절을 한 화면에 하나씩 보여 줍니다. 마음에 남은 문장은 찜한 뒤 서재에서 다시 열고, 해설과 원문을 비교해 보세요. 낭독과 배경음의 크기를 맞추거나 명상 타이머로 읽는 시간을 정할 수 있습니다. 알림을 받으려면 기기와 브라우저의 권한 설정을 확인하세요.",
    category: "라이프스타일 & 명상·힐링",
    platforms: ["Android", "Web", "PWA"],
    publication_status: "published",
    product_status: "live",
    featured: true,
    featured_rank: 12,
    icon_url: "/uploads/maeumgongdeok-portfolio.webp",
    hero_image_url: "/uploads/maeumgongdeok-portfolio.webp",
    image_alt: "마음공덕 불교 명상과 힐링 앱 대표 화면",
    app_store_url: null,
    play_store_url: "https://play.google.com/store/apps/details?id=com.honglabai.maeumgongdeok",
    web_url: "https://scroll-the-buddhist-texts.vercel.app",
    seo_title: "마음공덕 – 불교 명상과 힐링 | 만해 한용운 불교대전 1,000편",
    seo_description: "만해 한용운의 『불교대전』 구절을 읽고 낭독으로 듣는 명상 앱. 찜한 구절 다시 보기, 읽기 계획, 명상 타이머 사용 안내",
    published_at: "2026-12-15T00:00:00.000Z",
    created_at: "2026-12-15T00:00:00.000Z",
    updated_at: "2026-12-15T11:45:00.000Z",
  },
];

export async function listAdminApps() {
  const supabase = await createServerSupabaseClient();
  if (!supabase) return STATIC_PORTFOLIO_APPS;

  const { data, error } = await supabase
    .from("apps")
    .select(appSelect)
    .is("deleted_at", null)
    .order("updated_at", { ascending: false });

  if (error) throw new Error(`앱 목록을 불러오지 못했습니다: ${error.message}`);
  return (data ?? []) as AppRecord[];
}

export async function getAdminAppById(id: string) {
  const supabase = await createServerSupabaseClient();
  if (!supabase) return STATIC_PORTFOLIO_APPS.find((app) => app.id === id) ?? null;

  const { data, error } = await supabase
    .from("apps")
    .select(appSelect)
    .eq("id", id)
    .is("deleted_at", null)
    .maybeSingle();

  if (error) throw new Error(`앱을 불러오지 못했습니다: ${error.message}`);
  return data as AppRecord | null;
}

// Keep the portfolio and walkthrough available while the external domain is offline.
function withPublicAvailability(app: AppRecord): AppRecord {
  if (app.slug === "mbtitarot" && app.web_url && /^https:\/\/(www\.)?mbtitarot\.co\.kr(\/|$)/i.test(app.web_url)) {
    return { ...app, web_url: null, product_status: "maintenance", tagline: "외부 연결 점검 중 · 카드 해석 연습 예제는 이용 가능합니다." };
  }
  return app;
}

export async function getPublishedApps(options: { featured?: boolean; limit?: number } = {}) {
  const supabase = createPublicSupabaseClient();
  if (!supabase) {
    let apps = [...STATIC_PORTFOLIO_APPS];
    if (options.featured) {
      apps = apps.filter((app) => app.featured).sort((a, b) => (a.featured_rank ?? 99) - (b.featured_rank ?? 99));
    }
    if (options.limit) {
      apps = apps.slice(0, options.limit);
    }
    return apps.map(withPublicAvailability);
  }

  let query = supabase
    .from("apps")
    .select(appSelect)
    .eq("publication_status", "published")
    .lte("published_at", new Date().toISOString())
    .is("deleted_at", null);

  if (options.featured) {
    query = query.eq("featured", true).order("featured_rank", { ascending: true, nullsFirst: false });
  } else {
    query = query.order("published_at", { ascending: false });
  }

  if (options.limit) query = query.limit(options.limit);
  const { data, error } = await query;

  if (error) {
    logger.error("apps.list_failed", { message: error.message });
    return [];
  }

  return ((data ?? []) as AppRecord[]).map(withPublicAvailability);
}

export async function getPublishedAppBySlug(slug: string) {
  const supabase = createPublicSupabaseClient();
  if (!supabase) {
    const app = STATIC_PORTFOLIO_APPS.find(item => item.slug === slug);
    return app ? withPublicAvailability(app) : null;
  }

  const { data, error } = await supabase
    .from("apps")
    .select(appSelect)
    .eq("slug", slug)
    .eq("publication_status", "published")
    .lte("published_at", new Date().toISOString())
    .is("deleted_at", null)
    .maybeSingle();

  if (error) {
    logger.error("apps.get_failed", { message: error.message });
    return null;
  }

  return data ? withPublicAvailability(data as AppRecord) : null;
}
