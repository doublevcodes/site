"use client";

import {
  Children,
  useEffect,
  useLayoutEffect,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from "react";

type AboutBioScrollerProps = {
  paragraphs: string[];
  bodyClassName: string;
  titleClassName: string;
  slabClassName: string;
  children?: ReactNode;
};

export function AboutBioScroller({
  paragraphs,
  bodyClassName,
  titleClassName,
  slabClassName,
  children,
}: AboutBioScrollerProps) {
  const trackRef = useRef<HTMLDivElement | null>(null);
  const columnRef = useRef<HTMLDivElement | null>(null);
  const bioRef = useRef<HTMLElement | null>(null);
  const lowerRefs = useRef<(HTMLDivElement | null)[]>([]);
  const measureRefs = useRef<(HTMLParagraphElement | null)[]>([]);
  const [activeIndex, setActiveIndex] = useState(0);
  const [focusedPanel, setFocusedPanel] = useState(0);
  const [reducedMotion, setReducedMotion] = useState(false);
  const [copyMinHeight, setCopyMinHeight] = useState<number | null>(null);
  const [panelOffsets, setPanelOffsets] = useState<number[]>([0]);
  const lowerPanels = useMemo(() => Children.toArray(children), [children]);
  const totalStages = paragraphs.length + lowerPanels.length;
  const lowerTransitions = Math.max(0, lowerPanels.length - 1);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const sync = () => setReducedMotion(mq.matches);
    sync();
    mq.addEventListener("change", sync);
    return () => mq.removeEventListener("change", sync);
  }, []);

  useLayoutEffect(() => {
    if (reducedMotion || paragraphs.length <= 1) {
      setCopyMinHeight(null);
      return;
    }

    const measure = () => {
      const tallest = Math.max(
        0,
        ...measureRefs.current.map((el) => el?.offsetHeight ?? 0),
      );
      setCopyMinHeight(tallest > 0 ? tallest : null);
    };

    measure();
    window.addEventListener("resize", measure);
    return () => window.removeEventListener("resize", measure);
  }, [bodyClassName, paragraphs, reducedMotion]);

  useLayoutEffect(() => {
    if (reducedMotion) return;

    const column = columnRef.current;
    if (!column) return;

    const measure = () => {
      const columnTop = column.getBoundingClientRect().top;
      const offsets = [
        bioRef.current,
        ...lowerRefs.current.slice(0, lowerPanels.length),
      ].map((el) =>
        el ? Math.max(0, el.getBoundingClientRect().top - columnTop) : 0,
      );
      setPanelOffsets(offsets);
    };

    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(column);
    return () => observer.disconnect();
  }, [copyMinHeight, lowerPanels.length, reducedMotion]);

  useEffect(() => {
    if (reducedMotion || totalStages <= 1) return;

    const track = trackRef.current;
    if (!track) return;

    const update = () => {
      const header =
        Number.parseFloat(
          getComputedStyle(document.documentElement).getPropertyValue(
            "--site-header-h",
          ),
        ) || 64;
      const stickyTop = header + 16;
      const trackTop = track.getBoundingClientRect().top + window.scrollY;
      const bioStageLength = Math.max(1, window.innerHeight * 0.25);
      const panelStageLength = Math.max(1, window.innerHeight * 0.55);
      const scrolled = Math.max(
        0,
        window.scrollY - (trackTop - stickyTop),
      );
      const bioDistance = paragraphs.length * bioStageLength;

      const nextParagraph = Math.min(
        paragraphs.length - 1,
        Math.floor(scrolled / bioStageLength),
      );
      const nextPanel =
        scrolled < bioDistance
          ? 0
          : Math.min(
              lowerPanels.length,
              1 + Math.floor((scrolled - bioDistance) / panelStageLength),
            );

      setActiveIndex((current) =>
        current === nextParagraph ? current : nextParagraph,
      );
      setFocusedPanel((current) =>
        current === nextPanel ? current : nextPanel,
      );
    };

    update();
    window.addEventListener("scroll", update, { passive: true });
    document.addEventListener("scroll", update, {
      passive: true,
      capture: true,
    });
    window.addEventListener("resize", update);
    return () => {
      window.removeEventListener("scroll", update);
      document.removeEventListener("scroll", update, { capture: true });
      window.removeEventListener("resize", update);
    };
  }, [lowerPanels.length, paragraphs.length, reducedMotion, totalStages]);

  if (paragraphs.length === 0) return <>{children}</>;

  if (reducedMotion || totalStages === 1) {
    return (
      <div className="flex w-full flex-col gap-[clamp(1.5rem,4vw,2.5rem)]">
        <section className={slabClassName} aria-labelledby="about-bio-heading">
          <h2 id="about-bio-heading" className={titleClassName}>
            Bio
          </h2>
          <div className="mt-6 flex flex-col gap-4 border-t-4 border-[var(--color-fg)] pt-8">
            {paragraphs.map((paragraph, index) => (
              <p key={index} className={`${bodyClassName} max-w-[68ch]`}>
                {paragraph}
              </p>
            ))}
          </div>
        </section>
        {lowerPanels}
      </div>
    );
  }

  const translateY = panelOffsets[focusedPanel] ?? 0;
  const stepLabel = `${String(activeIndex + 1).padStart(2, "0")} / ${String(paragraphs.length).padStart(2, "0")}`;

  return (
    <div
      ref={trackRef}
      className="relative w-full"
      style={{
        height: `calc(100vh + ${paragraphs.length * 25}vh + ${lowerTransitions * 55}vh)`,
      }}
    >
      <div
        className="sticky z-[2] h-[calc(100vh-var(--site-header-h)-1rem)] overflow-visible"
        style={{ top: "calc(var(--site-header-h) + 1rem)" }}
      >
        <div
          ref={columnRef}
          className="flex w-full flex-col gap-[clamp(1.5rem,4vw,2.5rem)] transition-transform duration-500 ease-out"
          style={{ transform: `translateY(-${translateY}px)` }}
        >
          <section
            ref={bioRef}
            className={`${slabClassName} about-bio-scroller-panel`}
            aria-labelledby="about-bio-heading"
          >
            <div className="flex items-end justify-between gap-4">
              <h2 id="about-bio-heading" className={titleClassName}>
                Bio
              </h2>
              <p
                className="font-brutal-mono m-0 shrink-0 text-[0.78rem] uppercase tracking-[0.1em] text-[color-mix(in_srgb,var(--color-fg)_70%,transparent)] sm:text-[0.82rem]"
                aria-live="polite"
              >
                {stepLabel}
              </p>
            </div>

            <div className="mt-6 border-t-4 border-[var(--color-fg)] pt-8">
              <div
                className="relative"
                style={copyMinHeight ? { minHeight: copyMinHeight } : undefined}
              >
                <div
                  className="pointer-events-none invisible absolute inset-x-0 top-0"
                  aria-hidden="true"
                >
                  {paragraphs.map((paragraph, index) => (
                    <p
                      key={`measure-${index}`}
                      ref={(el) => {
                        measureRefs.current[index] = el;
                      }}
                      className={`${bodyClassName} max-w-[68ch]`}
                    >
                      {paragraph}
                    </p>
                  ))}
                </div>

                {paragraphs.map((paragraph, index) => {
                  const isActive = index === activeIndex;
                  return (
                    <p
                      key={index}
                      className={`${bodyClassName} absolute inset-x-0 top-0 max-w-[68ch] transition-[opacity,transform] duration-300 ease-out ${
                        isActive
                          ? "translate-y-0 opacity-100"
                          : `pointer-events-none opacity-0 ${
                              index < activeIndex
                                ? "-translate-y-2"
                                : "translate-y-2"
                            }`
                      }`}
                      aria-hidden={!isActive}
                    >
                      {paragraph}
                    </p>
                  );
                })}
              </div>
            </div>
          </section>

          {lowerPanels.map((panel, index) => (
            <div
              key={index}
              ref={(el) => {
                lowerRefs.current[index] = el;
              }}
              className="w-full"
            >
              {panel}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
