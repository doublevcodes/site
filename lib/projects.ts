import fs from "node:fs";
import path from "node:path";
import type { Project } from "@/lib/project-meta";

export type { Project } from "@/lib/project-meta";
export {
  formatPlacement,
  formatProjectType,
  getGithubOgImage,
  getPlacementClasses,
  getProjectTypeClasses,
} from "@/lib/project-meta";

/** Optional intro under the Projects page title. Hidden until set. */
export const PROJECTS_INTRO = "";

const PROJECTS_DIR = path.join(process.cwd(), "content", "projects");
const MANIFEST_FILE = path.join(PROJECTS_DIR, "manifest.json");

function normalizeStringArray(value: unknown): string[] | undefined {
  if (!Array.isArray(value)) return undefined;
  const items = value.filter((item): item is string => typeof item === "string");
  return items.length > 0 ? items : undefined;
}

function normalizeOptionalString(value: unknown): string | undefined {
  return typeof value === "string" && value.trim() !== "" ? value : undefined;
}

function normalizeProject(data: unknown): Project | null {
  if (!data || typeof data !== "object") return null;

  const project = data as Partial<Project>;
  if (
    typeof project.slug !== "string" ||
    typeof project.title !== "string" ||
    typeof project.description !== "string" ||
    (project.type !== "hackathon" &&
      project.type !== "startup" &&
      project.type !== "side-project" &&
      project.type !== "open-source" &&
      project.type !== "research")
  ) {
    return null;
  }

  return {
    slug: project.slug,
    title: project.title,
    description: project.description,
    type: project.type,
    placement:
      typeof project.placement === "number" && project.placement > 0
        ? project.placement
        : undefined,
    ogImage: normalizeOptionalString(project.ogImage),
    url: normalizeOptionalString(project.url),
    repo: normalizeOptionalString(project.repo),
    year: normalizeOptionalString(project.year),
    stack: normalizeStringArray(project.stack),
    what: normalizeOptionalString(project.what),
    built: normalizeOptionalString(project.built),
    outcome: normalizeOptionalString(project.outcome),
  };
}

export async function getAllProjects(): Promise<Project[]> {
  if (!fs.existsSync(PROJECTS_DIR)) return [];

  if (fs.existsSync(MANIFEST_FILE)) {
    const raw = fs.readFileSync(MANIFEST_FILE, "utf8");
    const parsed = JSON.parse(raw) as unknown;
    if (!Array.isArray(parsed)) return [];

    return parsed
      .map(normalizeProject)
      .filter((project): project is Project => project !== null);
  }

  const files = fs
    .readdirSync(PROJECTS_DIR)
    .filter((file) => file.endsWith(".json") && file !== "manifest.json");

  return files
    .map((file) => {
      const raw = fs.readFileSync(path.join(PROJECTS_DIR, file), "utf8");
      const parsed = JSON.parse(raw) as unknown;
      return normalizeProject(parsed);
    })
    .filter((project): project is Project => project !== null);
}

export async function getProjectBySlug(slug: string): Promise<Project | null> {
  const projects = await getAllProjects();
  return projects.find((project) => project.slug === slug) ?? null;
}
