"use client";

import { useEffect, useRef, useState } from "react";

type CaseSectionNavProps = {
  liveUrl: string;
  isSetka: boolean;
  sections: { id: string; label: string }[];
};

export default function CaseSectionNav({ liveUrl, isSetka, sections }: CaseSectionNavProps) {
  const [active, setActive] = useState(sections[0].id);
  const navigation = useRef<HTMLElement>(null);

  useEffect(() => {
    const nav = navigation.current;
    const link = nav?.querySelector<HTMLElement>('[aria-current="location"]');
    if (!isSetka || !nav || !link || nav.scrollWidth <= nav.clientWidth) return;
    const left = link.offsetLeft - nav.scrollLeft;
    if (left < 0 || left + link.offsetWidth > nav.clientWidth) {
      nav.scrollLeft = link.offsetLeft;
    }
  }, [active, isSetka]);

  useEffect(() => {
    const line = () => window.innerHeight * 0.35;
    const onScroll = () => {
      // the last section whose top has scrolled above the threshold line is active
      let current = sections[0].id;
      for (const s of sections) {
        const el = document.getElementById(s.id);
        if (el && el.getBoundingClientRect().top <= line()) current = s.id;
      }
      // at the very bottom, force the last section (it may be too short to reach the line)
      const doc = document.documentElement;
      if (window.innerHeight + window.scrollY >= doc.scrollHeight - 2) {
        current = sections[sections.length - 1].id;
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
  }, [sections]);

  return (
    <div className="sticky top-16 z-30 pencil-rule border-y border-line bg-bg/90 backdrop-blur-md">
      <div className="shell flex items-center justify-between gap-3 py-3.5 sm:gap-6">
        <nav ref={navigation} className="relative flex items-center gap-x-3 overflow-x-auto overflow-y-hidden py-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
          <span className={`eyebrow shrink-0 text-fg-faint ${isSetka ? "hidden sm:block" : ""}`}>Содержание</span>
          {sections.map((s) => (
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
