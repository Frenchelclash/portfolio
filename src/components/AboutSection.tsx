"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useInView } from "motion/react";
import { stats } from "@/lib/content";

const reveal = {
  initial: { opacity: 0, y: 24 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: "-10%" },
  transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] as const },
};

function Counter({ value, start }: { value: string; start: boolean }) {
  const num = parseInt(value.replace(/\D/g, ""), 10) || 0;
  const suffix = value.replace(/[0-9]/g, "");
  const [n, setN] = useState(0);

  useEffect(() => {
    if (!start) return;
    let raf = 0;
    const t0 = performance.now();
    const dur = 1300;
    const tick = (now: number) => {
      const p = Math.min(1, (now - t0) / dur);
      const eased = 1 - Math.pow(1 - p, 3);
      setN(Math.round(eased * num));
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [start, num]);

  return (
    <span className="tabular-nums">
      {n}
      {suffix}
    </span>
  );
}

export default function AboutSection() {
  const bandRef = useRef<HTMLDivElement>(null);
  const bandInView = useInView(bandRef, { once: true, margin: "-15%" });

  return (
    <section id="about" className="relative pt-20 pb-12 sm:pt-28 sm:pb-16">
      <div className="shell">
        <motion.h2 {...reveal} className="display t-h2 max-w-3xl">
          <span className="text-fg">Обо мне</span>
        </motion.h2>

        {/* numeral achievements — full-width band, count-up, hairline dividers */}
        <div
          ref={bandRef}
          className="mt-14 grid grid-cols-2 gap-y-10 py-4 sm:grid-cols-4 sm:gap-y-0"
        >
          {stats.map((s, i) => (
            <motion.div
              key={s.label}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-10%" }}
              transition={{ duration: 0.6, delay: i * 0.1, ease: [0.16, 1, 0.3, 1] }}
              className={i % 4 !== 0 ? "pencil-rule sm:border-l sm:border-line sm:pl-8" : ""}
            >
              <div className="display t-h1">
                <Counter value={s.value} start={bandInView} />
              </div>
              <div className="eyebrow mt-4 text-fg-dim">{s.label}</div>
            </motion.div>
          ))}
        </div>

        <motion.div {...reveal} className="mt-12 max-w-2xl">
          <p className="text-fg-dim">
            Я фронтенд-разработчик с интересом к визуальным решениям,
            интерактивным интерфейсам и производительности. Работаю
            с проектами в сфере культуры, образования и креативных индустрий.
          </p>
        </motion.div>
      </div>
    </section>
  );
}
