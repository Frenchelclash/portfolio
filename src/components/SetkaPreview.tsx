"use client";

import { useEffect, useRef, useState } from "react";
import { useInView } from "motion/react";
import { setkaPreview as copy, setkaFestival, setkaResults } from "@/lib/content";
import Scene from "./setka/Scene";
import FestivalScene from "./setka/FestivalScene";
import ResultsScene from "./setka/ResultsScene";
import { Timeline } from "./setka/Track";
import styles from "./SetkaPreview.module.css";

function clock(ms: number) {
  return `0:${String(Math.floor(ms / 1000)).padStart(2, "0")}`;
}

const editions = [
  // In the first recording, the homepage starts on frame 74.
  { content: copy, component: Scene, start: 74 / 60, duration: Math.round((43.95 - 74 / 60) * 1000) },
  { content: setkaFestival, component: FestivalScene, start: 0, duration: 36000 },
  { content: setkaResults, component: ResultsScene, start: 0, duration: 39000, still: 1800 },
];

export default function SetkaPreview() {
  const [selected, setSelected] = useState(0);
  return (
    <div className="mt-10">
      <div className="mb-4 flex flex-wrap gap-2" role="group" aria-label={copy.versions}>
        {editions.map(({ content }, index) => (
          <button key={content.tab} type="button" aria-pressed={index === selected}
            className={`pencil-button cursor-pointer max-[380px]:px-2! ${index === selected ? "pencil-button--primary" : ""}`}
            onClick={() => setSelected(index)}>
            {content.tab}
          </button>
        ))}
      </div>
      <Player key={selected} edition={editions[selected]} />
    </div>
  );
}

function Player({ edition }: { edition: typeof editions[number] }) {
  const { component: AnimationScene, content, duration, still = 1100 } = edition;
  const frame = useRef<HTMLDivElement>(null);
  const slider = useRef<HTMLInputElement>(null);
  const timestamp = useRef<HTMLSpanElement>(null);
  const visible = useInView(frame, { amount: 0.6 });
  const [paused, setPaused] = useState(false);
  const [finished, setFinished] = useState(false);
  const playing = visible && !paused && !finished;
  const tracks = useRef<Animation[]>([]);

  function displayTime(time: number) {
    if (slider.current) {
      slider.current.value = String(time);
      slider.current.setAttribute("aria-valuetext", clock(time));
    }
    if (timestamp.current) timestamp.current.textContent = clock(time);
  }

  function seek(time: number) {
    tracks.current.forEach(track => { track.currentTime = time; });
    displayTime(time);
    setFinished(time >= duration);
  }

  useEffect(() => {
    const animations = frame.current!.getAnimations({ subtree: true });
    tracks.current = animations;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
    let timer: number;

    function update() {
      window.clearInterval(timer);
      if (!playing || reduce.matches) {
        animations.forEach(track => track.pause());
        // A complete first screen is also the static preview for reduced motion.
        if (reduce.matches) {
          animations.forEach(track => { track.currentTime = still; });
          displayTime(still);
        }
        return;
      }
      animations.forEach(track => track.play());
      timer = window.setInterval(() => {
        const time = Number(animations[0]?.currentTime ?? 0);
        displayTime(time);
        if (time >= duration) setFinished(true);
      }, 100);
    }

    update();
    reduce.addEventListener("change", update);
    return () => {
      window.clearInterval(timer);
      reduce.removeEventListener("change", update);
    };
  }, [playing, duration, still]);

  return (
    <figure>
      <div ref={frame} className="case-paper relative aspect-video overflow-hidden select-none" data-playing={playing}>
        <Timeline.Provider value={edition}>
          <AnimationScene />
        </Timeline.Provider>
      </div>
      <figcaption className="mt-2 grid grid-cols-[1fr_auto] items-center gap-x-4 gap-y-2">
        <div className="col-span-2 flex items-center gap-3 motion-reduce:hidden">
          <input type="range" ref={slider} aria-label={copy.seek} min={0} max={duration} step={1} defaultValue={0}
            className={styles.seek} onChange={event => seek(event.target.valueAsNumber)} />
          <span className="eyebrow tabular-nums" aria-hidden="true">
            <span ref={timestamp}>{clock(0)}</span> / {clock(duration)}
          </span>
        </div>
        <p className="display t-h3">{content.title}</p>
        <div className="flex gap-2 motion-reduce:hidden">
          <button type="button" className={`pencil-button p-3! cursor-pointer ${finished ? "invisible" : ""}`}
            disabled={finished}
            aria-label={paused ? copy.play : copy.pause} onClick={() => setPaused(!paused)}>
            <svg width="18" height="18" viewBox="0 0 18 18" fill="currentColor" aria-hidden="true">
              <path d={paused ? "M4 2v14l12-7z" : "M4 3h3v12H4zM11 3h3v12h-3z"} />
            </svg>
          </button>
          <button type="button" className="pencil-button p-3! cursor-pointer" aria-label={copy.replay}
            onClick={() => { seek(0); setPaused(false); }}>
            <svg width="18" height="18" viewBox="0 0 18 18" fill="none" stroke="currentColor" strokeWidth="1.7" aria-hidden="true">
              <path d="M2 2v5h5M2 7a7 7 0 1 1 .4 5" />
            </svg>
          </button>
        </div>
        <p className="col-span-2 max-w-xl text-fg-dim">{content.description}</p>
      </figcaption>
    </figure>
  );
}
