"use client";

import { Fragment, memo, useEffect, useRef, useState } from "react";
import { demoControls, peterDiary as copy } from "@/lib/content";
import DemoPlayer from "../demos/DemoPlayer";
import DragCursor from "./DragCursor";
import { diaryFrame, timeline, type DiaryLayout } from "./diaryTimeline";
import game from "./Game.module.css";
import styles from "./Diary.module.css";

const assets = "/peter-the-great/diary";

// Keep the first bookmark in front of the top sheet, as in Diary.module.css.
const Book = memo(function Book() {
  const tabs = copy.bookmarks.map((label, index) => (
    <g key={label} transform={`translate(59 ${126 + 138 * index})`}>
      <image href={`${assets}/page-${index + 1}.webp`} width="232" height="128" />
      <text x="116" y="79" fontSize="48" textAnchor="middle" fill="#f8c085">{label}</text>
    </g>
  ));
  return (
    <>
      <image href={`${assets}/diary-bg.webp`} width="1920" height="1080" />
      <g className="hidden md:block">
        <image href={`${assets}/diary-bottom.webp`} x="197" y="46" width="1526" height="988" />
        {tabs.slice(1)}
        <image href={`${assets}/diary-top.webp`} x="197" y="46" width="1499" height="954" />
        {tabs[0]}
        <image href="/peter-the-great/pause.webp" x="1784" y="50" width="86" height="86" />
        <image href={`${assets}/backBtn.webp`} transform="translate(1880 920) scale(-1 1)" width="118" height="60" />
      </g>
      <g className="md:hidden">
        <image href={`${assets}/diary-bottom.webp`} x="242.5" y="74.5" width="1435" height="931" />
        <image href={`${assets}/diary-top.webp`} x="261.5" y="74.5" width="1399" height="889" />
      </g>
      <defs>
        <filter id="diary-stamp-edge">
          <feTurbulence type="fractalNoise" baseFrequency="0.125" numOctaves="3" seed="2219" result="grain" />
          <feDisplacementMap in="SourceGraphic" in2="grain" scale="4" xChannelSelector="R" yChannelSelector="G" />
        </filter>
      </defs>
      <g className={styles.stamp}>
        <text x="-328" y="145" fill="#6c6c6c" fontSize="32">{copy.stamp}</text>
        <rect x="3" y="3" width="255" height="255" stroke="#7e5831" strokeWidth="2" fill="none" filter="url(#diary-stamp-edge)" />
        <image href={`${assets}/stamp.webp`} x="25" y="25" width="212" height="212" transform="rotate(15 131 131)" />
      </g>
    </>
  );
});

type Frame = ReturnType<typeof diaryFrame>;

const Pages = memo(function Pages({ dragging, error, placed, wrongHover, rightHover }:
  Pick<Frame, "dragging" | "error" | "placed" | "wrongHover" | "rightHover">) {
  return (
    <div className={styles.pages}>
      <div className={styles.left}>
        <div className={styles.heading}>{copy.prompt}</div>
        <p className={styles.entry}>
          {copy.entry.map((text, index) => {
            // g2 is the departure city. g4 and g5 are stops along the way.
            const state = index === 2 && placed ? "correct" : index === 4 && error ? "error" : undefined;
            const hover = index === 2 ? rightHover : index === 4 ? wrongHover : 0;
            return (
              <Fragment key={index}>
                {index > 0 && (
                  <span className={styles.gap} data-gap={index} data-state={state}
                    style={hover ? { transform: `scale(${1 + hover * 0.05})` } : undefined}>
                    {state ? copy.word : " "}
                  </span>
                )}
                {text}
              </Fragment>
            );
          })}
        </p>
      </div>
      <div className={styles.bank}>
        <div className={styles.heading}>{copy.bank}</div>
        <div className={styles.words}>
          {copy.words.map(word => {
            const selected = word === copy.word;
            return (
              <span className={styles.chip} key={word} data-selected={selected || undefined}
                hidden={selected && placed} style={{ opacity: selected && dragging ? 0.5 : 1 }}>
                {word}
              </span>
            );
          })}
        </div>
      </div>
    </div>
  );
});

function Scene({ time }: { time: number }) {
  const sheet = useRef<SVGForeignObjectElement>(null);
  const [layout, setLayout] = useState<DiaryLayout>({
    home: { x: 1212, y: 399 }, wrong: { x: 824, y: 270 }, right: { x: 857, y: 204 },
  });

  // Read the typeset positions only on font load or layout changes, never on a tick.
  useEffect(() => {
    const root = sheet.current!;
    const word = root.querySelector<HTMLElement>("[data-selected]")!;
    const measure = () => {
      const bounds = root.getBoundingClientRect();
      if (word.hidden || !bounds.width) return;
      const center = (el: Element) => {
        const rect = el.getBoundingClientRect();
        return {
          x: (rect.left + rect.width / 2 - bounds.left) * 1920 / bounds.width,
          y: (rect.top + rect.height / 2 - bounds.top) * 1080 / bounds.height,
        };
      };
      setLayout({
        home: center(word),
        wrong: center(root.querySelector('[data-gap="4"]')!),
        right: center(root.querySelector('[data-gap="2"]')!),
      });
    };
    const observer = new ResizeObserver(measure);
    observer.observe(word);
    observer.observe(root.firstElementChild!);
    document.fonts.addEventListener("loadingdone", measure);
    return () => {
      observer.disconnect();
      document.fonts.removeEventListener("loadingdone", measure);
    };
  }, []);

  const frame = diaryFrame(time, layout);
  return (
    <svg className={game.scene} viewBox="0 0 1920 1080" preserveAspectRatio="xMidYMid slice"
      role="img" aria-label={copy.alt}>
      <Book />
      <foreignObject ref={sheet} width="1920" height="1080">
        <Pages dragging={frame.dragging} error={frame.error} placed={frame.placed}
          wrongHover={frame.wrongHover} rightHover={frame.rightHover} />
      </foreignObject>
      {frame.dragging && (
        <foreignObject x={frame.pointer.x - 150} y={frame.pointer.y - 50} width="300" height="100">
          <div className="flex h-full items-center justify-center">
            <span className={styles.chip}>{copy.word}</span>
          </div>
        </foreignObject>
      )}
      <DragCursor pointer={frame.pointer} cursor={frame.cursor} opacity={frame.opacity} />
    </svg>
  );
}

export default function DiaryDemo() {
  return (
    <DemoPlayer id="diary" copy={copy} controls={demoControls} timeline={timeline} stillAt={8500}
      screensClassName="case-paper relative aspect-[4/3] md:aspect-video">
      {({ time }) => <Scene time={time} />}
    </DemoPlayer>
  );
}
