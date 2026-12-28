"use client";

import { useEffect, useId, useRef, useState, type MouseEvent, type PointerEvent, type ReactNode } from "react";
import { motion, useInView, useReducedMotion, useScroll, useTransform } from "motion/react";
import { setkaAnimations as copy, setkaFestival as festival } from "@/lib/content";
import { blue, green, ink, pink, red, yellow } from "./Shared";
import { bigButtonPath, pixelWave, smallButtonPath } from "./pixelWave";
import { squares, stagger } from "./resultsSquares";
import styles from "./AnimationGallery.module.css";

// Mouse hover holds the end pose. Taps and keyboard activation play both halves.
function usePreview() {
  const [pose, setPose] = useState({ active: false, x: .5, y: .5 });
  const timer = useRef<number | undefined>(undefined);
  useEffect(() => () => window.clearTimeout(timer.current), []);

  function show(event: MouseEvent<HTMLButtonElement>, active: boolean) {
    window.clearTimeout(timer.current);
    const rect = event.currentTarget.getBoundingClientRect();
    const keyboard = event.type === "click" && event.detail === 0;
    const x = keyboard ? .5 : (event.clientX - rect.left) / rect.width;
    const y = keyboard ? .5 : (event.clientY - rect.top) / rect.height;
    setPose({ active, x, y });
  }

  return {
    pose,
    handlers: {
      onPointerEnter(event: PointerEvent<HTMLButtonElement>) {
        if (event.pointerType === "mouse" && window.matchMedia("(any-hover: hover)").matches) show(event, true);
      },
      onPointerLeave(event: PointerEvent<HTMLButtonElement>) {
        if (event.pointerType === "mouse") show(event, false);
      },
      onClick(event: MouseEvent<HTMLButtonElement>) {
        if (event.detail && pose.active && window.matchMedia("(hover: hover)").matches) return;
        show(event, true);
        timer.current = window.setTimeout(() => setPose(p => ({ ...p, active: false })), 850);
      },
    },
  };
}

const chips = [
  [-65, 12, 7, 0, pink], [-42, -14, 5, 20, red], [-18, 19, 6, 10, green],
  [8, -16, 5, 35, blue], [32, 15, 7, 15, yellow], [62, -11, 5, 30, pink],
  [78, 8, 6, 5, red], [-80, -8, 5, 25, blue], [20, -17, 5, 40, green],
  [-28, -15, 6, 45, yellow],
] as const;

function Logo() {
  const { pose, handlers } = usePreview();
  return (
    <button type="button" className={styles.logo} aria-label={copy.logo} {...handlers}>
      <svg viewBox="-90 -30 180 60" aria-hidden="true">
        {chips.map(([x, y, size, delay, color]) => (
          <rect key={x} x={-size / 2} y={-size / 2} width={size} height={size} fill={color}
            style={{
              opacity: pose.active ? 1 : 0,
              transform: pose.active ? `translate(${x}px, ${y}px)` : "scale(.4)",
              transitionDelay: `${delay}ms`,
            }} />
        ))}
        <image href="/setka/first/logo.svg" x="-69" y="-17" width="138" height="34" />
      </svg>
    </button>
  );
}

function PixelButton({ large = false }: { large?: boolean }) {
  const { pose, handlers } = usePreview();
  const id = useId();
  const [width, height] = large ? [324, 66] : [228, 40];
  const hoverLabel = large ? "white" : green;
  const tiles = pixelWave(width, height, pose.x, pose.y);
  return (
    <button type="button" className={styles.pixelButton} style={{ maxWidth: width }}
      aria-label={festival.action} {...handlers}>
      <svg viewBox={`0 0 ${width} ${height}`} aria-hidden="true">
        <defs>
          <mask id={id} fill="white">
            {tiles.map(({ path, delay }) => (
              <path key={path} d={path} opacity={pose.active ? 1 : 0}
                style={{ transitionDelay: `${Math.round(delay)}ms` }} />
            ))}
          </mask>
          <g id={`${id}-face`}>
            <path d={large ? bigButtonPath : smallButtonPath} fill="currentColor" stroke="none" />
            <text x={large ? 151 : 104} y={large ? 39 : 24} textAnchor="middle"
              fontSize={large ? 16 : 12} stroke="none">{festival.action}</text>
            <path d={large ? "M257 40l14-14m-11 0h11v11" : "M180 24l8-8m-5 0h5v5"}
              fill="none" stroke="inherit" strokeWidth={large ? 2 : 1.2} />
          </g>
        </defs>
        <use href={`#${id}-face`} color={large ? blue : green} fill={ink} stroke={ink} />
        <use href={`#${id}-face`} mask={`url(#${id})`} color={ink} fill={hoverLabel} stroke={hoverLabel} />
      </svg>
    </button>
  );
}

function ScrollStar() {
  const { scrollY } = useScroll();
  const rotate = useTransform(scrollY, value => value * .15);
  const reduce = useReducedMotion();
  return <motion.div aria-hidden="true" className={styles.star} style={{ rotate: reduce ? 0 : rotate }} />;
}

function Question() {
  const [open, setOpen] = useState(false);
  const id = useId();
  return (
    <div className={styles.question}>
      <button type="button" aria-controls={id} aria-expanded={open} onClick={() => setOpen(!open)}>
        {festival.questions[0]}
        <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor" color={blue} aria-hidden="true">
          <path d="M4 10h6V4h4v6h6v4h-6v6h-4v-6H4z" />
        </svg>
      </button>
      <div id={id} className={styles.panel} aria-hidden={!open}>
        <div><p>{festival.answers[0].join(" ")}</p></div>
      </div>
    </div>
  );
}

function ResultSquare({ index }: { index: number }) {
  const { pose, handlers } = usePreview();
  const { x, y, w, h, color } = squares[index];
  // Keep the replay's coordinates relative to the 781px wide placeholder.
  return (
    <button type="button" className={styles.square} data-active={pose.active}
      aria-label={`${copy.square} ${index + 1}`} {...handlers}
      style={{
        left: `${100 * (x - 611) / 781}%`,
        width: `${100 * w / 781}%`,
        aspectRatio: `${w} / ${h}`,
        top: y < 310 ? 0 : undefined,
        marginTop: y < 310 ? `${100 * (y - 115) / 781}%` : undefined,
        bottom: y >= 310 ? 0 : undefined,
        animationDelay: `${610 + stagger[index] * 55}ms`,
      }}>
      <span style={{ background: color }} />
    </button>
  );
}

function ResultsHero() {
  const scene = useRef<HTMLDivElement>(null);
  const visible = useInView(scene, { amount: .15 });
  return (
    <div ref={scene} className={styles.results} data-visible={visible}>
      {squares.map((_, i) => <ResultSquare key={i} index={i} />)}
    </div>
  );
}

function Sample({ title, hint, children }: { title: string; hint?: ReactNode; children: ReactNode }) {
  return (
    <figure>
      <div className={styles.stage}>{children}</div>
      <figcaption className="eyebrow">
        <span className="text-fg">{title}</span>
        {hint}
      </figcaption>
    </figure>
  );
}

export default function AnimationGallery() {
  const hover = <><span className={styles.hover}>{copy.hover}</span><span className={styles.tap}>{copy.tap}</span></>;
  return (
    <div className={styles.gallery}>
      <Sample title={copy.logo} hint={hover}><Logo /></Sample>
      <Sample title={copy.buttons} hint={hover}>
        <PixelButton large />
        <PixelButton />
      </Sample>
      <Sample title={copy.star} hint={copy.scroll}><ScrollStar /></Sample>
      <Sample title={copy.question} hint={copy.toggle}><Question /></Sample>
      <Sample title={copy.squares} hint={hover}><ResultsHero /></Sample>
    </div>
  );
}
