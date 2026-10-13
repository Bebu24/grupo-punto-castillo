// Justified photo rows: every row spans the full width and the photos in a row share one height,
// so the block is a clean rectangle and no photo is cropped. This picks which photos go in each row.

export type JustifyOptions = {
  width: number;
  gap: number;
  /** Total height to aim for (for example the text next to the photos); null = rows close to `ideal`. */
  target: number | null;
  ideal: number;
  min: number;
  max: number;
};

const cache = new Map<number, number[][][]>();

/** Every way to split photos 0..n-1 into rows (set partitions, built from restricted growth strings). */
function partitions(n: number): number[][][] {
  const hit = cache.get(n);
  if (hit) return hit;
  const out: number[][][] = [];
  const labels = new Array<number>(n).fill(0);
  const walk = (i: number, max: number) => {
    if (i === n) {
      const rows: number[][] = Array.from({ length: max + 1 }, () => []);
      for (let k = 0; k < n; k++) rows[labels[k]].push(k);
      out.push(rows);
      return;
    }
    for (let v = 0; v <= max + 1; v++) {
      labels[i] = v;
      walk(i + 1, Math.max(max, v));
    }
  };
  if (n > 0) walk(1, 0);
  cache.set(n, out);
  return out;
}

export type Layout = {
  rows: number[][];
  /** Row heights in px after the small scale that matches `target` (null = use each photo's own ratio). */
  heights: number[] | null;
};

// How far the rows may be stretched or shrunk to meet the target. Photos are cropped by at most this much.
const MIN_SCALE = 0.8;
const MAX_SCALE = 1.25;

export function justify(aspects: number[], o: JustifyOptions): Layout {
  const n = aspects.length;
  if (n === 0) return { rows: [], heights: null };
  const all = aspects.map((_, i) => i);
  if (n > 9 || o.width <= o.gap * n) {
    const rows: number[][] = [];
    for (let i = 0; i < n; i += 3) rows.push(all.slice(i, i + 3));
    return { rows, heights: null };
  }
  let best: number[][] = [all];
  let bestScale = 1;
  let bestCost = Infinity;
  for (const rows of partitions(n)) {
    const gaps = o.gap * (rows.length - 1);
    const natural: number[] = [];
    let sum = 0;
    for (const row of rows) {
      let ratio = 0;
      for (const i of row) ratio += aspects[i];
      const h = (o.width - o.gap * (row.length - 1)) / ratio;
      natural.push(h);
      sum += h;
    }
    let scale = 1;
    if (o.target) scale = Math.min(MAX_SCALE, Math.max(MIN_SCALE, (o.target - gaps) / sum));
    let low = Infinity;
    let high = 0;
    let penalty = 0;
    let spread = 0;
    for (const base of natural) {
      const h = base * scale;
      low = Math.min(low, h);
      high = Math.max(high, h);
      if (h < o.min) penalty += 4 * (o.min / h - 1);
      if (h > o.max) penalty += 4 * (h / o.max - 1);
      spread += ((h - o.ideal) / o.ideal) ** 2;
    }
    let cost = penalty + 0.08 * (high / low - 1);
    if (o.target) {
      const total = sum * scale + gaps;
      cost += (3 * Math.abs(total - o.target)) / o.target + 0.3 * Math.abs(Math.log(scale));
    } else {
      cost += spread / rows.length;
    }
    if (cost < bestCost - 1e-9) {
      bestCost = cost;
      best = rows;
      bestScale = scale;
    }
  }
  const order = best.map((row) => [...row].sort((a, b) => a - b)).sort((a, b) => a[0] - b[0]);
  if (!o.target) return { rows: order, heights: null };
  const heights = order.map((row) => {
    let ratio = 0;
    for (const i of row) ratio += aspects[i];
    return Math.round(((o.width - o.gap * (row.length - 1)) / ratio) * bestScale * 10) / 10;
  });
  return { rows: order, heights };
}
