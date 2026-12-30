import type { peterSeats } from "@/lib/content";
import { move, progress } from "./dragMotion";

const pickUp = 1100;
const wrongDrop = 3200;
const retry = 5050;
const correctDrop = 7000;
const settle = 380;

export const timeline: [number, keyof typeof peterSeats.captions][] = [
  [0, "start"], [pickUp, "first"], [wrongDrop, "error"], [retry, "retry"],
  [correctDrop, "seated"], [8500, "seated"],
];

// p1-seats-1 in peter-the-game/src/data/route1.ts. Portrait coordinates are
// centres. In the game the bottom of a seated portrait meets the chair centre.
export const chairs = {
  aleksei: { x: 897, y: 326 },
  peter: { x: 562, y: 563 },
  zotov: { x: 1200, y: 559 },
  menshikov: { x: 884, y: 743 },
};
const home = { x: 94.5, y: 294 };
const wrong = { x: chairs.aleksei.x + 72, y: chairs.aleksei.y + 40 };
const right = { x: chairs.peter.x + 92, y: chairs.peter.y + 44 };
const seated = { x: chairs.peter.x + 72, y: chairs.peter.y + 8 };

export function seatsFrame(time: number) {
  const first = time >= pickUp && time < wrongDrop;
  const second = time >= retry && time < correctDrop;
  const portrait = time < pickUp ? home
    : first ? move(home, wrong, progress(time, pickUp + 200, 1550), 95)
    : time < retry ? move(wrong, home, progress(time, wrongDrop, 320), 40)
    : second ? move(home, right, progress(time, retry + 150, 1350), 65)
    : move(right, seated, progress(time, correctDrop, settle));

  const pointer = time < pickUp ? move({ x: 440, y: 450 }, home, progress(time, 200, 750))
    : first || second ? portrait
    : time < retry ? move(wrong, home, progress(time, wrongDrop + 650, 1050), 40)
    : move(right, { x: 800, y: 750 }, progress(time, correctDrop + 150, 750));

  return {
    portrait, pointer,
    cursor: first || second ? "grabbing" : pointer.x < 155 ? "grab" : "arrow",
    cursorOpacity: 1 - progress(time, correctDrop + 600, 350),
    selection: progress(time, pickUp, 220),
    wrongChair: progress(time, wrongDrop - 650, 220) - progress(time, wrongDrop, 220),
    rightChair: progress(time, correctDrop - 700, 220),
    error: progress(time, wrongDrop + 250, 220) - progress(time, wrongDrop + 1150, 160),
    success: progress(time, correctDrop, 220),
  } as const;
}
