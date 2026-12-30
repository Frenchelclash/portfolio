"use client";

import { memo } from "react";
import { demoControls, peterSeats as copy } from "@/lib/content";
import DemoPlayer from "../demos/DemoPlayer";
import styles from "./Game.module.css";
import DragCursor from "./DragCursor";
import { chairs, seatsFrame, timeline } from "./seatsTimeline";

const assets = "/peter-the-great/seats";

// Match SeatsStage's 1920 × 1080 layout and its layer order around the table.
function Chair({ guest, active = 0 }: { guest: keyof typeof chairs; active?: number }) {
  const { x, y } = chairs[guest];
  return (
    <g transform={`translate(${x} ${y})`}>
      <image href={`${assets}/chair-inactive.webp`} y="54" width="144" height="147" />
      <image href={`${assets}/chair-active.webp`} x="-13" y="41" width="170" height="173" opacity={active} />
      {guest === "peter"
        ? <image href={`${assets}/peter-chair.webp`} x="-13" y="-36.41" width="149" height="226" />
        : <image href={`${assets}/chair.webp`} x="13" width="118" height="191" />}
    </g>
  );
}

const Room = memo(function Room({ wrong, right }: { wrong: number; right: number }) {
  return (
    <>
      <image href={`${assets}/bg-1.webp`} width="1920" height="1080" />
      <image href="/peter-the-great/pause.webp" x="1784" y="50" width="86" height="86" />
      <g transform="translate(741 126) rotate(-90)">
        <image href={`${assets}/progress-bar.webp`} y="77" width="126" height="281" preserveAspectRatio="none" />
        <image href={`${assets}/progress-top.webp`} width="126" height="81" />
        <image href={`${assets}/progress-bottom.webp`} y="354" width="126" height="84" />
        <image href={`${assets}/arrow.webp`} x="-5" y="118" width="47" height="27" />
      </g>
      <image href={`${assets}/lvl-active.webp`} x="856.6" y="44" width="31" height="31" />
      {[921, 979, 1038].map(x => (
        <image key={x} href={`${assets}/lvl-upcoming.webp`} x={x} y="50" width="20" height="20" />
      ))}
      <image href={`${assets}/tray.webp`} x="15" y="195" width="309" height="765" />
      <image href={`${assets}/portrait-aleksei.webp`} x="171.5" y="201.5" width="146" height="185" />
      <image href={`${assets}/portrait-zotov.webp`} x="21.5" y="390.5" width="146" height="185" />
      <image href={`${assets}/portrait-menshikov.webp`} x="171.5" y="390.5" width="146" height="185" />
      <Chair guest="aleksei" active={wrong} />
      <Chair guest="peter" active={right} />
      <Chair guest="zotov" />
      <image href={`${assets}/table-1.webp`} x="715" y="475" width="479" height="341" />
      <Chair guest="menshikov" />
    </>
  );
});

const Hint = memo(function Hint() {
  return (
    <g className="hidden lg:block" transform="translate(1347 790.2)">
      <image href={`${assets}/hint-card-bg.webp`} width="549" height="264.8" preserveAspectRatio="none" />
      <image href={`${assets}/hint-card-container.webp`} x="30" y="14" width="490" height="156" preserveAspectRatio="none" />
      <image href={`${assets}/hint-card-name.webp`} x="55" y="40" width="440" height="48" preserveAspectRatio="none" />
      <image href={`${assets}/hint-card-role.webp`} x="55" y="92" width="440" height="48" preserveAspectRatio="none" />
      <text x="78" y="71">{copy.name}</text>
      <text x="78" y="123">{copy.role}</text>
      <foreignObject x="36" y="182" width="477" height="60">
        <p className="text-[20px]">{copy.hint}</p>
      </foreignObject>
    </g>
  );
});

function Scene({ time }: { time: number }) {
  const frame = seatsFrame(time);
  const { portrait, pointer } = frame;
  return (
    <svg className={styles.scene} viewBox="0 0 1920 1080" preserveAspectRatio="xMinYMid slice"
      role="img" aria-label={copy.alt}>
      <Room wrong={frame.wrongChair} right={frame.rightChair} />
      <g opacity={frame.selection}><Hint /></g>
      <g transform={`translate(${portrait.x} ${portrait.y})`}>
        <image href={`${assets}/selected-portrait.webp`} x="-75.5" y="-94.5" width="151" height="189" opacity={frame.selection} />
        <image href={`${assets}/portrait-peter.webp`} x="-73" y="-92.5" width="146" height="185" />
        <image href={`${assets}/portrait-error.webp`} x="36" y="-96.5" width="68" height="77" opacity={frame.error} />
        <image href={`${assets}/selected-portrait-success.webp`} x="36" y="-96.5" width="68" height="77" opacity={frame.success} />
      </g>
      <DragCursor pointer={pointer} cursor={frame.cursor} opacity={frame.cursorOpacity} />
    </svg>
  );
}

export default function SeatsDemo() {
  return (
    <DemoPlayer id="seats" copy={copy} controls={demoControls} timeline={timeline} stillAt={8100}
      screensClassName="case-paper relative aspect-[4/3] lg:aspect-video">
      {({ time }) => <Scene time={time} />}
    </DemoPlayer>
  );
}
