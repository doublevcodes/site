/** Copy for the about page. Rewrite freely — empty optional sections stay hidden. */

/** Short line in the portrait tilt slab. Keep it one tight paragraph. */
export const ABOUT_LEAD =
  "Cambridge Engineering student, builder, rower. I've shipped software products and generated revenue with real users, pitched to judges and VCs at hackathons and am now organising a hardware hackathon of my own. Outside that, I'm building robotics hardware in stealth. Work ongoing.";
/**
 * Longer bio paragraphs under the portrait block.
 * Leave empty until you have the rewrite; the Bio slab stays hidden.
 */
export const ABOUT_BODY: string[] = [
  "I love building things. As my first venture, in 2026, I launched Gamma Prep, a full-stack ESAT and TMUA preparation platform and grew it to 378 users and £500+ in profit within two months, mostly through creator-led acquisition and a referral system. It's still live in maintenance — not actively worked on — but what I kept was knowing how to get real users, sell something, and decide when to stop pushing.",
  "Hackathons are where I build fastest. I've placed on the podium four times in under a year: 1st of 30 teams with a voice agent that makes restaurant phone bookings end to end, 2nd of 20 with a browser-automated tool that files UK rail delay repay claims, 3rd of 40 with a dual-agent adversarial system for spotting fraud in bank statements, and 3rd at Junction with Ukko, a buying agent. Next I'm planning a hardware hackathon of my own, built around putting intelligence on the device itself.",
  "Right now most of my spare time goes into robotics hardware I'm passionate about. It's early and slightly ridiculous, but if it works, you'll see it here first."
];

/** What you are working on now. Leave empty until filled. */
export type NowEntry = {
  title: string;
  detail: string;
};

export const NOW: NowEntry[] = [];

/** One row per school / programme. */
export type EducationEntry = {
  /** School, sixth form, university, bootcamp, etc. */
  institution: string;
  /** e.g. A Levels, IB, BSc Computer Science */
  qualification?: string;
  /** e.g. "2022 — present" or "2018 — 2023" */
  period: string;
  /** Optional subject chips (same style as Stack) */
  subjects?: string[];
  /** Optional: focus, awards, context — one short paragraph */
  details?: string;
};

export const EDUCATION: EducationEntry[] = [
  {
    institution: "Wilson's School, London",
    qualification: "A-Levels & GCSEs: all A*s and 9s",
    period: "2019 — 2026",
  },
  {
    institution: "Cambridge University, King's College",
    qualification: "Engineering (BA Hons)",
    period: "2026 — 2029",
  },
];

/** Tools, languages, and platforms — edit freely. Order is display order. */
export const STACK: string[] = [
  "Python",
  "TypeScript / JavaScript",
  "Agentic Systems",
  "ElevenLabs",
  "SolidWorks",
  "Fusion360",
  "3D Printing",
];
