"use client";

import Link from "next/link";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import {
  useCallback,
  useEffect,
  useId,
  useMemo,
  useState,
  type KeyboardEvent,
} from "react";
import {
  formatPlacement,
  formatProjectType,
  getPlacementClasses,
  getProjectTypeClasses,
  type Project,
} from "@/lib/project-meta";

export type ProjectBrowserItem = Project;

const sectionBodyClass =
  "font-brutal-mono m-0 text-[0.95rem] leading-[1.65] tracking-[0.03em] sm:text-[1rem]";

const sectionTitleClass =
  "font-display m-0 text-[clamp(1.35rem,3.5vw,2rem)] leading-none uppercase tracking-[0.02em]";

const chipClass =
  "font-brutal-mono inline-block border-2 border-[var(--color-fg)] bg-[var(--color-bg)] px-2.5 py-1 text-[0.68rem] uppercase tracking-[0.08em] sm:text-[0.75rem]";

type ProjectsBrowserProps = {
  projects: ProjectBrowserItem[];
};

function GithubIcon({ className }: { className?: string }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 16 16"
      className={className ?? "h-3.5 w-3.5 fill-current"}
    >
      <path d="M8 0C3.58 0 0 3.67 0 8.2c0 3.62 2.29 6.69 5.47 7.77.4.08.55-.18.55-.39 0-.19-.01-.82-.01-1.49-2.01.38-2.53-.5-2.69-.96-.09-.24-.48-.98-.82-1.18-.28-.15-.68-.53-.01-.54.63-.01 1.08.59 1.23.84.72 1.24 1.87.89 2.33.68.07-.54.28-.89.51-1.09-1.78-.21-3.64-.91-3.64-4.04 0-.89.31-1.62.82-2.19-.08-.21-.36-1.05.08-2.18 0 0 .67-.22 2.2.84.64-.18 1.32-.27 2-.27s1.36.09 2 .27c1.53-1.06 2.2-.84 2.2-.84.44 1.13.16 1.97.08 2.18.51.57.82 1.29.82 2.19 0 3.14-1.87 3.83-3.65 4.03.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.19 0 .21.15.47.55.39A8.23 8.23 0 0 0 16 8.2C16 3.67 12.42 0 8 0Z" />
    </svg>
  );
}

function ProjectBadges({ project }: { project: ProjectBrowserItem }) {
  return (
    <span className="inline-flex flex-wrap items-center gap-2">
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
    </span>
  );
}

function ProjectLinks({ project }: { project: ProjectBrowserItem }) {
  return (
    <span className="font-brutal-mono flex flex-wrap items-center gap-2 text-[11px] tracking-[0.04em] uppercase sm:gap-3 sm:text-xs">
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
          <GithubIcon />
          REPO
        </a>
      ) : null}
      <Link
        href={`/projects/${project.slug}`}
        className="inline-flex items-center gap-2 border-2 border-[var(--color-fg)] px-3 py-1.5 hover:bg-[var(--color-fg)] hover:text-[var(--color-bg)]"
      >
        OPEN →
      </Link>
    </span>
  );
}

function ProjectDetail({
  project,
  onBack,
}: {
  project: ProjectBrowserItem;
  onBack?: () => void;
}) {
  const writeups = [
    { id: "what", title: "What it is", body: project.what },
    { id: "built", title: "What I built", body: project.built },
    { id: "outcome", title: "Outcome", body: project.outcome },
  ].filter((block) => Boolean(block.body));

  return (
    <div className="flex flex-col gap-5 p-[clamp(1.1rem,2.8vw,1.75rem)]">
      {onBack ? (
        <button
          type="button"
          onClick={onBack}
          className="font-brutal-mono -mt-1 w-fit border-0 bg-transparent p-0 text-[0.78rem] uppercase tracking-[0.1em] hover:underline md:hidden sm:text-[0.82rem]"
        >
          ← Projects
        </button>
      ) : null}

      <header>
        <h2 className="font-display m-0 text-[clamp(2rem,6vw,3.5rem)] leading-[0.9] uppercase">
          {project.title}
        </h2>
        <div className="mt-3 flex flex-wrap items-center gap-2">
          <ProjectBadges project={project} />
          {project.year ? (
            <span className="font-brutal-mono text-[0.78rem] uppercase tracking-[0.1em] text-[color-mix(in_srgb,var(--color-fg)_70%,transparent)] sm:text-[0.82rem]">
              {project.year}
            </span>
          ) : null}
        </div>
      </header>

      <p className={`${sectionBodyClass} max-w-[68ch]`}>{project.description}</p>

      <ProjectLinks project={project} />

      {writeups.map((block) => (
        <section
          key={block.id}
          className="border-t-4 border-[var(--color-fg)] pt-5"
          aria-labelledby={`browser-${project.slug}-${block.id}`}
        >
          <h3
            id={`browser-${project.slug}-${block.id}`}
            className={sectionTitleClass}
          >
            {block.title}
          </h3>
          <p className={`${sectionBodyClass} mt-4 max-w-[68ch]`}>{block.body}</p>
        </section>
      ))}

      {project.stack && project.stack.length > 0 ? (
        <section
          className="border-t-4 border-[var(--color-fg)] pt-5"
          aria-labelledby={`browser-${project.slug}-stack`}
        >
          <h3 id={`browser-${project.slug}-stack`} className={sectionTitleClass}>
            Stack
          </h3>
          <ul className="m-0 mt-4 flex list-none flex-wrap gap-2 p-0">
            {project.stack.map((item) => (
              <li key={item}>
                <span className={chipClass}>{item}</span>
              </li>
            ))}
          </ul>
        </section>
      ) : null}
    </div>
  );
}

export function ProjectsBrowser({ projects }: ProjectsBrowserProps) {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const listId = useId();

  const paramSlug = searchParams.get("p");

  const [selectedSlug, setSelectedSlug] = useState(() => {
    const initial = searchParams.get("p");
    if (initial && projects.some((project) => project.slug === initial)) {
      return initial;
    }
    return projects[0]?.slug ?? "";
  });

  const selected = useMemo(
    () => projects.find((project) => project.slug === selectedSlug) ?? null,
    [projects, selectedSlug],
  );

  // Open detail on mobile only when the URL already had ?p= (shared link),
  // not when we default-sync the first project below.
  const [mobileShowDetail, setMobileShowDetail] = useState(() => {
    const initial = searchParams.get("p");
    return Boolean(initial && projects.some((project) => project.slug === initial));
  });

  useEffect(() => {
    if (paramSlug && projects.some((project) => project.slug === paramSlug)) {
      setSelectedSlug(paramSlug);
    }
  }, [paramSlug, projects]);

  useEffect(() => {
    if (paramSlug || !projects[0]) return;
    const params = new URLSearchParams(searchParams.toString());
    params.set("p", projects[0].slug);
    router.replace(`${pathname}?${params.toString()}`, { scroll: false });
  }, [paramSlug, pathname, projects, router, searchParams]);

  const selectProject = useCallback(
    (slug: string, { openMobileDetail = true }: { openMobileDetail?: boolean } = {}) => {
      setSelectedSlug(slug);
      const params = new URLSearchParams(searchParams.toString());
      params.set("p", slug);
      router.replace(`${pathname}?${params.toString()}`, { scroll: false });
      if (openMobileDetail) setMobileShowDetail(true);
    },
    [pathname, router, searchParams],
  );

  const backToList = useCallback(() => {
    setMobileShowDetail(false);
  }, []);

  const onListKeyDown = useCallback(
    (event: KeyboardEvent<HTMLDivElement>) => {
      if (projects.length === 0) return;
      const index = projects.findIndex((project) => project.slug === selectedSlug);
      if (event.key === "ArrowDown") {
        event.preventDefault();
        const next = projects[Math.min(index + 1, projects.length - 1)];
        if (next) selectProject(next.slug, { openMobileDetail: false });
      } else if (event.key === "ArrowUp") {
        event.preventDefault();
        const prev = projects[Math.max(index - 1, 0)];
        if (prev) selectProject(prev.slug, { openMobileDetail: false });
      } else if (event.key === "Enter" || event.key === " ") {
        event.preventDefault();
        if (selectedSlug) selectProject(selectedSlug, { openMobileDetail: true });
      }
    },
    [projects, selectProject, selectedSlug],
  );

  if (projects.length === 0) {
    return (
      <p className="font-brutal-mono m-0 leading-[1.6] tracking-[0.04em] uppercase">
        NO PROJECTS YET.
      </p>
    );
  }

  return (
    <div className="grid h-[min(70vh,720px)] overflow-hidden border-4 border-[var(--color-fg)] bg-[var(--color-bg)] shadow-[8px_8px_0_var(--color-fg)] md:grid-cols-[minmax(240px,38%)_minmax(0,1fr)] md:shadow-[12px_12px_0_var(--color-fg)]">
      <div
        className={`min-h-0 overflow-y-auto overscroll-contain md:border-r-4 md:border-[var(--color-fg)] ${
          mobileShowDetail ? "hidden md:block" : "block"
        }`}
      >
        <div
          role="listbox"
          id={listId}
          aria-label="Projects"
          tabIndex={0}
          onKeyDown={onListKeyDown}
          className="flex min-h-0 flex-col outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-fg)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--color-bg)]"
        >
          {projects.map((project) => {
            const selectedRow = project.slug === selectedSlug;
            return (
              <button
                key={project.slug}
                type="button"
                role="option"
                aria-selected={selectedRow}
                onClick={() => selectProject(project.slug)}
                className={`flex w-full flex-col items-start gap-2 border-0 border-b-4 border-[var(--color-fg)] px-4 py-4 text-left last:border-b-0 sm:px-5 ${
                  selectedRow
                    ? "bg-[var(--color-fg)] text-[var(--color-bg)]"
                    : "bg-[var(--color-bg)] text-[var(--color-fg)] hover:bg-[color-mix(in_srgb,var(--color-fg)_8%,var(--color-bg))]"
                }`}
              >
                <span className="font-brutal-mono text-lg font-black leading-[0.95] tracking-[0.03em] uppercase sm:text-xl">
                  {project.title}
                </span>
                <ProjectBadges project={project} />
              </button>
            );
          })}
        </div>
      </div>

      <div
        className={`min-h-0 overflow-y-auto overscroll-contain ${
          mobileShowDetail ? "block" : "hidden md:block"
        }`}
      >
        {selected ? (
          <ProjectDetail project={selected} onBack={backToList} />
        ) : null}
      </div>
    </div>
  );
}
