/*
 * Edit this file to make the site yours. Everything shown on the page is here.
 * Images live in public/. Use only facts you can back up, and get permission
 * before showing a client's name or logo.
 */

export type Logo = {
  src: string;
  alt: string;
  /* Name shown as text beside the symbol. */
  label?: string;
  /* White tile behind the logo, for logos that are unreadable on black. */
  needsTile?: boolean;
};

export const site = {
  description: "One or two sentences about what you do. Shown in search results and link previews.",
  /* Set to true when the site is ready to appear in search engines. */
  indexable: false,
};

export const profile = {
  name: "Your Name",
  role: "Your Job Title",
  headline: "Your Title + Second Title",
  photo: "/me.svg",
  /* **Text** is shown in bold. */
  summary:
    "Your role and working style in one sentence, from **first step** to last. Built a product for a client, used by **00+ people**, that cut a daily task from **00 minutes to 0**. Took a manual process from **0 hours to real time** across 0 sites. Delivered 00+ projects with **00+ repeat clients** and won **a competition result**.",
  location: "City, Country",
  languages: "English (professional) · Thai (native)",
  education: {
    degree: "B.Sc. Your Degree",
    school: "Your University (ABC)",
    short: "ABC, 2026",
    period: "May 2022 – May 2026",
    gpa: "GPA: 0.0/4.0",
    logo: { src: "/logos/university.svg", alt: "Your University" } as Logo,
  },
  email: "you@example.com",
  links: [
    { icon: "linkedin", name: "LinkedIn", label: "linkedin.com/in/your-name", href: "https://www.linkedin.com/" },
    { icon: "github", name: "GitHub", label: "github.com/your-name", href: "https://github.com/" },
  ],
} as const;

/* Countdown under the contact links. Set to null to hide it. Change both date fields together. */
export const launch: { title: string; date: string; dateLabel: string } | null = {
  title: "Your upcoming project",
  date: "2027-12-31T00:00:00+07:00",
  dateLabel: "31 Dec 2027",
};

/* Works best with 3 to 5 organizations. */
export const organizations: { logo: Logo; role: string; note: string }[] = [
  { logo: { src: "/logos/company-a.svg", alt: "Company A" }, role: "Your Role", note: "May 2026 – Present" },
  { logo: { src: "/logos/company-b.svg", alt: "Company B" }, role: "Your Role", note: "Client project" },
  { logo: { src: "/logos/company-c.svg", alt: "Company C" }, role: "Your Role", note: "Client project" },
  { logo: { src: "/logos/company-d.svg", alt: "Company D" }, role: "Your Role", note: "Internship" },
  { logo: { src: "/logos/company-e.svg", alt: "Company E" }, role: "Your Role", note: "Independent project" },
];

/* Freelance strip. Set to null to hide it. */
export const freelance: {
  name: string;
  logo: Logo;
  profileUrl: string;
  items: { value: string; label: string; star?: boolean }[];
} | null = {
  name: "Marketplace",
  logo: { src: "/logos/marketplace.svg", alt: "", label: "Marketplace" },
  profileUrl: "https://example.com/",
  items: [
    { value: "0+", label: "years of experience" },
    { value: "00+", label: "freelance projects" },
    { value: "00+", label: "repeat clients" },
    { value: "0.0/5", label: "from 00 reviews", star: true },
  ],
};

export type Teammate = { name: string; role: string; href?: string };

const SAMPLE_TEAM: Teammate[] = [
  { name: "Teammate name", role: "Role", href: "https://www.linkedin.com/" },
  { name: "Teammate name", role: "Role", href: "https://www.linkedin.com/" },
  { name: "Teammate name", role: "Role" },
];

/*
 * The entry with two logos is shown larger. `team` adds a credits link to /team;
 * ask teammates before publishing their names.
 */
export const competitions: {
  place: string;
  event: string;
  logos: Logo[];
  role?: string;
  team?: { id: string; members: Teammate[] };
}[] = [
  {
    place: "1st of 00 teams",
    event: "Your Best Hackathon",
    logos: [
      { src: "/logos/event-1.svg", alt: "Event 1" },
      { src: "/logos/event-2.svg", alt: "Event 2" },
    ],
    team: { id: "best-hackathon", members: SAMPLE_TEAM },
  },
  {
    place: "Award Name",
    event: "Second Hackathon",
    logos: [{ src: "/logos/event-3.svg", alt: "Event 3" }],
    role: "Team Lead",
    team: { id: "second-hackathon", members: SAMPLE_TEAM },
  },
  {
    place: "Top 00",
    event: "Third Hackathon",
    logos: [{ src: "/logos/event-4.svg", alt: "Event 4" }],
    role: "Team Lead",
    team: { id: "third-hackathon", members: SAMPLE_TEAM },
  },
  {
    place: "Top 00 of 000",
    event: "Fourth Hackathon",
    logos: [{ src: "/logos/event-5.svg", alt: "Event 5" }],
    role: "Developer",
    team: { id: "fourth-hackathon", members: SAMPLE_TEAM },
  },
  {
    place: "Final round",
    event: "Selection program",
    logos: [{ src: "/logos/event-6.svg", alt: "Event 6" }],
  },
];

export const certifications: {
  issuer: Logo;
  items: { image: string; name: string; kind: string }[];
}[] = [
  {
    issuer: { src: "/logos/issuer-1.svg", alt: "Issuer 1" },
    items: [
      { image: "/certs/cert-1.svg", name: "Certificate name", kind: "Academy" },
      { image: "/certs/cert-2.svg", name: "Certificate name", kind: "Academy" },
    ],
  },
  {
    issuer: { src: "/logos/issuer-2.svg", alt: "Issuer 2" },
    items: [{ image: "/certs/cert-3.svg", name: "Certificate name", kind: "Certificate" }],
  },
  {
    issuer: { src: "/logos/issuer-3.svg", alt: "Issuer 3" },
    items: [
      { image: "/certs/cert-4.svg", name: "Certificate name", kind: "Badge" },
      { image: "/certs/cert-5.svg", name: "Certificate name", kind: "Badge" },
    ],
  },
];

export const impact = [
  { value: "00 → 0 min", label: "a task you made faster" },
  { value: "00+", label: "people using your work" },
  { value: "0 sites", label: "scale of the system" },
];

export type Diagram = {
  caption: string;
  /* "flow" draws arrows between items; "parts" lists them side by side. */
  mode: "flow" | "parts";
  items: { label: string; detail: string; accent?: boolean }[];
  note?: string;
};

/* The first project is shown larger. `diagram` is optional. Separate `focus` with " · ". */
export const work: {
  project: string;
  context: string;
  result: string;
  focus: string;
  diagram?: Diagram;
}[] = [
  {
    project: "Your Lead Project",
    context: "Client type · Company A",
    result:
      "What you built, who uses it, and the result in numbers. Keep it to two or three sentences and lead with the outcome.",
    focus: "Python · FastAPI · React · Power BI",
    diagram: {
      caption: "Data flow",
      mode: "flow",
      items: [
        { label: "Data source", detail: "Input" },
        { label: "Your service", detail: "What it does", accent: true },
        { label: "User interface", detail: "Who uses it" },
      ],
      note: "One detail that shows how you kept quality high",
    },
  },
  {
    project: "Second Project",
    context: "Company D · Jun 2025 – May 2026",
    result: "Your responsibility from start to finish, and what changed for the people who use it.",
    focus: "Next.js · PostgreSQL · Docker",
    diagram: {
      caption: "Data flow",
      mode: "flow",
      items: [
        { label: "Sources", detail: "0 sites" },
        { label: "Processing", detail: "Before → after", accent: true },
        { label: "Alerts", detail: "What it replaces" },
      ],
    },
  },
  {
    project: "Third Project",
    context: "Thesis · 2025 – 2026",
    result: "The problem, your role in the team, and any award or publication.",
    focus: "LangChain · Neo4j · CI/CD",
    diagram: {
      caption: "Platform components",
      mode: "parts",
      items: [
        { label: "Component one", detail: "Purpose" },
        { label: "Component two", detail: "Purpose", accent: true },
        { label: "Component three", detail: "Purpose" },
      ],
    },
  },
  {
    project: "Fourth Project",
    context: "Hackathon · 2025",
    result: "What you made in a short time and how far it went.",
    focus: "LangGraph · TypeScript",
  },
  {
    project: "Fifth Project",
    context: "Freelance · 2024 – 2026",
    result: "What the client needed and what they got.",
    focus: "Next.js · NestJS · PostgreSQL",
  },
];

export const experience: {
  role: string;
  org: string;
  period: string;
  logo?: Logo;
  summary?: string;
  bullets: string[];
}[] = [
  {
    role: "Your Role",
    org: "Company A",
    period: "May 2026 – Present",
    logo: { src: "/logos/company-a.svg", alt: "Company A" },
    summary: "One line about the company and your area.",
    bullets: [
      "Result first: what improved, by how much, and how you did it (tools).",
      "A problem you prevented or a quality rule you introduced.",
      "Who you worked with and what you unblocked.",
    ],
  },
  {
    role: "Your Internship Role",
    org: "Company D",
    period: "Jun 2025 – May 2026",
    logo: { src: "/logos/company-d.svg", alt: "Company D" },
    bullets: ["What you owned, from scoping to handover.", "The measurable change you made."],
  },
  {
    role: "Freelance Developer",
    org: "Independent",
    period: "2024 – 2026",
    logo: { src: "/logos/marketplace.svg", alt: "", label: "Marketplace" },
    bullets: ["Number of projects, repeat clients and rating.", "Your best client result."],
  },
];

/* Items with an icon in TECH_ICONS (app/visuals.tsx) show it automatically. */
export const skills = [
  { group: "AI & Data", items: ["LLM", "RAG", "LangChain", "LangGraph", "Azure OpenAI", "Databricks", "Power BI"] },
  { group: "Languages & Frameworks", items: ["Python", "TypeScript", "SQL", "FastAPI", "React", "Next.js"] },
  { group: "Cloud & Tools", items: ["Azure", "Google Cloud", "Docker", "GitHub Actions", "PostgreSQL", "Git"] },
  { group: "Working with people", items: ["Requirements Gathering", "Solution Design", "Presentations"] },
];

export const community: { logo: Logo; items: { role: string; org: string; years: string }[] } = {
  logo: { src: "/logos/community.svg", alt: "Community" },
  items: [
    { role: "Co-Lead", org: "Your Club, Your University", years: "2025–2026" },
    { role: "Core Team", org: "Another Community", years: "2025–2026" },
  ],
};
