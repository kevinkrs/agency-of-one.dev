// The example behind the drawing of the waiting worker: one worker, three jobs. Starting a job takes
// 2 s, the answer needs 6 s, saving it takes 2 s.
export const JOBS = 3;
export const START = 2, WAIT = 6, SAVE = 2;
export type Job = { start: number; answer: number; save: number };

export function timeline(collectLater: boolean) {
  const jobs: Job[] = [];
  let free = 0; // when the worker can do something next
  for (let j = 0; j < JOBS; j++) {
    const start = free, answer = start + START + WAIT;
    jobs.push({ start, answer, save: answer });
    free = collectLater ? start + START : answer + SAVE;
  }
  // Collecting later: back to each job once its answer is in.
  if (collectLater) for (const job of jobs) { job.save = Math.max(free, job.answer); free = job.save + SAVE; }
  return { jobs, end: free, stuck: collectLater ? 0 : JOBS * WAIT };
}
