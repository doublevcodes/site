# VIVAAN Brutalist Site

Next.js + Tailwind v4 site with a brutalist monochrome landing page, 3D CSS hero tilt, and routes for About and Projects.

## Run locally

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Build

```bash
npm run build
npm run start
```

## Content editing

Rewrite copy in these files. Empty optional fields stay hidden on the site.

### Home — `lib/home.ts`

- `HERO_META` — meta line before the rotating phrase (e.g. age and city)
- `HERO_PHRASES` — rotating phrases (keep each short enough for the slab)
- `SITE_DESCRIPTION` — site metadata description

### About — `lib/about.ts`

- `ABOUT_LEAD` — short paragraph in the portrait tilt slab
- `ABOUT_BODY` — longer bio paragraphs under the portrait (hidden while `[]`)
- `NOW` — `{ title, detail }` entries for current work (hidden while `[]`)
- `EDUCATION` — rows with `institution`, `period`, optional `qualification`, `subjects`, `details`
- `STACK` — tool / language chips

### Projects — `content/projects/manifest.json` and `lib/projects.ts`

`PROJECTS_INTRO` in `lib/projects.ts` is an optional sentence under the Projects page title.

Each project in `content/projects/manifest.json`:

- `slug` (string)
- `title` (string)
- `description` (string) — card blurb; rewrite freely
- `type` — `hackathon` | `startup` | `side-project` | `open-source` | `research`
- `placement` (optional number)
- `url` / `repo` / `ogImage` (optional strings)
- `year` (optional string) — shown on the detail page
- `stack` (optional string[]) — chips on the detail page
- `what` / `built` / `outcome` (optional strings) — writeup slabs on `/projects/[slug]`

Or place one JSON file per project in `content/projects/` instead of a manifest.
