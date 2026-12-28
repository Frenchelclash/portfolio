import { createContext, useContext, useLayoutEffect, useRef, type ReactNode } from "react";

export const Timeline = createContext({ start: 0, duration: 0 });
type Cue = [number, Keyframe];

export function Track({ frames, children }: { frames: Cue[]; children: ReactNode }) {
  const { start, duration } = useContext(Timeline);
  const group = useRef<SVGGElement>(null);
  useLayoutEffect(() => {
    if (!frames.length) return;
    const keys = frames.map(([time, frame]) => ({
      offset: Math.max(0, (time - start) * 1000 / duration),
      easing: "ease-in-out",
      ...frame,
    }));
    // Hold the first and last pose between actions, including when seeking.
    const animation = group.current!.animate(
      [{ ...keys[0], offset: 0 }, ...keys, { ...keys[keys.length - 1], offset: 1 }],
      { duration, fill: "both" }
    );
    animation.pause();
    return () => animation.cancel();
  }, [frames, start, duration]);
  return <g ref={group}>{children}</g>;
}

export function RevealAt({ at, children }: { at: number; children: ReactNode }) {
  return (
    <Track frames={[[at, { opacity: 0 }], [at + 0.55, { opacity: 1 }]]}>
      {children}
    </Track>
  );
}

export function translate(x: number, y: number) {
  return { transform: `translate(${x}px, ${y}px)` };
}
