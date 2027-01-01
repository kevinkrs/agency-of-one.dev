import { expect, test } from 'bun:test';
import { parts } from '../data/site';
import { crowd, down, line, places, route, trip, type Flow, type Mode } from './system';

const flows: Flow[] = ['browse', 'order', 'ask'];
const many = (size: number, mode: Mode) => Array.from({ length: 2000 }, () => trip(size, mode));

test('routes only use parts that exist at that size', () => {
  for (const size of [1, 2, 3]) {
    const there = parts.filter((p) => p.s <= size && size <= (p.u ?? 3)).map((p) => p.id);
    for (const flow of flows) for (const id of route(flow, size)) expect(there).toContain(id);
    for (const t of many(size, 'normal')) for (const s of t.stops) { expect(there).toContain(s.id); expect(places(s.id, size)[s.slot]).toBeDefined(); }
  }
});
test('nothing reaches a failed server when there is another one', () => {
  for (const size of [2, 3]) for (const t of many(size, 'server')) expect(t.stops.some((s) => s.id === 'server' && s.slot === down('server', size))).toBe(false);
});
test('one failed server stops the whole shop at 100 users', () => {
  for (const t of many(1, 'server')) { expect(t.stops.at(-1)!.id).toBe('server'); expect(t.end).toBe('error'); }
});
test('a failed model never stops browsing or orders', () => {
  for (const size of [1, 2, 3]) for (const t of many(size, 'model')) if (t.kind !== 'ask') expect(t.end).toBe('ok');
});
test('questions wait at 10,000 users and use the second host at 10 million', () => {
  for (const t of many(2, 'model')) if (t.kind === 'ask') expect([t.stops.at(-1)!.id, t.end]).toEqual(['queue', 'wait']);
  for (const t of many(3, 'model')) if (t.kind === 'ask') expect(t.stops.at(-1)).toEqual({ id: 'model', slot: 1 });
});
test('bots stop at the limiter once it stands in front of the servers', () => {
  for (const size of [2, 3]) for (const t of many(size, 'bots')) if (t.kind === 'blocked') expect([t.stops.at(-1)!.id, t.end]).toEqual(['limit', 'error']);
});
test('a read that skips the actions is not drawn through them', () => {
  for (const [size, to] of [[1, 'db'], [3, 'router']] as const) {
    const from = places('server', size).find(([, y]) => y === places(to, size)[0]![1])!;
    expect(line([from, places(to, size)[0]!])).toContain('C');
    expect(line([from, places('actions', size)[0]!])).toContain('H');
  }
});
test('at 100 users some bots get through to the server, and those do not count as blocked', () => {
  const bots = many(1, 'bots').filter((t) => t.kind === 'blocked');
  for (const t of bots) expect(t.end).toBe(t.stops.at(-1)!.id === 'server' ? 'ok' : 'error');
  expect(new Set(bots.map((t) => t.end)).size).toBe(2);
});
test('an attack comes on top of the customers', () => {
  for (const size of [1, 2, 3]) for (const narrow of [true, false]) expect(crowd(size, narrow, 'bots')).toBe(2 * crowd(size, narrow, 'normal'));
  expect(crowd(3, true, 'normal')).toBe(450);
});
test('a route is its steps drawn one after the other', () => {
  const stops = route('order', 3).map((id) => places(id, 3)[0]!);
  const steps = stops.slice(1).map((p, i) => line([stops[i]!, p]).replace(/^M\S+ [\d.]+/, ''));
  expect(line(stops)).toBe(line([stops[0]!]) + steps.join(''));
});
