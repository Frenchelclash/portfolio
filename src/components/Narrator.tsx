"use client";

import Link from "next/link";
import { motion } from "motion/react";
import { projects } from "@/lib/content";
import CaseFrame from "./CaseFrame";

export default function Narrator() {
  return (
    <section id="work" className="projects-section">
      <div className="shell">
        <h2 className="display t-h2">Проекты</h2>
        <div className="portfolio-project-grid">
          {projects.map((project, index) => (
            <motion.div key={project.slug} initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: "-5%" }} transition={{ duration: 0.45, delay: (index % 3) * 0.04 }}>
              <Link href={`/work/${project.slug}`} data-cursor-label={project.cta} className="group project-link">
                <CaseFrame variant={index} client={project.client} year={project.year} category={project.category} />
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
