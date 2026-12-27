import { expect, test } from 'vitest';
import { features } from '@/domain/board/workshops';
import { ALL_DEVLOG_POSTS } from '@/domain/devlog/index';
import { exampleGroups, getWorkedExample } from '@/domain/devlog/expansions';

const examples = exampleGroups.flatMap(group => Object.entries(group));
const featured = ALL_DEVLOG_POSTS.filter(post => features.get(post.appSlug)?.step === post.stepNumber);
const eligible = ALL_DEVLOG_POSTS.filter(post => !featured.includes(post));

test('the 108 non-featured notes have exactly one example apiece, keyed by immutable note ID', () => {
  expect(featured).toHaveLength(12);
  expect(eligible).toHaveLength(108);
  expect(examples.map(([id]) => id).sort()).toEqual(eligible.map(post => post.id).sort());
  for (const post of featured) expect(getWorkedExample(post.id)).toBeUndefined();
});

test('every example includes a unique setup, procedure, expected outcome and boundary', () => {
  const keys = ['title', 'setup', 'expected', 'edge'] as const;
  for (const [id, example] of examples) {
    for (const key of keys) expect(example[key].trim().length, `${id}: ${key}`).toBeGreaterThan(12);
    expect(example.steps.length, id).toBeGreaterThanOrEqual(2);
    expect(example.steps.every(step => step.trim().length >= 14), id).toBe(true);
    expect([example.setup, ...example.steps, example.expected, example.edge].join('').length, id).toBeGreaterThanOrEqual(245);
  }
  for (const key of keys) {
    expect(new Set(examples.map(([, example]) => example[key])).size, key).toBe(examples.length);
  }
});
