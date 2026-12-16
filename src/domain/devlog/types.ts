export type DevLogStage =
  | "기획·설계"
  | "핵심 구현"
  | "UI/UX"
  | "최적화·검증"
  | "배포·출시";

export type DevLogPost = {
  id: string;
  slug: string;
  appSlug: string;
  stepNumber: number; // 1 ~ 10
  stage: DevLogStage;
  title: string;
  date: string;
  readTime: string;
  summary: string;
  heroImage: string;
  imageCaption: string;
  problem: string;
  approach: string[];
  implementationDetails: string[];
  codeSnippet?: {
    title: string;
    language: string;
    code: string;
  };
  outcome: string;
  tags: string[];
};

export type DevLogAppFolder = {
  appSlug: string;
  name: string;
  shortName: string;
  category: string;
  icon: string;
  coverImage: string;
  liveUrl: string;
  stack: string[];
  summary: string;
};
