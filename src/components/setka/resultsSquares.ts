import { blue, green, pink, red, yellow } from "./Shared";

// Keep the stagger in a fixed order so the same frame is shown when seeking.
export const squares = [
  { x: 1352, y: 188, w: 40, h: 42, color: green },
  { x: 1270, y: 269, w: 42, h: 42, color: blue },
  { x: 1230, y: 229, w: 41, h: 41, color: blue },
  { x: 935, y: 269, w: 41, h: 42, color: blue },
  { x: 975, y: 148, w: 41, h: 41, color: yellow },
  { x: 1311, y: 229, w: 81, h: 82, color: red, hover: [3.55, 4.05] },
  { x: 975, y: 229, w: 81, h: 82, color: pink, hover: [2.16, 2.78] },
  { x: 1109, y: 269, w: 81, h: 42, color: green, hover: [2.82, 3.42] },
  { x: 611, y: 673, w: 130, h: 130, color: blue },
  { x: 611, y: 736, w: 67, h: 67, color: "white" },
  { x: 1325, y: 736, w: 67, h: 67, color: pink },
];

export const stagger = [4, 7, 0, 9, 3, 6, 1, 10, 5, 8, 2];
