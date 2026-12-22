import { experience, site } from "@/lib/content";

export default function ExperienceSection() {
  return (
    <section id="experience" className="relative py-20 sm:py-28">
      <div className="shell">
        <h2 className="display t-h2">Опыт работы</h2>
        <div className="mt-10 pencil-rule border-t border-line">
          {experience.map(item => (
            <div className="grid grid-cols-[1fr_auto] items-baseline gap-x-8 gap-y-2 pencil-rule border-b border-line py-6 sm:grid-cols-[1fr_1.4fr_auto]" key={item.period}>
              <span className="display t-h3">{item.company || item.title}</span>
              <span className="text-fg-dim col-start-1 row-start-2 sm:col-start-2 sm:row-start-1">{item.title}</span>
              <span className="eyebrow text-fg-dim col-start-2 row-start-1 sm:col-start-3">{item.period}</span>
            </div>
          ))}
        </div>
        <a href={site.cvUrl} download className="pencil-button pencil-button--lemon mt-9">Скачать резюме</a>
      </div>
    </section>
  );
}
