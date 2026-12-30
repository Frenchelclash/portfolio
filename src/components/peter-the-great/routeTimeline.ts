import type { peterRoute } from "@/lib/content";
import { routeLine } from "./routeLine";
import { otherRoutes } from "./routeOutlines";

// Keep the game's 1.5 s inOutQuad travel. In the demo a brief stop replaces
// the playable scene at each flag.
const departure = 1500;
const travel = 1500;
const step = travel + 500;
const stages = ["north", "bend", "port", "fort", "islands"] as const;
const arrival = departure + step * (stages.length - 1) + travel;

export const timeline: [number, keyof typeof peterRoute.captions][] = [
  [0, "start"],
  ...stages.map((stage, i): [number, typeof stage] => [departure + i * step, stage]),
  [arrival, "finish"],
  [arrival + 1000, "finish"],
];

// Adapted from peter-the-game/src/screens/RouteMap/curvePath.ts.
// Measure once so seeking backwards uses exactly the same path as playback.
function prepareRoute(polylines: typeof routeLine.legPolylines) {
  const legs = polylines.map(points => {
    const lengths = [0];
    for (let i = 1; i < points.length; i++) {
      const a = points[i - 1], b = points[i];
      lengths.push(lengths[i - 1] + Math.hypot(b.x - a.x, b.y - a.y));
    }
    return { points, lengths, coordinates: points.map(p => `${p.x},${p.y}`).join(" ") };
  });
  const stops = [...legs.map(leg => leg.points[0]), legs.at(-1)!.points.at(-1)!];
  const points = polylines.flat();
  const xs = points.map(p => p.x);
  const ys = points.map(p => p.y);
  const left = Math.min(...xs), top = Math.min(...ys);
  const viewBox = [left - 70, top - 70, Math.max(...xs) - left + 140, Math.max(...ys) - top + 140].join(" ");
  return { legs, stops, viewBox };
}

export const routes = [routeLine.legPolylines, ...otherRoutes].map(prepareRoute);

export function routeFrame(time: number, { legs } = routes[0]) {
  const elapsed = Math.max(0, time - departure);
  const index = Math.min(Math.floor(elapsed / step), legs.length - 1);
  const t = Math.min(1, (elapsed - index * step) / travel);
  const { points, lengths } = legs[index];
  const eased = t < 0.5 ? 2 * t * t : 1 - 2 * (1 - t) ** 2;
  const distance = eased * lengths.at(-1)!;
  let i = 1;
  while (lengths[i] < distance) i++;
  const fraction = (distance - lengths[i - 1]) / (lengths[i] - lengths[i - 1]);
  const a = points[i - 1], b = points[i];
  return {
    x: a.x + (b.x - a.x) * fraction,
    y: a.y + (b.y - a.y) * fraction,
    reached: t === 1 ? index + 1 : index,
  };
}
