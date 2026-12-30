"use client";

import { type ReactNode, useRef } from "react";
import { useInView } from "motion/react";
import Link from "next/link";
import {
  caseInfoLabels, caseSectionTitles, peterDragAndDrop, peterSeats, peterDiary, peterRoute, peterFinding,
  peterEnding, peterCertificate,
  setkaAnimations, type CaseDetail, type Project,
} from "@/lib/content";
import Nav from "./Nav";
import CaseFrame from "./CaseFrame";
import dynamic from "next/dynamic";
import CaseSectionNav from "./CaseSectionNav";
import Reveal from "./Reveal";

const SetkaPreview = dynamic(() => import("./SetkaPreview"));
const AnimationGallery = dynamic(() => import("./setka/AnimationGallery"));
const RegistrationDemo = dynamic(() => import("./setka/RegistrationDemo"));
const CheckinDemo = dynamic(() => import("./setka/CheckinDemo"));
const peterDemos = {
  route: {
    copy: peterRoute,
    ratio: "aspect-square sm:aspect-[4/3] lg:aspect-video",
    Scene: dynamic(() => import("./peter-the-great/RouteDemo"), {
      loading: () => <DemoPlaceholder demo="route" />,
    }),
  },
  seats: {
    copy: peterSeats,
    ratio: "aspect-[4/3] lg:aspect-video",
    Scene: dynamic(() => import("./peter-the-great/SeatsDemo"), {
      loading: () => <DemoPlaceholder demo="seats" />,
    }),
  },
  diary: {
    copy: peterDiary,
    ratio: "aspect-[4/3] md:aspect-video",
    Scene: dynamic(() => import("./peter-the-great/DiaryDemo"), {
      loading: () => <DemoPlaceholder demo="diary" />,
    }),
  },
  finding: {
    copy: peterFinding,
    ratio: "aspect-video",
    Scene: dynamic(() => import("./peter-the-great/FindingDemo"), {
      loading: () => <DemoPlaceholder demo="finding" />,
    }),
  },
  certificate: {
    copy: peterCertificate,
    ratio: "aspect-[6/5] md:aspect-video",
    Scene: dynamic(() => import("./peter-the-great/CertificateDemo"), {
      loading: () => <DemoPlaceholder demo="certificate" />,
    }),
  },
};

type PeterDemo = keyof typeof peterDemos;

function DemoPlaceholder({ demo }: { demo: PeterDemo }) {
  const { copy, ratio } = peterDemos[demo];
  if ("scene" in copy) {
    return (
      <div className="pt-9 pb-[46px] sm:pt-12" aria-hidden="true">
        <div className="display t-h3 mb-6">{copy.scene}</div>
        <div className={`paper-grid ${ratio}`} />
        <div className="pt-[16%] pb-28 md:hidden" />
      </div>
    );
  }
  return (
    <div className="pt-9 sm:pt-12" aria-hidden="true">
      <div className="display t-h3 mb-6">{copy.title}</div>
      <div className={`paper-grid ${ratio}`} />
      <div className="invisible pt-[62px] max-sm:min-h-[calc(62px+2lh)]">
        <p className="max-sm:min-h-[2lh]">{copy.captions.start}</p>
        {"note" in copy && (
          <>
            <p className="eyebrow mt-2">{copy.note}</p>
            <div className="mt-4 grid grid-cols-3 gap-x-3 gap-y-4 md:grid-cols-6">
              {copy.routes.map(name => <div key={name} className="eyebrow pt-[88px] md:pt-[104px]">{name}</div>)}
            </div>
          </>
        )}
      </div>
    </div>
  );
}

function PeterPreview({ demo }: { demo: PeterDemo }) {
  const container = useRef<HTMLDivElement>(null);
  const near = useInView(container, { once: true, margin: "480px 0px" });
  const { Scene } = peterDemos[demo];
  // Leave room for the sticky navigation and player controls on short displays.
  return (
    <div ref={container} className="mx-auto lg:max-w-[max(840px,calc((100svh-260px)*16/9))]">
      {near ? <Scene /> : <DemoPlaceholder demo={demo} />}
    </div>
  );
}

function initials(name: string) {
  return name
    .split(" ")
    .map((w) => w[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();
}

function Figure({
  caption,
  ratio = "aspect-[16/9]",
}: {
  caption: string;
  ratio?: string;
}) {
  return (
    <figure>
      <div
        className={`w-full overflow-hidden paper-grid ${ratio}`}
      />
      <figcaption className="eyebrow mt-3 text-fg-faint">{caption}</figcaption>
    </figure>
  );
}

function Section({
  id,
  title,
  divider = true,
  paired = false,
  below,
  children,
}: {
  id: string;
  title: string;
  divider?: boolean;
  paired?: boolean;
  below?: ReactNode;
  children: ReactNode;
}) {
  return (
    <Reveal>
      <section
        id={id}
        className={`shell scroll-mt-32 ${paired ? "py-12 sm:py-16" : "py-16 sm:py-24"} ${divider ? "pencil-rule border-t border-line" : ""}`}
      >
        <div className={paired ? "grid gap-x-5 gap-y-3 min-[960px]:grid-cols-2" : "grid gap-x-12 gap-y-8 lg:grid-cols-12"}>
          <h2 className={`display t-h2 ${paired ? "text-balance" : "lg:col-span-4"}`}>{title}</h2>
          <div className={paired ? "text-balance" : "lg:col-span-8"}>{children}</div>
        </div>
        {below}
      </section>
    </Reveal>
  );
}

function Arrow({ dir }: { dir: "left" | "right" }) {
  return (
    <span aria-hidden="true" className={`pencil-arrow-wrap shrink-0 transition-transform duration-300 ${dir === "right" ? "group-hover:translate-x-1.5" : "group-hover:-translate-x-1.5"}`}>
      <span className={`pencil-arrow ${dir === "left" ? "pencil-arrow--left" : ""}`} />
    </span>
  );
}

type HeroProps = { project: Project; detail: CaseDetail };

function SetkaHero({ project, detail }: HeroProps) {
  return (
    <header className="shell">
      <h1 className="display text-[clamp(36px,5.2vw,48px)] text-balance">
        {project.title}
      </h1>
      <div aria-hidden="true" className="paper-grid mt-6 aspect-video sm:mt-8 sm:aspect-[4/1]" />
      <dl className="grid grid-cols-[1fr_auto] gap-6 py-8 sm:gap-12 sm:py-12">
        <div>
          <dt className="eyebrow">{caseInfoLabels.stack}</dt>
          <dd className="mt-3">
            <ul className="flex flex-wrap gap-2">
              {detail.stack.map((tech) => (
                <li key={tech} className="rounded-full border border-line px-3 py-1 text-sm">
                  {tech}
                </li>
              ))}
            </ul>
          </dd>
        </div>
        <div>
          <dt className="eyebrow">{caseInfoLabels.timeline}</dt>
          <dd className="mt-3 leading-8">{detail.timeline}</dd>
        </div>
      </dl>
    </header>
  );
}

function DefaultHero({ project, detail }: HeroProps) {
  return (
    <>
      <header className="shell">
        <p className="eyebrow text-fg-faint">
          {project.client} / {project.category} / {project.year}
        </p>
        <h1 className="display t-h1 mt-5 max-w-4xl text-fg">
          {project.title}
        </h1>
      </header>

      <div className="mt-10 px-[clamp(1.25rem,4vw,3.5rem)]">
        <div className="h-[40vh] w-full">
          <CaseFrame />
        </div>
      </div>

      {detail.results.length > 0 && <section className="shell mt-16 grid grid-cols-2 gap-y-10 py-4 sm:mt-24 sm:grid-cols-4 sm:gap-y-0">
        {detail.results.map((r, i) => (
          <div
            key={r.label}
            className={i % 4 !== 0 ? "pencil-rule sm:border-l sm:border-line sm:pl-8" : ""}
          >
            <div className="display t-h1">{r.value}</div>
            <div className="eyebrow mt-3 text-fg-dim">{r.label}</div>
          </div>
        ))}
      </section>}

      {/* project info */}
      <section className="shell grid gap-x-12 gap-y-10 py-16 sm:grid-cols-2 lg:grid-cols-4">
        <div>
          <p className="eyebrow text-fg-faint">{caseInfoLabels.timeline}</p>
          <p className="mt-3">{detail.timeline}</p>
        </div>
        <div>
          <p className="eyebrow text-fg-faint">{caseInfoLabels.stack}</p>
          <ul className="mt-3 space-y-1">
            {detail.stack.map((s) => (
              <li key={s}>{s}</li>
            ))}
          </ul>
        </div>
        <div>
          <p className="eyebrow text-fg-faint">Задачи</p>
          <ul className="mt-3 space-y-1">
            {detail.responsibilities.map((s) => (
              <li key={s}>{s}</li>
            ))}
          </ul>
        </div>
        {detail.collaborators.length > 0 && <div>
          <p className="eyebrow text-fg-faint">Команда</p>
          <div className="mt-4 flex items-center">
            {detail.collaborators.map((c, i) => (
              <span
                key={c}
                title={c}
                className="flex h-10 w-10 items-center justify-center pencil-frame bg-bg text-[10px] font-medium text-fg"
                style={{ marginLeft: i === 0 ? 0 : "-0.7rem", zIndex: 20 - i }}
              >
                {initials(c)}
              </span>
            ))}
          </div>
        </div>}
      </section>
    </>
  );
}

type NavLink = { slug: string; client: string };

export default function CaseStudy({
  project,
  detail,
  prev,
  next,
}: {
  project: Project;
  detail: CaseDetail;
  prev: NavLink;
  next: NavLink;
}) {
  const isSetka = project.slug === "setka";
  const isPeter = project.slug === "peter-the-great";
  const processTitle = detail.process.title ?? caseSectionTitles.process;
  const sections = [
    { id: "overview", label: caseSectionTitles.overview },
    ...(isSetka || isPeter ? [{ id: "animations", label: caseSectionTitles.animations }] : []),
    ...(isPeter ? [
      { id: "drag-and-drop", label: peterDragAndDrop.title },
      { id: "finding", label: peterFinding.title },
      { id: "ending", label: peterEnding.title },
    ] : []),
    { id: "process", label: processTitle },
    { id: "results", label: caseSectionTitles.results },
    ...(detail.anatomy ? [{ id: "anatomy", label: caseSectionTitles.anatomy }] : []),
    ...(detail.reflection ? [{ id: "reflection", label: caseSectionTitles.reflection }] : []),
  ];

  return (
    <>
      <Nav />
      <main className="pt-28 sm:pt-32">
        {isSetka ? (
          <SetkaHero project={project} detail={detail} />
        ) : (
          <DefaultHero project={project} detail={detail} />
        )}

        <CaseSectionNav sections={sections} liveUrl={detail.liveUrl} compact={isSetka || isPeter} />

        {/* Overview */}
        <Section id="overview" title={caseSectionTitles.overview} divider={!isSetka}>
          <p className="max-w-2xl text-fg-dim">{detail.overview}</p>
          {isSetka && <SetkaPreview />}
        </Section>

        {(isSetka || isPeter) && (
          <Section id="animations" title={caseSectionTitles.animations}
            below={isSetka ? <AnimationGallery /> : <PeterPreview demo="route" />}>
            <p className="max-w-2xl text-fg-dim">{isSetka ? setkaAnimations.intro : peterRoute.intro}</p>
          </Section>
        )}

        {isPeter && (
          <Section id="drag-and-drop" title={peterDragAndDrop.title}
            below={<><PeterPreview demo="seats" /><PeterPreview demo="diary" /></>}>
            <p className="max-w-2xl text-fg-dim">{peterDragAndDrop.intro}</p>
          </Section>
        )}

        {isPeter && (
          <Section id="finding" title={peterFinding.title} below={<PeterPreview demo="finding" />}>
            <p className="max-w-2xl text-fg-dim">{peterFinding.intro}</p>
          </Section>
        )}

        {isPeter && (
          <Section id="ending" title={peterEnding.title} below={<PeterPreview demo="certificate" />}>
            <div className="max-w-2xl space-y-4 text-fg-dim">
              {peterEnding.paragraphs.map(paragraph => <p key={paragraph}>{paragraph}</p>)}
            </div>
          </Section>
        )}

        {!isSetka && !isPeter && (
          <>
            <Reveal>
              <div className="px-[clamp(1.25rem,4vw,3.5rem)] pb-4">
                <Figure caption={detail.heroCaption} ratio="aspect-[21/9]" />
              </div>
            </Reveal>
            <Reveal>
              <div className="shell grid gap-6 py-12 sm:grid-cols-2">
                <Figure caption={detail.duo[0]} ratio="aspect-[4/3]" />
                <Figure caption={detail.duo[1]} ratio="aspect-[4/3]" />
              </div>
            </Reveal>
          </>
        )}

        {/* Process */}
        <Section id="process" title={processTitle} paired={isSetka} below={isSetka && (
          <>
            <RegistrationDemo />
            <CheckinDemo />
          </>
        )}>
          <p className="max-w-2xl text-fg-dim">{detail.process.body}</p>
          {detail.process.captions.length > 0 && <div className="mt-10 grid gap-6 sm:grid-cols-2">
            {detail.process.captions.map((c) => (
              <Figure key={c} caption={c} ratio="aspect-[4/3]" />
            ))}
          </div>}
        </Section>

        {/* Results */}
        <Section id="results" title={caseSectionTitles.results}>
          {isSetka && (
            <ul className="mb-10 grid gap-6 sm:grid-cols-3">
              {detail.results.map(({ value, label }) => (
                <li key={label}>
                  <span className="display block text-[clamp(28px,3vw,32px)]">{value}</span>
                  <span className="mt-2 block text-fg-dim">{label}</span>
                </li>
              ))}
            </ul>
          )}
          <p className="max-w-2xl text-fg-dim">{detail.outcome.body}</p>
          <div className="mt-10 space-y-6">
            {detail.outcome.captions.map((c) => (
              <Figure key={c} caption={c} ratio="aspect-[16/9]" />
            ))}
          </div>
        </Section>

        <Reveal>
          <div className="px-[clamp(1.25rem,4vw,3.5rem)] py-4">
            {detail.resultsImage && <Figure caption={detail.resultsImage} ratio="aspect-[21/9]" />}
          </div>
        </Reveal>

        {/* Anatomy of a decision */}
        {detail.anatomy && (
          <Section id="anatomy" title={caseSectionTitles.anatomy}>
            <p className="max-w-2xl text-fg-dim">{detail.anatomy.body}</p>
            <div className="mt-10 space-y-6">
              {detail.anatomy.captions[0] && (
                <Figure caption={detail.anatomy.captions[0]} ratio="aspect-[16/9]" />
              )}
              {detail.anatomy.captions.length > 1 && (
                <div className="grid gap-6 sm:grid-cols-2">
                  {detail.anatomy.captions.slice(1).map((c) => (
                    <Figure key={c} caption={c} ratio="aspect-[4/3]" />
                  ))}
                </div>
              )}
            </div>
          </Section>
        )}

        {/* Reflection */}
        {detail.reflection && (
          <Section id="reflection" title={caseSectionTitles.reflection}>
            <p className="max-w-2xl text-fg-dim">{detail.reflection.body}</p>
            <div className="mt-12 grid gap-x-12 gap-y-10 pencil-rule border-t border-line pt-10 sm:grid-cols-2">
              {detail.reflection.notes.map((n) => (
                <div key={n.title}>
                  <h3 className="eyebrow text-fg">{n.title}</h3>
                  <p className="mt-4 max-w-md text-fg-dim">{n.body}</p>
                </div>
              ))}
            </div>
          </Section>
        )}

        {/* bottom case navigation */}
        <nav className="pencil-rule border-t border-line">
          <div className="shell grid grid-cols-2">
            <Link
              href={`/work/${prev.slug}`}
              className="group flex items-center gap-4 pencil-rule border-r border-line py-10 pr-6"
            >
              <Arrow dir="left" />
              <span>
                <span className="eyebrow block text-fg-faint">Предыдущий проект</span>
                <span className="display t-h2">{prev.client}</span>
              </span>
            </Link>
            <Link
              href={`/work/${next.slug}`}
              className="group flex items-center justify-end gap-4 py-10 pl-6 text-right"
            >
              <span>
                <span className="eyebrow block text-fg-faint">Следующий проект</span>
                <span className="display t-h2">{next.client}</span>
              </span>
              <Arrow dir="right" />
            </Link>
          </div>
        </nav>
      </main>

    </>
  );
}
