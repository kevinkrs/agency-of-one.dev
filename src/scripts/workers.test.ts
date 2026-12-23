import { expect, test } from 'bun:test';
import { JOBS, SAVE, START, timeline } from './workers';

test('waiting for each answer takes 30 seconds, 18 of them stuck', () => {
  expect(timeline(false)).toMatchObject({ end: 30, stuck: 18 });
});

test('collecting later finishes the same jobs in 14 seconds with nobody stuck', () => {
  expect(timeline(true)).toMatchObject({ end: 14, stuck: 0 });
});

test('the worker does one thing at a time and never saves before the answer is in', () => {
  for (const later of [false, true]) {
    const { jobs } = timeline(later);
    const tasks = jobs.flatMap((j) => [[j.start, j.start + START], [j.save, j.save + SAVE]]).sort((a, b) => a[0] - b[0]);
    expect(tasks.length).toBe(JOBS * 2);
    for (let i = 1; i < tasks.length; i++) expect(tasks[i][0]).toBeGreaterThanOrEqual(tasks[i - 1][1]);
    for (const j of jobs) expect(j.save).toBeGreaterThanOrEqual(j.answer);
  }
});
