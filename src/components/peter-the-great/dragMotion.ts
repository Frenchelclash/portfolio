type Point = { x: number; y: number };

export function progress(time: number, start: number, duration: number) {
  return Math.max(0, Math.min(1, (time - start) / duration));
}

export function move(from: Point, to: Point, t: number, lift = 0) {
  const p = t * t * (3 - 2 * t);
  return {
    x: from.x + (to.x - from.x) * p,
    y: from.y + (to.y - from.y) * p - lift * Math.sin(Math.PI * p),
  };
}
