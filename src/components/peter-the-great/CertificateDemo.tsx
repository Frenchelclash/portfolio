"use client";

import { demoControls, peterCertificate as copy } from "@/lib/content";
import DemoPlayer from "../demos/DemoPlayer";
import { certificateFrame, timeline } from "./certificateTimeline";
import styles from "./Game.module.css";

// peter-the-game/src/screens/Certificate and src/data/certificate.ts.
// The field sits between the paper's rules, scaled to the game's 1188px sheet.
function Scene({ time }: { time: number }) {
  const { name, busy, locked, reveal, pointer, cursorOpacity } = certificateFrame(time);
  return (
    <svg className={styles.scene} viewBox="0 0 1920 1080" preserveAspectRatio="xMidYMid slice"
      role="img" aria-label={copy.alt} textAnchor="middle">
      <image href="/peter-the-great/certificate/backdrop.webp" width="1920" height="1080" />
      <g opacity={reveal}>
        <rect width="1920" height="1080" fill="black" opacity=".68" />
        <image href="/peter-the-great/certificate/paper.webp" x="366" y="36" width="1188" height="840" />
        {!locked && <rect x="489" y="348" width="926" height="98" rx="8" fill="white" opacity=".14" />}
        <text x="952" y="417" fontSize="64" opacity={name ? 1 : 0.5}>{name || copy.placeholder}</text>
        {!locked && (
          <g>
            <rect x="405" y="892" width="1110" height="78" rx="22" fill="#4a2a14" opacity=".85" />
            <text x="960" y="946" fontSize="46" fill="white">{copy.hint}</text>
          </g>
        )}
        <g fontSize="48" fill="#f8c085">
          <text x="735" y="1030" opacity={name && !busy ? 1 : 0.4}>{busy ? copy.busy : copy.download}</text>
          <text x="1160" y="1030">{copy.menu}</text>
        </g>
        <image href="/peter-the-great/seats/arrow@2x.png" width="72" height="72"
          transform={`translate(${pointer.x} ${pointer.y})`} opacity={cursorOpacity} />
      </g>
    </svg>
  );
}

export default function CertificateDemo() {
  return (
    <DemoPlayer id="certificate" copy={copy} controls={demoControls} timeline={timeline} stillAt={9000}
      screensClassName="case-paper relative aspect-[6/5] md:aspect-video">
      {({ time }) => <Scene time={time} />}
    </DemoPlayer>
  );
}
