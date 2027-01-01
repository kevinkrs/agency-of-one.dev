// Draws the requests of the traffic drawing on a canvas, one per visible size.
import { crowd, line, places, trip, type Mode, type Trip } from './system';

type Dot = { trip: Trip; path: number[]; len: number; at: number; speed: number; lane: number; hold: number };
const STEP = 4; // drawing units between two samples of a path
const SPREAD = [2, 5, 10.5];
const SAMPLE = 0.2, KEEP = 50; // the monitoring panel shows the last 10 seconds
const still = matchMedia('(prefers-reduced-motion: reduce)');
const probe = document.createElementNS('http://www.w3.org/2000/svg', 'path');
const steps = new Map<string, number[]>();

// Points along one step of a route, without the first one. Measuring is slow, so it happens once
// per step and not once per route.
function sample(d: string) {
  let p = steps.get(d);
  if (!p) {
    probe.setAttribute('d', d);
    const len = probe.getTotalLength(), n = Math.ceil(len / STEP);
    p = [];
    for (let i = 1; i <= n; i++) { const { x, y } = probe.getPointAtLength((i / n) * len); p.push(x, y); }
    steps.set(d, p);
  }
  return p;
}

document.querySelectorAll<HTMLElement>('[data-traffic]').forEach((root) => {
  const size = Number(root.dataset.traffic), canvas = root.querySelector('canvas')!, ctx = canvas.getContext('2d')!;
  const section = root.closest('.sizes')!, css = getComputedStyle(root);
  const colour: Record<string, string> = { browse: css.getPropertyValue('--browse'), order: css.getPropertyValue('--order'), ask: css.getPropertyValue('--ask'), blocked: css.getPropertyValue('--blocked') };
  let dots: Dot[] = [], frame = 0, last = 0, scale = 1, mode: Mode = 'normal', narrow = false;

  const chosen = () => section.querySelector<HTMLInputElement>('[name=mode]:checked')!.value as Mode;
  // `bot` keeps a dot what it was, so an attack comes on top of the customers and does not replace them.
  const make = (anywhere: boolean, bot: boolean): Dot => {
    const t = trip(size, mode, bot), stops = t.stops.map((s) => places(s.id, size)[s.slot]!);
    const path = [...stops[0]!, ...stops.slice(1).flatMap((p, i) => sample(line([stops[i]!, p])))];
    const len = path.length / 2 - 2;
    return { trip: t, path, len, at: anywhere ? Math.random() * len : 0, speed: 38 + Math.random() * 22, lane: (Math.random() + Math.random() - 1) * SPREAD[size - 1]!, hold: 0 };
  };
  const fill = () => { dots = Array.from({ length: crowd(size, narrow, mode) }, (_, i) => make(true, mode === 'bots' && i % 2 === 1)); };

  // What the monitoring panel shows: requests that finish per second, smoothed.
  const meters = [...root.querySelectorAll<SVGElement>('[data-line]')].map((el) => ({
    kind: el.dataset.line!, tall: Number(el.dataset.tall), done: 0, rate: 0, past: [] as number[],
    loop: el.querySelector('.loop')!, area: el.querySelector('.area')!, line: el.querySelector('.line')!,
  }));
  let since = 0, usual: number[] = [];
  function measure(dt: number) {
    if ((since += dt) < SAMPLE) return;
    for (const m of meters) { m.rate += (m.done / since - m.rate) * 0.18; m.done = 0; m.past.push(m.rate); if (m.past.length > KEEP) m.past.shift(); }
    since = 0;
  }
  function plot() {
    meters.forEach((m, i) => {
      // Blocked requests share the scale of browsing; the others are compared with a normal day.
      const full = (usual[m.kind === 'blocked' ? 0 : i] || 1) * 1.6;
      const pts = m.past.map((v, k) => `${((k / (KEEP - 1)) * 200).toFixed(1)} ${(m.tall * (1 - Math.min(1, v / full))).toFixed(1)}`).join('L');
      m.line.setAttribute('d', `M${pts}`); m.area.setAttribute('d', `M0 ${m.tall}L${pts}V${m.tall}Z`);
    });
  }

  // A point on the dot's path, moved sideways to its lane.
  const point = (d: Dot, at: number): [number, number] => {
    const i = Math.max(0, Math.min(d.len, Math.floor(at))), f = Math.max(0, Math.min(1, at - i)), p = d.path;
    const x = p[i * 2]!, y = p[i * 2 + 1]!, dx = p[i * 2 + 2]! - x, dy = p[i * 2 + 3]! - y, n = Math.hypot(dx, dy) || 1;
    return [x + dx * f - (dy / n) * d.lane, y + dy * f + (dx / n) * d.lane];
  };

  function draw() {
    ctx.setTransform(scale, 0, 0, scale, 0, 0);
    ctx.clearRect(0, 0, 1200, 640);
    ctx.lineCap = 'round';
    ctx.lineWidth = Math.max(3, 1.6 / scale);
    for (const kind of ['browse', 'order', 'ask', 'blocked']) {
      ctx.strokeStyle = colour[kind]!;
      ctx.beginPath();
      for (const d of dots) {
        if (d.trip.kind !== kind || d.hold) continue;
        ctx.moveTo(...point(d, d.at - 2.6)); ctx.lineTo(...point(d, d.at));
      }
      ctx.stroke();
    }
    // Where a request ends badly it flares up; where it has to wait it queues.
    for (const d of dots) {
      if (!d.hold) continue;
      const [x, y] = point(d, d.len), wait = d.trip.end === 'wait', a = d.lane * 7.1 + d.speed;
      ctx.globalAlpha = wait ? 0.9 : 1 - d.hold;
      ctx.fillStyle = colour[d.trip.kind]!;
      const r = wait ? 40 + (d.speed % 7) * 2.4 : 34 + d.hold * 30;
      ctx.beginPath(); ctx.arc(x + Math.cos(a) * r, y + Math.sin(a) * r, 2.2, 0, 7); ctx.fill();
    }
    ctx.globalAlpha = 1;
  }
  function step(dt: number) {
    dots.forEach((d, i) => {
      if (d.at < d.len) d.at += d.speed * dt;
      else {
        const bot = d.trip.kind === 'blocked';
        if (!d.hold && (d.trip.end === 'ok') !== bot) for (const m of meters) if (m.kind === d.trip.kind) m.done++;
        if (d.trip.end === 'ok' || (d.hold += dt / (d.trip.end === 'wait' ? 6 : 0.7)) > 1) dots[i] = make(false, bot && mode === 'bots');
      }
    });
    measure(dt);
  }
  // Runs 20 seconds ahead without drawing, so the panel has a past to show.
  const warm = () => { for (let i = 0; i < 200; i++) step(0.1); };
  // Measures a normal day first, as the panel compares with it.
  function begin() {
    mode = 'normal'; fill(); warm();
    usual = meters.map((m) => m.past.reduce((a, b) => a + b, 0) / m.past.length);
    meters.forEach((m) => m.loop.classList.remove('loop'));
    mode = chosen();
    if (mode !== 'normal') { fill(); if (still.matches) warm(); }
    plot();
  }
  function tick(now: number) {
    step(Math.min(0.05, (now - last) / 1000)); last = now;
    draw();
    if (!since) plot();
    frame = requestAnimationFrame(tick);
  }
  let seen = false;
  const start = () => { cancelAnimationFrame(frame); if (!seen) return; if (still.matches) draw(); else { last = performance.now(); frame = requestAnimationFrame(tick); } };

  new ResizeObserver(() => {
    if (!root.clientWidth) return;
    const ratio = Math.min(2, devicePixelRatio);
    canvas.width = root.clientWidth * ratio; canvas.height = root.clientHeight * ratio;
    scale = canvas.width / 1200;
    if (!dots.length || narrow !== root.clientWidth < 600) { narrow = root.clientWidth < 600; begin(); }
    draw();
  }).observe(root);
  // A hidden size has no box, so this also stops the two that are not shown.
  new IntersectionObserver(([e]) => { seen = e!.isIntersecting; start(); }).observe(root);
  section.addEventListener('change', (e) => {
    if ((e.target as HTMLInputElement).name !== 'mode' || !dots.length) return;
    mode = chosen(); fill(); if (still.matches) warm(); draw(); plot();
  });
  still.addEventListener('change', start);
});
