export type Workshop = {
  slug: string;
  step: number;
  title: string;
  question: string;
  method: string;
  pitfall: string;
  fields: string[];
  cases: { label: string; values: string[]; expected: string; why: string }[];
  run: (values: string[]) => string;
};
