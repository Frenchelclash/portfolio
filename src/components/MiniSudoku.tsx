"use client";

import { useMemo, useRef, useState, type KeyboardEvent, type CSSProperties } from "react";
import { SIZE, PUZZLE, initialBoard, setCell, getConflicts, isSolved } from "@/lib/sudoku";

const DIGITS = [1, 2, 3, 4, 5, 6];

export default function MiniSudoku() {
  const [board, setBoard] = useState(initialBoard);
  const [selected, setSelected] = useState(PUZZLE.indexOf(0));
  const buttons = useRef<(HTMLButtonElement | null)[]>([]);
  const conflicts = useMemo(() => getConflicts(board), [board]);
  const solved = isSolved(board);
  const remaining = board.filter(v => v === 0).length;

  function choose(index: number, focus = false) {
    setSelected(index);
    if (focus) buttons.current[index]?.focus();
  }

  function enter(value: number, index = selected) {
    setBoard(previous => setCell(previous, index, value));
  }

  function onKey(event: KeyboardEvent<HTMLButtonElement>, index: number) {
    if (/^[1-6]$/.test(event.key)) {
      event.preventDefault();
      enter(Number(event.key), index);
      return;
    }
    if (event.key === "Backspace" || event.key === "Delete" || event.key === "0") {
      event.preventDefault();
      enter(0, index);
      return;
    }
    const row = Math.floor(index / SIZE), col = index % SIZE;
    let next = index;
    if (event.key === "ArrowLeft") next = row * SIZE + Math.max(0, col - 1);
    else if (event.key === "ArrowRight") next = row * SIZE + Math.min(SIZE - 1, col + 1);
    else if (event.key === "ArrowUp") next = Math.max(0, row - 1) * SIZE + col;
    else if (event.key === "ArrowDown") next = Math.min(SIZE - 1, row + 1) * SIZE + col;
    else return;
    event.preventDefault();
    choose(next, true);
  }

  function reset() {
    setBoard(initialBoard());
    choose(PUZZLE.indexOf(0));
  }

  return (
    <section className="sudoku" aria-labelledby="sudoku-title">
      <div className="sr-only">
        <h2 className="display t-h3" id="sudoku-title">Мини-судоку</h2>
        
      </div>
      <p className="sr-only">
        Заполни поле цифрами от 1 до 6. В каждой строке, столбце и блоке — без повторений.
      </p>
      <div className="sudoku-board pencil-frame" role="group" aria-label="Поле судоку 6 на 6">
        {board.map((value, index) => {
          const given = PUZZLE[index] !== 0;
          const conflict = conflicts.has(index);
          const row = Math.floor(index / SIZE), col = index % SIZE;
          return (
            <button
              key={index}
              ref={element => { buttons.current[index] = element; }}
              type="button"
              className={`sudoku-cell ${given ? "sudoku-cell--given" : "sudoku-cell--entry"} ${selected === index ? "is-selected" : ""} ${conflict ? "is-conflict" : ""}`}
              aria-label={`Строка ${row + 1}, столбец ${col + 1}, ${value || "пусто"}${given ? ", задано" : ""}${conflict ? ", повтор" : ""}`}
              aria-pressed={selected === index}
              tabIndex={selected === index ? 0 : -1}
              onClick={() => choose(index)}
              onKeyDown={event => onKey(event, index)}
            >
              {value || ""}
            </button>
          );
        })}
        {DIGITS.slice(0, -1).map(i => (
          <span key={`h${i}`} aria-hidden="true" className={`sudoku-line sudoku-line--horizontal ${i % 2 === 0 ? "sudoku-line--major" : ""}`} style={{ "--position": `${i / SIZE * 100}%` } as CSSProperties} />
        ))}
        {DIGITS.slice(0, -1).map(i => (
          <span key={`v${i}`} aria-hidden="true" className={`sudoku-line sudoku-line--vertical ${i % 3 === 0 ? "sudoku-line--major" : ""}`} style={{ "--position": `${i / SIZE * 100}%` } as CSSProperties} />
        ))}
      </div>
      <div className="sudoku-controls" aria-label="Цифры для заполнения">
        {DIGITS.map(number => (
          <button key={number} type="button" className="pencil-button sudoku-number" aria-label={`Вписать ${number}`} disabled={solved || PUZZLE[selected] !== 0} onClick={() => enter(number)}>
            {number}
          </button>
        ))}
      </div>
      <div className="sudoku-actions">
        <p className="sr-only" role="status" aria-live="polite">
          {solved ? "Решено! Отличная работа." : conflicts.size ? "Есть повторения" : `Осталось клеток: ${remaining}`}
        </p>
        <div className="sudoku-reset">
          <span className="sudoku-tool"><button type="button" className="pencil-button sudoku-icon-button" aria-label="Стереть цифру" disabled={PUZZLE[selected] !== 0 || board[selected] === 0} onClick={() => enter(0)}><svg className="sudoku-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M21 21H8a2 2 0 0 1-1.42-.587l-3.994-3.999a2 2 0 0 1 0-2.828l10-10a2 2 0 0 1 2.829 0l5.999 6a2 2 0 0 1 0 2.828L12.834 21"/><path d="m5.082 11.09 8.828 8.828"/></svg></button><span className="sudoku-tooltip" aria-hidden="true">Стереть цифру</span></span>
          <span className="sudoku-tool"><button type="button" className="pencil-button sudoku-icon-button" aria-label="Начать заново" onClick={reset}><svg className="sudoku-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"/><path d="M3 3v5h5"/></svg></button><span className="sudoku-tooltip" aria-hidden="true">Начать заново</span></span>
        </div>
      </div>
    </section>
  );
}
