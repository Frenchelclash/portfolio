import { peterCertificate as copy } from "@/lib/content";
import { move, progress } from "./dragMotion";

const typing = 1700;
const paste = 4300;
const download = 7000;
const locked = 8600;

export const timeline: [number, keyof typeof copy.captions][] = [
  [0, "start"], [typing, "typing"], [paste, "filter"], [download, "download"],
  [locked, "locked"], [11000, "locked"],
];

// The two formatting steps from peter-the-game/src/lib/certificatePdf.ts
// illustrated by this fixed sample. No personal data or files are generated.
const first = copy.firstName.replace(/(^|-)\p{L}/gu, part => part.toUpperCase());
const last = copy.lastName.replace(/\d/g, "");

export function certificateFrame(time: number) {
  const letters = Math.floor((time - typing) / 170) + 1;
  const name = time < typing ? "" : time < paste ? first.slice(0, letters) : `${first} ${last}`;
  const pointer = move({ x: 1200, y: 560 }, { x: 730, y: 1010 }, progress(time, download - 1050, 900), 60);
  return {
    name,
    busy: time >= download && time < locked,
    locked: time >= locked,
    reveal: progress(time, 250, 600),
    pointer,
    cursorOpacity: progress(time, download - 1100, 200) - progress(time, download + 100, 250),
  };
}
