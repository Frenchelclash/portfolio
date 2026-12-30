import type { peterDiary } from "@/lib/content";
import { move, progress } from "./dragMotion";

const pickUp = 1150;
const wrongDrop = 3200;
// Diary/useDiary.ts keeps the wrong word in the gap for 500 ms.
const clear = wrongDrop + 500;
const retry = 5200;
const correctDrop = 7250;

export const timeline: [number, keyof typeof peterDiary.captions][] = [
  [0, "start"], [pickUp, "first"], [wrongDrop, "error"], [retry, "retry"],
  [correctDrop, "placed"], [9200, "placed"],
];

type Point = { x: number; y: number };

export type DiaryLayout = { home: Point; wrong: Point; right: Point };

export function diaryFrame(time: number, { home, wrong, right }: DiaryLayout) {
  const first = time >= pickUp && time < wrongDrop;
  const second = time >= retry && time < correctDrop;
  const pointer = time < pickUp
    ? move({ x: home.x + 170, y: home.y + 140 }, home, progress(time, 200, 750))
    : first ? move(home, wrong, progress(time, pickUp + 180, 1550), 65)
    : time < retry ? move(wrong, home, progress(time, clear + 100, 1150), 50)
    : second ? move(home, right, progress(time, retry + 180, 1550), 80)
    : move(right, { x: right.x + 110, y: right.y + 120 }, progress(time, correctDrop + 100, 700));

  return {
    pointer,
    dragging: first || second,
    cursor: first || second ? "grabbing"
      : Math.abs(pointer.x - home.x) < 60 && Math.abs(pointer.y - home.y) < 30 ? "grab" : "arrow",
    opacity: 1 - progress(time, correctDrop + 500, 350),
    wrongHover: progress(time, wrongDrop - 520, 160) - progress(time, wrongDrop, 150),
    rightHover: progress(time, correctDrop - 520, 160) - progress(time, correctDrop, 150),
    error: time >= wrongDrop && time < clear,
    placed: time >= correctDrop,
  } as const;
}
