import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { BrutalScrollReveal } from "@/components/BrutalScrollReveal";
import {
  formatPlacement,
  formatProjectType,
  getAllProjects,
  getPlacementClasses,
  getProjectBySlug,
  getProjectTypeClasses,
} from "@/lib/projects";

const sectionBodyClass =
  "font-brutal-mono m-0 text-[0.95rem] leading-[1.65] tracking-[0.03em] sm:text-[1rem]";

const sectionTitleClass =
  "font-display m-0 text-[clamp(1.75rem,4.5vw,3rem)] leading-none uppercase tracking-[0.02em]";

const slabClass =
  "w-full border-4 border-[var(--color-fg)] bg-[var(--color-bg)] px-[clamp(1.25rem,3vw,2.5rem)] py-[clamp(1.25rem,3vw,2.25rem)] shadow-[12px_12px_0_var(--color-fg)]";

const chipClass =
  "font-brutal-mono inline-block border-2 border-[var(--color-fg)] bg-[var(--color-bg)] px-2.5 py-1 text-[0.68rem] uppercase tracking-[0.08em] sm:text-[0.75rem]";

type ProjectPageProps = {
  params: Promise<{ slug: string }>;
};

export async function generateStaticParams() {
  const projects = await getAllProjects();
  return projects.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({
  params,
}: ProjectPageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = await getProjectBySlug(slug);
  if (!project) {
    return { title: "Project · VIVAAN" };
  }
  return {
    title: `${project.title} · VIVAAN`,
    description: project.description,
  };
}

export default async function ProjectDetailPage({ params }: ProjectPageProps) {
  const { slug } = await params;
  const project = await getProjectBySlug(slug);
  if (!project) notFound();

  const writeups = [
    { id: "what", title: "What it is", body: project.what },
    { id: "built", title: "What I built", body: project.built },
    { id: "outcome", title: "Outcome", body: project.outcome },
  ].filter((block) => Boolean(block.body));

  return (
    <main className="min-h-screen px-[clamp(1rem,4vw,4rem)] pt-[clamp(5rem,9vw,7rem)] pb-[clamp(2rem,5vw,4rem)]">
      <div className="mx-auto flex w-full max-w-[1100px] flex-col gap-[clamp(1.5rem,4vw,2.5rem)] pb-12">
        <div>
          <Link
            href="/projects"
            className="font-brutal-mono inline-flex text-[0.78rem] uppercase tracking-[0.1em] hover:underline sm:text-[0.82rem]"
          >
            ← Projects
          </Link>

          <h1 className="font-display mt-4 mb-0 text-[clamp(2.75rem,9vw,6.5rem)] leading-[0.9] uppercase">
            {project.title}
          </h1>

          <div className="mt-4 flex flex-wrap items-center gap-2">
            <span
              className={`font-brutal-mono inline-flex items-center border-2 px-2.5 py-1 text-[11px] font-black tracking-[0.04em] uppercase sm:text-xs ${getProjectTypeClasses(project.type)}`}
            >
              {formatProjectType(project.type)}
            </span>
            {project.placement ? (
              <span
                className={`font-brutal-mono inline-flex items-center border-2 px-2.5 py-1 text-[11px] font-black tracking-[0.04em] uppercase sm:text-xs ${getPlacementClasses(project.placement)}`}
              >
                {formatPlacement(project.placement)}
              </span>
            ) : null}
            {project.year ? (
              <span className="font-brutal-mono text-[0.78rem] uppercase tracking-[0.1em] text-[color-mix(in_srgb,var(--color-fg)_70%,transparent)] sm:text-[0.82rem]">
                {project.year}
              </span>
            ) : null}
          </div>

          <p className={`${sectionBodyClass} mt-5 max-w-[68ch]`}>{project.description}</p>

          <div className="font-brutal-mono mt-5 flex flex-wrap items-center gap-2 text-[11px] tracking-[0.04em] uppercase sm:gap-3 sm:text-xs">
            {project.url ? (
              <a
                href={project.url}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 border-2 border-[var(--color-fg)] px-3 py-1.5 hover:bg-[var(--color-fg)] hover:text-[var(--color-bg)]"
              >
                <span className="relative inline-flex h-2.5 w-2.5">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-500 opacity-75" />
                  <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-emerald-500" />
                </span>
                LIVE
              </a>
            ) : null}
            {project.repo ? (
              <a
                href={project.repo}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 border-2 border-[var(--color-fg)] bg-[var(--color-fg)] px-3 py-1.5 text-[var(--color-bg)] hover:opacity-85"
              >
                <svg
                  aria-hidden="true"
                  viewBox="0 0 16 16"
                  className="h-3.5 w-3.5 fill-current"
                >
                  <path d="M8 0C3.58 0 0 3.67 0 8.2c0 3.62 2.29 6.69 5.47 7.77.4.08.55-.18.55-.39 0-.19-.01-.82-.01-1.49-2.01.38-2.53-.5-2.69-.96-.09-.24-.48-.98-.82-1.18-.28-.15-.68-.53-.01-.54.63-.01 1.08.59 1.23.84.72 1.24 1.87.89 2.33.68.07-.54.28-.89.51-1.09-1.78-.21-3.64-.91-3.64-4.04 0-.89.31-1.62.82-2.19-.08-.21-.36-1.05.08-2.18 0 0 .67-.22 2.2.84.64-.18 1.32-.27 2-.27s1.36.09 2 .27c1.53-1.06 2.2-.84 2.2-.84.44 1.13.16 1.97.08 2.18.51.57.82 1.29.82 2.19 0 3.14-1.87 3.83-3.65 4.03.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.19 0 .21.15.47.55.39A8.23 8.23 0 0 0 16 8.2C16 3.67 12.42 0 8 0Z" />
                </svg>
                REPO
              </a>
            ) : null}
          </div>
        </div>

        {writeups.map((block) => (
          <BrutalScrollReveal
            key={block.id}
            className={slabClass}
            aria-labelledby={`project-${block.id}-heading`}
          >
            <h2
              id={`project-${block.id}-heading`}
              className={`brutal-reveal-block-title ${sectionTitleClass}`}
            >
              {block.title}
            </h2>
            <p className={`${sectionBodyClass} mt-6 max-w-[68ch] border-t-4 border-[var(--color-fg)] pt-6`}>
              {block.body}
            </p>
          </BrutalScrollReveal>
        ))}

        {project.stack && project.stack.length > 0 ? (
          <BrutalScrollReveal
            className={slabClass}
            aria-labelledby="project-stack-heading"
          >
            <h2
              id="project-stack-heading"
              className={`brutal-reveal-block-title ${sectionTitleClass}`}
            >
              Stack
            </h2>
            <ul className="m-0 mt-6 flex list-none flex-wrap gap-2 border-t-4 border-[var(--color-fg)] p-0 pt-6">
              {project.stack.map((item) => (
                <li key={item}>
                  <span className={chipClass}>{item}</span>
                </li>
              ))}
            </ul>
          </BrutalScrollReveal>
        ) : null}
      </div>
    </main>
  );
}
