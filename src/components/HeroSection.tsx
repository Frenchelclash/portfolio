import { site } from "@/lib/content";
import MiniSudoku from "./MiniSudoku";

export default function HeroSection() {
  return (
    <section id="top" className="portfolio-hero">
      <div className="shell portfolio-hero-layout">
        <div className="portfolio-intro">
          <h1 className="display portfolio-hero-title">
            <span className="handwriting portfolio-hero-name">{site.name}</span>
            <span className="portfolio-hero-role">{site.role}</span>
          </h1>
          <a href="#work" className="pencil-button pencil-button--lemon portfolio-hero-cta">
            Смотреть проекты <span aria-hidden="true" className="pencil-arrow pencil-arrow--down" />
          </a>
        </div>
        <MiniSudoku />
      </div>
    </section>
  );
}
