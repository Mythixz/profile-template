/*
 * Text and logos for the pictures in the GitHub profile README.
 * After editing, run `npm run readme` to rebuild github-profile/assets/*.png.
 * Paths are relative to public/. Update the matching alt text in README.md too.
 */
export const banner = {
  headline: "Your Title + Second Title",
  name: "Your Name",
  location: "City, Country",
  background: "hero-skyline.webp",
};

/* Rows of 3. */
export const workedWith = [
  { logo: "logos/company-a.svg", title: "Your Role", note: "May 2026 – Present" },
  { logo: "logos/company-b.svg", title: "Your Role", note: "Client project" },
  { logo: "logos/company-c.svg", title: "Your Role", note: "Client project" },
  { logo: "logos/company-d.svg", title: "Your Role", note: "Internship" },
  { logo: "logos/company-e.svg", title: "Your Role", note: "Independent project" },
  /* No permission to show the logo? Use `text` instead. */
  { text: "Industry of client", title: "Your Role", note: "Client project" },
];

/* The first entry is shown large, the rest share one row. */
export const competitions = [
  { logos: ["logos/event-1.svg", "logos/event-2.svg"], title: "1st of 00 teams", note: "Your Best Hackathon" },
  { logos: ["logos/event-3.svg"], title: "Award Name", note: "Second · Team Lead" },
  { logos: ["logos/event-4.svg"], title: "Top 00", note: "Third · Team Lead" },
  { logos: ["logos/event-5.svg"], title: "Top 00 of 000", note: "Fourth · Developer" },
  { logos: ["logos/event-6.svg"], title: "Final round", note: "Selection program" },
];

/* 6 per row. Icons are in public/tech. */
export const techStack = [
  {
    group: "Data & AI",
    items: [["openai", "Azure OpenAI"], ["langchain", "LangChain"], ["langgraph", "LangGraph"], ["databricks", "Databricks"], ["neo4j", "Neo4j"], ["powerbi", "Power BI"]],
  },
  {
    group: "Backend",
    items: [["python", "Python"], ["fastapi", "FastAPI"], ["nestjs", "NestJS"], ["dotnet", "ASP.NET Core"], ["postgresql", "PostgreSQL"], ["prisma", "Prisma"]],
  },
  {
    group: "Frontend",
    items: [["typescript", "TypeScript"], ["react", "React"], ["nextjs", "Next.js"], ["angular", "Angular"], ["vue", "Vue"], ["tailwindcss", "Tailwind CSS"]],
  },
  {
    group: "Cloud & tools",
    items: [["azure", "Azure"], ["googlecloud", "Google Cloud"], ["docker", "Docker"], ["githubactions", "GitHub Actions"], ["firebase", "Firebase"], ["git", "Git"]],
  },
];

export const certifications = [
  { image: "certs/cert-1.svg", title: "Certificate name", note: "Issuer 1" },
  { image: "certs/cert-2.svg", title: "Certificate name", note: "Issuer 1" },
  { image: "certs/cert-3.svg", title: "Certificate name", note: "Issuer 2" },
  { image: "certs/cert-4.svg", title: "Certificate name", note: "Issuer 3" },
  { image: "certs/cert-5.svg", title: "Certificate name", note: "Issuer 3" },
];
