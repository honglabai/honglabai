import a from './expansion-a.json';
import b from './expansion-b.json';
import c from './expansion-c.json';
import d from './expansion-d.json';
import e from './expansion-e.json';
import f from './expansion-f.json';

export type WorkedExample = {
  title: string;
  setup: string;
  steps: string[];
  expected: string;
  edge: string;
};

export const exampleGroups: ReadonlyArray<Readonly<Record<string, WorkedExample>>> = [a, b, c, d, e, f];
const examples = new Map(exampleGroups.flatMap(group => Object.entries(group)));

export function getWorkedExample(noteId: string) {
  return examples.get(noteId);
}
