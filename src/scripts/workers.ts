// The example behind the drawing on /work/waiting-workers/: 12 jobs, 4 workers. Starting a job takes
// 1 s, the other company needs 8 s, saving the result takes 1 s.
export const JOBS = 12, WORKERS = 4;
const START = 1, WAIT = 8, SAVE = 1;
export type Bar = { worker: number; start: number; length: number; kind: 'work' | 'wait' };

export function simulate(collectLater: boolean) {
  const free = Array<number>(WORKERS).fill(0), bars: Bar[] = [], outside: { start: number; length: number }[] = [];
  // The worker that can start soonest, not before `from`.
  const take = (from: number) => {
    const worker = free.reduce((best, f, i) => (Math.max(f, from) < Math.max(free[best], from) ? i : best), 0);
    return { worker, start: Math.max(free[worker], from) };
  };
  const ready: number[] = [];
  for (let j = 0; j < JOBS; j++) {
    const { worker, start } = take(0), sent = start + START, done = sent + WAIT;
    bars.push({ worker, start, length: START, kind: 'work' });
    outside.push({ start: sent, length: WAIT });
    if (collectLater) { free[worker] = sent; ready.push(done); continue; }
    bars.push({ worker, start: sent, length: WAIT, kind: 'wait' }, { worker, start: done, length: SAVE, kind: 'work' });
    free[worker] = done + SAVE;
  }
  for (const r of ready) {
    const { worker, start } = take(r);
    bars.push({ worker, start, length: SAVE, kind: 'work' });
    free[worker] = start + SAVE;
  }
  return { bars, outside, end: Math.max(...free), stuck: bars.filter((b) => b.kind === 'wait').reduce((sum, b) => sum + b.length, 0) };
}
