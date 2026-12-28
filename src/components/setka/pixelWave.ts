export const bigButtonPath = "M49 64H25V56H17V40H1V8H9V0H276V2H291V10H299V2H307V10H315V18H307V26H315V34H323V58H315V66H49ZM323 10H315V2H323Z";
export const smallButtonPath = "M1 0H204V2.35254H211V11.7646H219V21.1768H227V40.168H219V40H24V37.6475H17V28.2354H9V18.8232H1ZM219 2.35254H227V11.7646H219Z";

// Normalized origins let the live buttons and the registration replay share
// the same 8px grid. Seed the jitter so seeking reproduces the same frame.
export function pixelWave(width: number, height: number, originX: number, originY: number) {
  const columns = Math.round(width / 8);
  const rows = Math.round(height / 8);
  const w = width / columns;
  const h = height / rows;
  const cx = originX * width;
  const cy = originY * height;
  const radius = Math.hypot(Math.max(cx, width - cx), Math.max(cy, height - cy));
  let seed = 42;
  return Array.from({ length: columns * rows }, (_, i) => {
    const x = (i % columns) * w;
    const y = Math.floor(i / columns) * h;
    const distance = Math.hypot(x + w / 2 - cx, y + h / 2 - cy);
    seed = seed * 16807 % 2147483647;
    const delay = Math.max(0, 360 * (distance / radius) ** 1.45 + (seed / 2147483647 - .5) * 44);
    return { delay, path: `M${x - 1} ${y - 1}h${w + 2}v${h + 2}h-${w + 2}Z` };
  });
}
