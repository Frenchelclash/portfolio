"use client";

import { type ReactNode, useEffect, useRef, useState } from "react";
import { useInView, useReducedMotion } from "motion/react";

export type PlayerProps<Stage extends string> = {
  id: string;
  controls: { play: string; pause: string; replay: string; seek: string };
  screensClassName: string;
  heading?: ReactNode;
  comparison?: (time: number) => ReactNode;
  copy: {
    title: string;
    captions: Record<Stage, string>;
    note?: string;
  };
  timeline: [number, Stage][];
  clicks?: number[];
  stillAt: number;
  visibleAmount?: number;
  chapters?: { label: string; start: number }[];
  children: (frame: { time: number; stage: Stage; elapsed: number; clickTime: number | null }) => ReactNode;
};

// All screens, captions and pointer effects follow the same playhead.
export default function DemoPlayer<Stage extends string>({
  id, copy, controls, screensClassName, heading, timeline, clicks, stillAt, chapters, children, visibleAmount, comparison,
}: PlayerProps<Stage>) {
  const duration = timeline[timeline.length - 1][0];
  const [position, setPosition] = useState<number | null>(null);
  const [paused, setPaused] = useState(false);
  const reduceMotion = useReducedMotion();
  const screens = useRef<HTMLDivElement>(null);
  const visible = useInView(screens, { amount: visibleAmount ?? 0.6 });
  const [hidden, setHidden] = useState(false);
  useEffect(() => {
    const sync = () => setHidden(document.hidden);
    sync();
    document.addEventListener("visibilitychange", sync);
    return () => document.removeEventListener("visibilitychange", sync);
  }, []);
  const still = visible && reduceMotion && position === null;
  const time = position ?? (still ? stillAt : 0);
  const [start, stage] = timeline.findLast(([at]) => at <= time)!;
  const press = clicks?.find(at => time >= at - 950 && time <= at + 800);
  const finished = time >= duration;
  const playing = visible && !hidden && !paused && !still && !finished;

  useEffect(() => {
    if (!playing) return;
    let frame: number;
    let previous = performance.now();
    function tick(now: number) {
      const delta = Math.max(0, Math.min(now - previous, 100));
      previous = now;
      setPosition(t => Math.min((t ?? 0) + delta, duration));
      frame = requestAnimationFrame(tick);
    }
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [playing, duration]);

  function togglePlayback() {
    if (finished || still) {
      setPosition(0);
      setPaused(false);
    } else {
      setPaused(!paused);
    }
  }

  return (
    <figure id={id} className="scroll-mt-32 pt-9 sm:pt-12" aria-labelledby={`${id}-title`}>
      {heading ?? <h3 id={`${id}-title`} className="display t-h3 mb-6">{copy.title}</h3>}
      {chapters && (
        <div className="mb-4 flex flex-wrap gap-2" role="group" aria-label={copy.title}>
          {chapters.map(({ label, start }, index) => {
            const active = time >= start && time < (chapters[index + 1]?.start ?? Infinity);
            return (
              <button key={label} type="button" aria-pressed={active}
                className={`pencil-button pencil-button--small cursor-pointer ${active ? "pencil-button--primary" : ""}`}
                onClick={() => {
                  setPosition(start);
                  setPaused(false);
                }}>
                {label}
              </button>
            );
          })}
        </div>
      )}
      <div className={screensClassName} ref={screens} data-instant={paused || (visible && !!reduceMotion)}>
        {children({ time, stage, elapsed: time - start,
          clickTime: press !== undefined && !reduceMotion ? time - press : null })}
      </div>
      <div className="mt-3 flex items-center gap-4">
        <button type="button" className="pencil-button pencil-button--small w-44 max-w-[55%] cursor-pointer"
          onClick={togglePlayback}>
          {finished || still ? controls.replay : paused ? controls.play : controls.pause}
        </button>
        <input className="h-8 min-w-0 flex-1 cursor-pointer accent-fg" type="range"
          min={0} max={duration} step={50} value={time} aria-label={controls.seek}
          aria-valuetext={copy.captions[stage]} onChange={event => {
            setPaused(true);
            setPosition(event.target.valueAsNumber);
          }} />
      </div>
      <figcaption className="mt-4 max-sm:min-h-[2lh]">
        <p role="status" className={comparison ? "max-sm:min-h-[2lh]" : undefined}>{copy.captions[stage]}</p>
        {copy.note && <p className="eyebrow mt-2">{copy.note}</p>}
        {comparison?.(time)}
      </figcaption>
    </figure>
  );
}
