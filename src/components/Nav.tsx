"use client";

import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import Link from "next/link";
import { site } from "@/lib/content";

const sections = [
  { id: "work", label: "Проекты" },
  { id: "about", label: "Обо мне" },
  { id: "experience", label: "Опыт работы" },
];

export default function Nav() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState("");

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 40);
      let current = "";
      if (pathname === "/") {
        for (const section of sections) {
          const el = document.getElementById(section.id);
          if (el && el.getBoundingClientRect().top <= 140) current = section.id;
        }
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
  }, [pathname]);

  return (
    <header className={`site-header ${scrolled ? "site-header--scrolled" : ""}`}>
      <div className="shell site-header-inner">
        <Link href="/" className="site-wordmark">{site.name}</Link>
        <nav className="site-header-nav" aria-label="Навигация по портфолио">
          {sections.map(({ id, label }) => (
            <a key={id} href={pathname === "/" ? `#${id}` : `/#${id}`} className="site-nav-link" aria-current={active === id ? "location" : undefined}>{label}</a>
          ))}
        </nav>
      </div>
    </header>
  );
}
