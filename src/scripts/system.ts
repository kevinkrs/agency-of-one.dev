// The routes data takes through the system, shared by the drawing and the traffic animation.
export type Flow = 'browse' | 'order' | 'ask';
export type Mode = 'normal' | 'bots' | 'server' | 'model';
type Point = [number, number];

/** The parts one journey passes at a size (1 to 3), in order. */
export function route(flow: Flow, size: number): string[] {
  const start = ['user', 'limit', ...(size > 1 ? ['lb'] : []), 'server'];
  if (flow === 'browse') return [...start, 'cache'];
  if (flow === 'order') return [...start, 'actions', ...store(size)];
  return [...start, ...(size > 1 ? ['queue', 'worker'] : []), 'harness', ...(size > 1 ? ['gateway'] : []), 'model'];
}
export const store = (size: number) => (size === 3 ? ['router', 'shards'] : ['db']);

/** Where the parts of the traffic drawing sit. Parts that exist more than once have several places. */
export const places = (id: string, size: number): Point[] => ({
  user: [[75, 290]], cdn: [[225, 95]], limit: [[235, 290]], lb: [[385, 290]],
  server: size === 1 ? [[545, 290]] : size === 2 ? [[545, 215], [545, 365]] : [[545, 160], [545, 290], [545, 420]],
  cache: [[740, 95]], actions: [[760, 290]], router: [[900, 290]], db: [[1080, 290]], standby: [[1080, 110]],
  shards: [[1080, 110], [1080, 205], [1080, 300], [1080, 395]],
  queue: [[620, 535]], worker: [[745, 535]], harness: [[870, 535]], gateway: [[985, 535]],
  model: size === 3 ? [[1110, 500], [1110, 575]] : [[1110, 535]],
} as Record<string, Point[]>)[id]!;

/** The monitoring panel in the drawing. */
export const panel = { x: 39, y: 462, w: 320, h: 116 };

/** How many requests are drawn: half on a narrow drawing, twice as many in an attack, where every second one is a bot. */
export const crowd = (size: number, narrow: boolean, mode: Mode) => Math.round([45, 260, 900][size - 1]! * (narrow ? 0.5 : 1)) * (mode === 'bots' ? 2 : 1);

/** The place that is out of order when a server or a model host fails. */
export const down = (id: string, size: number) => (id === 'server' && size > 1 ? 1 : 0);

export type Trip = { kind: Flow | 'blocked'; stops: { id: string; slot: number }[]; end: 'ok' | 'error' | 'wait' };

/** One request in a situation. `bot`: it comes from the script that attacks. */
export function trip(size: number, mode: Mode, bot = mode === 'bots' && Math.random() < 0.5): Trip {
  const pick = (id: string) => {
    let slots = places(id, size).map((_, i) => i);
    if (slots.length > 1 && (id === mode)) slots = slots.filter((i) => i !== down(id, size));
    else if (id === 'model') slots = [0];
    return { id, slot: slots[Math.floor(Math.random() * slots.length)]! };
  };
  if (bot) {
    const through = size === 1 && Math.random() < 0.25;
    return { kind: 'blocked', stops: ['user', 'limit', ...(through ? ['server'] : [])].map(pick), end: through ? 'ok' : 'error' };
  }
  const r = Math.random();
  const kind: Flow = r < 0.6 ? 'browse' : r < 0.82 ? 'order' : 'ask';
  let ids = route(kind, size), end: Trip['end'] = 'ok';
  if (kind === 'browse') {
    if (size > 1 && Math.random() < 0.35) ids = ['user', 'cdn'];
    else if (Math.random() < 0.2) ids = [...ids.slice(0, -1), ...store(size)];
  }
  if (kind === 'ask' && mode !== 'model' && Math.random() < 0.3) ids = [...ids.slice(0, ids.indexOf('harness') + 1), 'actions', ...store(size)];
  if (size === 2 && ids.at(-1) === 'db' && kind !== 'browse') ids = [...ids, 'standby'];
  if (mode === 'server' && size === 1) { ids = ids.slice(0, ids.indexOf('server') + 1); end = 'error'; }
  if (mode === 'model' && kind === 'ask' && size === 1) end = 'error';
  if (mode === 'model' && kind === 'ask' && size === 2) { ids = ids.slice(0, ids.indexOf('queue') + 1); end = 'wait'; }
  return { kind, stops: ids.map(pick), end };
}

/** The line a trip draws. Parts in the same row join straight, others with a smooth S. */
export function line(points: Point[]): string {
  return points.map(([x, y], i) => {
    if (!i) return `M${x} ${y}`;
    const [a, b] = points[i - 1]!;
    // A long straight line would run through the part in between, so it passes below.
    if (b === y && x - a > 340) return `C${a + 130} ${b + 115} ${x - 130} ${b + 115} ${x} ${y}`;
    if (b === y) return `H${x}`;
    if (Math.abs(x - a) < 130 && Math.abs(y - b) > 200) { const m = (b + y) / 2; return `C${a} ${m} ${x} ${m} ${x} ${y}`; }
    const m = (a + x) / 2;
    return `C${m} ${b} ${m} ${y} ${x} ${y}`;
  }).join('');
}
