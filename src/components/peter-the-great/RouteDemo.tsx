"use client";

import { memo } from "react";
import { demoControls, peterRoute as copy } from "@/lib/content";
import DemoPlayer from "../demos/DemoPlayer";
import { routeLine } from "./routeLine";
import { routeFrame, routes, timeline } from "./routeTimeline";

const assets = "/peter-the-great/map";
// Original RouteMap.module.css and --color-route-passed from the game.
const passed = "#902320";
const upcoming = "#ffc95b";

// Flag and label bounds on the original 1920 × 1080 board (route1.ts).
const landmarks = [
  [[775, 698, 81, 167], [800, 900, 240, 120]],
  [[981, 484, 79, 166], [957, 682, 264, 144]],
  [[1162, 285, 78, 163], [1157, 490, 225, 106]],
  [[1264, 169, 77, 161], [1267, 365, 243, 119]],
  [[1334, 18, 79, 163], [1341, 217, 222, 107]],
  [[1008, 20, 78, 163], [1008, 222, 227, 117]],
];

const Board = memo(function Board({ reached }: { reached: number }) {
  const { box, viewBox, dashes, dashLegs } = routeLine;
  return (
    <>
      <image href={`${assets}/bg.webp`} width="1920" height="1080" />
      <svg {...box} viewBox={viewBox} overflow="visible" stroke="black">
        {dashes.map((d, i) => (
          <path key={i} d={d} fill={dashLegs[i] < reached ? passed : upcoming} />
        ))}
      </svg>
      <image href={`${assets}/moscow.webp`} x="559" y="671" width="225" height="288" />
      <image href={`${assets}/archangelsk.webp`} x="1121" y="76" width="202" height="191" />
      {landmarks.map((layers, i) => {
        const { x, y } = routes[0].stops[i];
        return (
          <g key={i}>
            {layers.map(([left, top, width, height], j) => (
              <image key={j} href={`${assets}/${j ? "label" : "flag"}-${i + 1}.webp`}
                x={left} y={top} width={width} height={height} preserveAspectRatio="none" />
            ))}
            <image href={`${assets}/point${i <= reached ? "-done" : ""}.webp`}
              x={x - 48.5} y={y - 38} width="97" height="76" />
          </g>
        );
      }).reverse()}
    </>
  );
});

function Scene({ time }: { time: number }) {
  const { x, y, reached } = routeFrame(time);
  return (
    <svg className="block size-full" viewBox="0 0 1920 1080" preserveAspectRatio="xMidYMid slice"
      role="img" aria-label={copy.alt}>
      <g className="max-sm:-translate-x-[100px]">
        <Board reached={reached} />
        <g transform={`translate(${x} ${y}) scale(.8)`}>
          <image href={`${assets}/shadow.webp`} x="-56" y="-21" width="82" height="69" />
          <image href={`${assets}/peter.webp`} x="-52" y="-189" width="114" height="211" />
        </g>
      </g>
    </svg>
  );
}

const Outline = memo(function Outline({ route, reached }: { route: typeof routes[number]; reached: number }) {
  return (
    <g stroke="currentColor" strokeWidth="8">
      {route.legs.map(({ coordinates }, i) => (
        <polyline key={i} points={coordinates} fill="none" strokeWidth="24" strokeDasharray="36 16"
          strokeLinejoin="round" stroke={i < reached ? passed : upcoming} />
      ))}
      {route.stops.map(({ x, y }, i) => (
        <circle key={i} cx={x} cy={y} r="34" fill={i <= reached ? passed : upcoming} />
      ))}
    </g>
  );
});

function Comparison({ time }: { time: number }) {
  return (
    <ol className="mt-4 grid grid-cols-3 gap-x-3 gap-y-4 md:grid-cols-6">
      {routes.map((route, i) => {
        const { x, y, reached } = routeFrame(time, route);
        return (
          <li key={i} className="eyebrow text-center">
            <svg className="mb-2 h-20 w-full md:h-24" viewBox={route.viewBox} aria-hidden="true">
              <Outline route={route} reached={reached} />
              <circle transform={`translate(${x} ${y})`} r="48" fill="currentColor" stroke="white" strokeWidth="12" />
            </svg>
            {copy.routes[i]}
          </li>
        );
      })}
    </ol>
  );
}

export default function RouteDemo() {
  return (
    <DemoPlayer id="route-map" copy={copy} controls={demoControls} timeline={timeline} stillAt={4250} visibleAmount={0.3}
      screensClassName="case-paper relative aspect-square sm:aspect-[4/3] lg:aspect-video"
      comparison={time => <Comparison time={time} />}>
      {({ time }) => <Scene time={time} />}
    </DemoPlayer>
  );
}
