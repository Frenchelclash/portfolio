"use client";

import { useState } from "react";
import { peterFinding as copy } from "@/lib/content";
import game from "./Game.module.css";
import styles from "./Finding.module.css";

const assets = "/peter-the-great/finding";
const { items } = copy;

function layer([x, y, width, height]: number[], file: string) {
  return {
    left: `${100 * x / 1920}%`,
    top: `${100 * y / 1080}%`,
    width: `${100 * width / 1920}%`,
    height: `${100 * height / 1080}%`,
    backgroundImage: `url(${assets}/${file}.webp)`,
  };
}

export default function FindingDemo() {
  const [found, setFound] = useState<number[]>([]);
  const [hint, setHint] = useState<number | null>(null);
  const last = items.find(item => item.id === found.at(-1));
  const next = items.find(item => !found.includes(item.id));
  const progress = next ? copy.progress(found.length, items.length) : copy.complete;

  return (
    <figure className="pt-9 sm:pt-12" aria-labelledby="finding-title">
      <h3 id="finding-title" className="display t-h3 mb-6">{copy.scene}</h3>
      <div className={`${game.scene} ${styles.stage}`}>
        <div className={`case-paper relative aspect-video overflow-hidden ${styles.camp}`}>
          {items.map(({ id, name, box }) => (
            <button key={id} type="button" aria-label={name} className={styles.item}
              style={layer(box, `item-${id}`)} disabled={found.includes(id)}
              data-hint={hint === id || undefined}
              onClick={() => {
                setFound(prev => prev.includes(id) ? prev : [...prev, id]);
                setHint(null);
              }}
            />
          ))}
          {items.map(({ cover }) => cover && (
            <span key={cover.id} className={styles.cover} style={layer(cover.box, `front-${cover.id}`)} />
          ))}
        </div>
        <ul className={styles.tray} aria-hidden="true">
          {items.map(({ id, tray: [width, height] }) => (
            <li key={id} data-found={found.includes(id)} style={{
              width: `${100 * width / 1412}%`,
              height: `${100 * height / 189}%`,
              backgroundImage: `url(${assets}/full-${id}.webp)`,
            }} />
          ))}
        </ul>
        <div className={styles.reply} role="status" aria-atomic="true">
          <span className={styles.avatar} />
          <p className={styles.bubble} key={last?.id}>
            <span>
              <span className="sr-only">{progress} {last?.name} </span>
              {last?.fact ?? copy.prompt}
            </span>
          </p>
        </div>
      </div>
      <figcaption className="mt-3 flex items-center gap-2">
        <span className="mr-auto text-[13px] font-medium sm:text-base">{progress}</span>
        {next && (
          <button type="button" className="pencil-button pencil-button--small w-23 cursor-pointer"
            aria-pressed={hint !== null} onClick={() => setHint(hint === null ? next.id : null)}>
            {hint === null ? copy.hint : copy.hideHint}
          </button>
        )}
        <button type="button" className="pencil-button pencil-button--small cursor-pointer"
          onClick={() => {
            setFound([]);
            setHint(null);
          }}>
          {copy.restart}
        </button>
      </figcaption>
    </figure>
  );
}
