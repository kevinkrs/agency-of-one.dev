import { expect, test } from 'bun:test';
import { JOBS, simulate } from './workers';

test('waiting workers need 30 seconds and are stuck for 96 of them in total', () => {
  expect(simulate(false)).toMatchObject({ end: 30, stuck: 96 });
});

test('collecting later finishes the same jobs in 12 seconds with nobody stuck', () => {
  const r = simulate(true);
  expect(r).toMatchObject({ end: 12, stuck: 0 });
  expect(r.outside.length).toBe(JOBS);
});

test('no worker does two things at once', () => {
  for (const later of [false, true]) {
    const { bars } = simulate(later);
    for (const a of bars) for (const b of bars) if (a !== b && a.worker === b.worker) expect(a.start + a.length <= b.start || b.start + b.length <= a.start).toBe(true);
  }
});
