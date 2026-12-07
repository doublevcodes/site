/** Client-safe project types and display helpers (no Node/fs). */

export type Project = {
  slug: string;
  title: string;
  /** Short card blurb — one or two sentences. Rewrite freely. */
  description: string;
  type: "hackathon" | "startup" | "side-project" | "open-source" | "research";
  placement?: number;
  ogImage?: string;
  url?: string;
  repo?: string;
  /** Optional year shown on the detail page (e.g. "2025"). */
  year?: string;
  /** Optional stack chips on the detail page. */
  stack?: string[];
  /** Detail writeup: what the project is. Hidden until set. */
  what?: string;
  /** Detail writeup: what you built. Hidden until set. */
  built?: string;
  /** Detail writeup: outcome / result. Hidden until set. */
  outcome?: string;
};

export function formatProjectType(type: Project["type"]): string {
  if (type === "side-project") return "SIDE PROJECT";
  if (type === "open-source") return "OPEN SOURCE";
  return type.toUpperCase();
}

export function getProjectTypeClasses(type: Project["type"]): string {
  if (type === "hackathon") return "border-violet-300 bg-violet-600 text-white";
  if (type === "startup") return "border-sky-300 bg-sky-600 text-white";
  if (type === "side-project") return "border-amber-300 bg-amber-500 text-black";
  if (type === "open-source") return "border-emerald-300 bg-emerald-600 text-white";
  return "border-fuchsia-300 bg-fuchsia-600 text-white";
}

export function formatPlacement(placement: number): string {
  const mod100 = placement % 100;
  const mod10 = placement % 10;
  const suffix =
    mod10 === 1 && mod100 !== 11
      ? "ST"
      : mod10 === 2 && mod100 !== 12
        ? "ND"
        : mod10 === 3 && mod100 !== 13
          ? "RD"
          : "TH";
  return `${placement}${suffix} PLACE`;
}

export function getPlacementClasses(placement: number): string {
  if (placement === 1) return "border-yellow-200 bg-yellow-400 text-black";
  if (placement === 2) return "border-slate-200 bg-slate-300 text-black";
  if (placement === 3) return "border-orange-300 bg-orange-600 text-white";
  return "border-[var(--color-fg)] bg-[var(--color-bg)] text-[var(--color-fg)]";
}

export function getGithubOgImage(repoUrl?: string, fallback?: string) {
  if (fallback) return fallback;
  if (!repoUrl) return undefined;

  try {
    const parsed = new URL(repoUrl);
    if (parsed.hostname !== "github.com") return undefined;

    const [owner, repo] = parsed.pathname.split("/").filter(Boolean);
    if (!owner || !repo) return undefined;

    return `https://opengraph.githubassets.com/1/${owner}/${repo}`;
  } catch {
    return undefined;
  }
}
