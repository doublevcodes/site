import { Suspense } from "react";
import { MisregBackground } from "@/components/MisregBackground";
import { ProjectsBrowser } from "@/components/ProjectsBrowser";
import { PROJECTS_INTRO, getAllProjects } from "@/lib/projects";

const sectionBodyClass =
  "font-brutal-mono m-0 text-[0.95rem] leading-[1.65] tracking-[0.03em] sm:text-[1rem]";

export default async function ProjectsPage() {
  const projects = (await getAllProjects()).toReversed();

  return (
    <main className="relative min-h-screen overflow-x-clip px-[clamp(1rem,4vw,4rem)] pt-[clamp(5rem,9vw,7rem)] pb-[clamp(2rem,5vw,4rem)]">
      <MisregBackground />
      <section className="relative z-[1] mx-auto w-full max-w-[1320px]">
        <h1 className="font-display mb-4 mt-0 text-[clamp(3rem,10vw,7rem)] leading-[0.9] uppercase">
          Projects
        </h1>
        {PROJECTS_INTRO.trim() ? (
          <p className={`${sectionBodyClass} mb-6 max-w-[68ch]`}>{PROJECTS_INTRO}</p>
        ) : null}
        <Suspense
          fallback={
            <div className="h-[min(70vh,720px)] border-4 border-[var(--color-fg)] bg-[var(--color-bg)] shadow-[12px_12px_0_var(--color-fg)]" />
          }
        >
          <ProjectsBrowser projects={projects} />
        </Suspense>
      </section>
    </main>
  );
}
