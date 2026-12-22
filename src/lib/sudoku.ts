export const SIZE = 6;
export const PUZZLE: readonly number[] = [
  0,0,0,4,0,0,
  4,0,0,1,2,3,
  0,0,4,5,0,1,
  5,6,1,2,0,0,
  3,4,5,0,0,2,
  0,0,2,0,0,0,
];
export const SOLUTION: readonly number[] = [
  1,2,3,4,5,6,
  4,5,6,1,2,3,
  2,3,4,5,6,1,
  5,6,1,2,3,4,
  3,4,5,6,1,2,
  6,1,2,3,4,5,
];

export const initialBoard = (): number[] => [...PUZZLE];

export function setCell(board: readonly number[], index: number, value: number): number[] {
  if (!Number.isInteger(index) || index < 0 || index >= SIZE * SIZE ||
      PUZZLE[index] !== 0 || !Number.isInteger(value) || value < 0 || value > SIZE) {
    return [...board];
  }
  const next = [...board];
  next[index] = value;
  return next;
}

export function getConflicts(board: readonly number[]): Set<number> {
  const conflicts = new Set<number>();
  for (let a = 0; a < SIZE * SIZE; a++) {
    if (!board[a]) continue;
    const row = Math.floor(a / SIZE), col = a % SIZE;
    for (let b = a + 1; b < SIZE * SIZE; b++) {
      if (board[b] !== board[a]) continue;
      const r = Math.floor(b / SIZE), c = b % SIZE;
      if (r === row || c === col || (Math.floor(r / 2) === Math.floor(row / 2) && Math.floor(c / 3) === Math.floor(col / 3))) {
        conflicts.add(a); conflicts.add(b);
      }
    }
  }
  return conflicts;
}

export function isSolved(board: readonly number[]): boolean {
  return board.length === SIZE * SIZE &&
    board.every((v, i) => Number.isInteger(v) && v >= 1 && v <= SIZE && (!PUZZLE[i] || PUZZLE[i] === v)) &&
    getConflicts(board).size === 0;
}
