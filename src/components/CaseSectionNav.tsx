"use client";

import { useEffect, useState } from "react";

const SECTIONS = [
  { id: "overview", label: "О проекте" },
  { id: "process", label: "Процесс" },
  { id: "results", label: "Результаты" },
  { id: "anatomy", label: "Разбор решения" },
  { id: "reflection", label: "Выводы" },
];

export default function CaseSectionNav({ liveUrl }: { liveUrl: string }) {
  const [active, setActive] = useState(SECTIONS[0].id);

  useEffect(() => {
    const line = () => window.innerHeight * 0.35;
    const onScroll = () => {
      // the last section whose top has scrolled above the threshold line is active
      let current = SECTIONS[0].id;
      for (const s of SECTIONS) {
        const el = document.getElementById(s.id);
        if (el && el.getBoundingClientRect().top <= line()) current = s.id;
      }
      // at the very bottom, force the last section (it may be too short to reach the line)
      const doc = document.documentElement;
      if (window.innerHeight + window.scrollY >= doc.scrollHeight - 2) {
        current = SECTIONS[SECTIONS.length - 1].id;
      }
      setActive(current);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  return (
    <div className="sticky top-16 z-30 pencil-rule border-y border-line bg-bg/90 backdrop-blur-md">
      <div className="shell flex items-center justify-between gap-6 py-3.5">
        <nav className="flex items-center gap-x-3 overflow-x-auto overflow-y-hidden py-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
          <span className="eyebrow shrink-0 text-fg-faint">Содержание</span>
          {SECTIONS.map((s) => (
            <a
              key={s.id}
              href={`#${s.id}`}
              aria-current={active === s.id ? "location" : undefined}
              className="pencil-button pencil-button--small shrink-0 whitespace-nowrap"
            >
              {s.label}
            </a>
          ))}
        </nav>

        {liveUrl && <a
          href={liveUrl}
          target="_blank"
          rel="noreferrer"
          className="pencil-button pencil-button--small pencil-button--lemon group shrink-0 gap-2"
        >
          Открыть сайт
          <span aria-hidden="true" className="pencil-arrow pencil-arrow--external" />
        </a>}
      </div>
    </div>
  );
}
