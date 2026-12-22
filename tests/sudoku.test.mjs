import test from 'node:test';
import assert from 'node:assert/strict';
import { PUZZLE, SOLUTION, initialBoard, setCell, getConflicts, isSolved } from '../src/lib/sudoku.ts';

test('initial puzzle has 36 cells and one solution', () => {
  assert.equal(PUZZLE.length, 36);
  assert.ok(PUZZLE.some(v => v === 0) && PUZZLE.some(v => v !== 0));
  assert.deepEqual(initialBoard(), PUZZLE);
  assert.notEqual(initialBoard(), PUZZLE);
  function count(board) {
    const i = board.indexOf(0);
    if (i === -1) return 1;
    let total = 0;
    for (let n = 1; n <= 6; n++) {
      const r = Math.floor(i / 6), c = i % 6;
      const duplicate = board.some((v,j) => v === n && (Math.floor(j/6) === r || j%6 === c || (Math.floor(j/12)===Math.floor(i/12) && Math.floor(j%6/3)===Math.floor(c/3))));
      if (duplicate) continue;
      board[i]=n; total += count(board); board[i]=0;
      if (total > 1) break;
    }
    return total;
  }
  assert.equal(count(initialBoard()), 1);
});
test('editable cell accepts a number and clears without mutating the original', () => {
 const board=initialBoard();
 const next=setCell(board, 0, 1);
 assert.equal(next[0], 1); assert.equal(board[0], 0);
 assert.equal(setCell(next, 0, 0)[0], 0);
});
test('given cells and invalid numbers or coordinates cannot be changed', () => {
 const b=initialBoard();
 assert.deepEqual(setCell(b,3,6),b);
 assert.deepEqual(setCell(b,0,7),b);
 assert.deepEqual(setCell(b,-1,2),b);
 assert.deepEqual(setCell(b,36,2),b);
 assert.deepEqual(setCell(b,0,1.5),b);
});
test('conflicting row, column, and 2×3 block are detected', () => {
 const b=initialBoard();
 assert.ok(getConflicts(setCell(b,0,4)).has(0));
 assert.ok(getConflicts(setCell(b,0,4)).has(3));
 assert.ok(getConflicts(setCell(b,1,6)).has(1));
 assert.ok(getConflicts(setCell(b,2,4)).has(2));
});
test('only a completed valid puzzle is solved', () => {
 assert.equal(isSolved(initialBoard()),false);
 assert.equal(isSolved(SOLUTION),true);
 assert.equal(isSolved(SOLUTION.map((v,i)=>i===0?2:v)),false);
 assert.equal(getConflicts(SOLUTION).size,0);
});
