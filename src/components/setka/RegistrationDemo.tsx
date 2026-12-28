"use client";

import { setkaRegistration as copy } from "@/lib/content";
import DemoPlayer from "./DemoPlayer";
import { Applications, RegistrationForm } from "./RegistrationScreens";

// Both screens follow the same clock. Seeking past the first confirmation
// changes the form, but the guest stays registered for the second attempt.
const registeredAt = 19150;
const duration = 27700;
const timeline: [number, keyof typeof copy.captions][] = [
  [0, "filling"], [5100, "submit"], [6600, "invalid"],
  [8550, "birthDate"], [10900, "phone"], [12750, "email"],
  [14950, "consent"], [17050, "ready"], [18250, "sending"],
  [registeredAt, "success"], [23200, "repeat"], [26800, "sending"],
  [duration, "duplicate"],
];
const clicks = timeline.filter(([, stage]) => stage === "invalid" || stage === "sending").map(([at]) => at);

export default function RegistrationDemo() {
  return (
    <DemoPlayer id="registration" copy={copy} timeline={timeline} clicks={clicks} stillAt={registeredAt}>
      {({ time, stage, elapsed, clickTime }) => (
        <>
          <RegistrationForm stage={stage} elapsed={elapsed} clickTime={clickTime} />
          <Applications registered={time >= registeredAt} />
        </>
      )}
    </DemoPlayer>
  );
}
