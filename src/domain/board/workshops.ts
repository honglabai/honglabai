import { groupA } from './check-a';
import { groupB } from './check-b';
import { groupC } from './check-c';

export const exercises = [...groupA, ...groupB, ...groupC];
export const features = new Map([
  ...exercises.map(({slug, step, title}) => [slug, {step, title, observed: false}] as const),
  ['miliyday', {step: 2, title: '8월 31일 입대 예시에서 계산기가 표시한 전역일 확인하기', observed: true}],
  ['cuenote', {step: 6, title: '같은 원고를 0.75배속으로 바꾸면 몇 초가 더 필요할까?', observed: true}],
  ['pxguide', {step: 3, title: '한 상품의 온라인 비교가가 699원에서 584원으로 바뀐 순간', observed: true}],
] as [string, {step: number; title: string; observed: boolean}][]);
