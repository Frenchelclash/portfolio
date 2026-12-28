import { pixelWave } from "./pixelWave";
import { memo, useId, useLayoutEffect, useMemo, useRef, useState } from "react";
import { cubicBezier } from "motion/react";
import { setkaFestival, setkaRegistration as copy } from "@/lib/content";
import styles from "./RegistrationDemo.module.css";

const ease = cubicBezier(.22, 1, .36, 1);
const glide = cubicBezier(.42, 0, .58, 1);
const progress = (t: number) => ease(Math.max(0, Math.min(1, t)));
const origin = .74;

export default memo(function RegistrationButton({ clickTime, sending = false, action = setkaFestival.action }: {
  clickTime: number | null;
  sending?: boolean;
  action?: string;
}) {
  const button = useRef<HTMLDivElement>(null);
  const mask = useId();
  const [width, setWidth] = useState(500);
  useLayoutEffect(() => {
    const observer = new ResizeObserver(([{ contentRect }]) => {
      setWidth(Math.max(96, Math.round(contentRect.width * 40 / contentRect.height)));
    });
    observer.observe(button.current!);
    return () => observer.disconnect();
  }, []);
  const pixels = useMemo(() => pixelWave(width, 40, origin, 1), [width]);

  // All offsets are relative to the click. Enter through the lower edge,
  // press, then leave through the same edge as the button springs back.
  const t = clickTime ?? -1000;
  const press = progress((t + 140) / 140) - progress(t / 330);
  const hover = glide(Math.min(1, Math.max(0, (t + 930) / 510)))
    - glide(Math.min(1, Math.max(0, (t - 35) / 470)));
  const label = sending ? copy.sending : action;
  const fill = pixels.filter(({ delay }) => t >= delay - 620 && t < delay + 220)
    .map(pixel => pixel.path).join("");

  return (
    <div className={styles.buttonWrap} ref={button}>
      <div className={styles.submit} style={{ transform: `translateY(${press * 2}px) scale(${1 - press * .025})` }}>
        <svg width="0" height="0" aria-hidden="true">
          <clipPath id={mask} clipPathUnits="objectBoundingBox">
            <path d={fill} transform={`scale(${1 / width} .025)`} />
          </clipPath>
        </svg>
        {label}
        {fill && <span aria-hidden="true" style={{ clipPath: `url(#${mask})` }}>{label}</span>}
      </div>
      {clickTime !== null && (
        <svg className={styles.cursor} viewBox="-2 -2 38 48" aria-hidden="true" style={{
          left: `${origin * 100}%`, opacity: hover,
          transform: `translate(${(1 - hover) * 34}px, ${(1 - hover) * 64}px) scale(${1 - press * .2})`,
        }}>
          <path d="M0 0L2 36L11 27L19 43L27 39L19 23L33 22Z" fill="#141414" stroke="white" strokeWidth="3" strokeLinejoin="round" />
        </svg>
      )}
    </div>
  );
});
