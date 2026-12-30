"use client";

import Player, { type PlayerProps } from "../demos/DemoPlayer";
import { setkaPreview } from "@/lib/content";
import styles from "./RegistrationDemo.module.css";

type SetkaProps<Stage extends string> = Omit<PlayerProps<Stage>, "controls" | "screensClassName" | "heading"> & {
  copy: { description: string; adminTitle: string; adminDescription: string };
};

export default function DemoPlayer<Stage extends string>(props: SetkaProps<Stage>) {
  const { copy, id, chapters } = props;
  return (
    <Player {...props} controls={setkaPreview} screensClassName={styles.screens}
      visibleAmount={chapters ? 0.45 : 0.35}
      heading={
        <div className="mb-6 grid gap-x-5 gap-y-6 min-[960px]:grid-cols-2">
          <div>
            <h3 id={`${id}-title`} className="display t-h3">{copy.title}</h3>
            <p className="mt-2 max-w-xl text-pretty text-fg-dim">{copy.description}</p>
          </div>
          <div>
            <h3 className="display t-h3">{copy.adminTitle}</h3>
            <p className="mt-2 max-w-xl text-pretty text-fg-dim">{copy.adminDescription}</p>
          </div>
        </div>
      }
    />
  );
}
