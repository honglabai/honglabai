import { expect, test } from 'vitest';
import { existsSync } from 'node:fs';
import { exercises, features } from '@/domain/board/workshops';
import { DEVLOG_APP_FOLDERS, getDevLogPostsByApp } from '@/domain/devlog/index';

test('one feature per series, tied to a published note and the right evidence type', () => {
  expect(features.size).toBe(DEVLOG_APP_FOLDERS.length);
  for (const {appSlug} of DEVLOG_APP_FOLDERS) {
    const item = features.get(appSlug)!;
    expect(getDevLogPostsByApp(appSlug).filter(p => p.stepNumber === item.step)).toHaveLength(1);
    expect(item.observed).toBe(['pxguide', 'cuenote', 'miliyday'].includes(appSlug));
  }
  for (const name of ['month-edge','unit-page','pace-base','pace-slow']) {
    expect(existsSync(`public/workshops/${name}.jpg`)).toBe(true);
  }
});
for (const lab of exercises) {
  for (const example of lab.cases) {
    test(`${lab.slug}: ${example.label}`, () => {
      expect(example.values).toHaveLength(lab.fields.length);
      expect(lab.run([...example.values])).toBe(example.expected);
      expect(example.why.trim()).not.toBe('');
    });
  }
}
