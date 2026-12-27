import type { Diagram, Logo } from "./content";

export function LogoMark({ logo, className = "" }: { logo: Logo; className?: string }) {
  const inner = (
    <span className={`logo-mark ${className}`}>
      <img src={logo.src} alt={logo.alt} />
      {logo.label && <span className="logo-label">{logo.label}</span>}
    </span>
  );

  if (logo.needsTile) {
    return <span className="logo-tile">{inner}</span>;
  }

  return inner;
}

export const TECH_ICONS: Record<string, { src: string; alt: string }> = {
  Python: { src: "/tech/python.svg", alt: "Python" },
  TypeScript: { src: "/tech/typescript.svg", alt: "TypeScript" },
  React: { src: "/tech/react.svg", alt: "React" },
  "Next.js": { src: "/tech/nextjs.svg", alt: "Next.js" },
  FastAPI: { src: "/tech/fastapi.svg", alt: "FastAPI" },
  Azure: { src: "/tech/azure.svg", alt: "Azure" },
  "Azure OpenAI": { src: "/tech/openai.svg", alt: "Azure OpenAI" },
  LangChain: { src: "/tech/langchain.svg", alt: "LangChain" },
  LangGraph: { src: "/tech/langgraph.svg", alt: "LangGraph" },
  PostgreSQL: { src: "/tech/postgresql.svg", alt: "PostgreSQL" },
  Docker: { src: "/tech/docker.svg", alt: "Docker" },
  Databricks: { src: "/tech/databricks.svg", alt: "Databricks" },
  "Power BI": { src: "/tech/powerbi.svg", alt: "Power BI" },
  Neo4j: { src: "/tech/neo4j.svg", alt: "Neo4j" },
  NestJS: { src: "/tech/nestjs.svg", alt: "NestJS" },
  Angular: { src: "/tech/angular.svg", alt: "Angular" },
  Vue: { src: "/tech/vue.svg", alt: "Vue" },
  "Tailwind CSS": { src: "/tech/tailwindcss.svg", alt: "Tailwind CSS" },
  Prisma: { src: "/tech/prisma.svg", alt: "Prisma" },
  "ASP.NET Core": { src: "/tech/dotnet.svg", alt: "ASP.NET Core" },
  Firebase: { src: "/tech/firebase.svg", alt: "Firebase" },
  "Google Cloud": { src: "/tech/googlecloud.svg", alt: "Google Cloud" },
  "GitHub Actions": { src: "/tech/githubactions.svg", alt: "GitHub Actions" },
  Git: { src: "/tech/git.svg", alt: "Git" },
};

export function ArchitectureDiagram({ project, spec }: { project: string; spec?: Diagram }) {
  if (!spec) return null;

  return (
    <figure
      className={`arch-diagram ${spec.mode === "parts" ? "arch-diagram-parts" : ""}`}
      aria-label={`${project} ${spec.caption.toLowerCase()}`}
    >
      <figcaption className="arch-caption">{spec.caption}</figcaption>
      {spec.mode === "flow" ? (
        <div className="arch-flow">
          {spec.items.map((step, i) => (
            <div key={step.label} className="arch-step-wrap">
              <div className={`arch-node ${step.accent ? "arch-node-accent" : ""}`}>
                <span className="arch-node-title">{step.label}</span>
                <span className="arch-node-detail">{step.detail}</span>
              </div>
              {i < spec.items.length - 1 && (
                <svg
                  className="arch-arrow"
                  width="20"
                  height="16"
                  viewBox="0 0 20 16"
                  fill="none"
                  aria-hidden="true"
                >
                  <path
                    d="M1 8H17M17 8L12 3M17 8L12 13"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              )}
            </div>
          ))}
        </div>
      ) : (
        <ul className="arch-parts">
          {spec.items.map((part) => (
            <li
              key={part.label}
              className={`arch-node ${part.accent ? "arch-node-accent" : ""}`}
            >
              <span className="arch-node-title">{part.label}</span>
              <span className="arch-node-detail">{part.detail}</span>
            </li>
          ))}
        </ul>
      )}
      {spec.note && <p className="arch-note">{spec.note}</p>}
    </figure>
  );
}

export function ContactIcon({ name }: { name: "github" | "linkedin" | "email" }) {
  if (name === "email") {
    return (
      <svg className="contact-icon" viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <rect x="2.5" y="4.5" width="19" height="15" rx="2" stroke="currentColor" strokeWidth="2" />
        <path
          d="M3 6.5l9 6.5 9-6.5"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    );
  }
  if (name === "linkedin") {
    return (
      <svg
        className="contact-icon contact-icon-linkedin"
        viewBox="0 0 24 24"
        fill="currentColor"
        aria-hidden="true"
      >
        {/* Fills the "in" cut-out when the icon is shown in brand color. */}
        <rect className="contact-icon-cutout" x="2" y="2" width="20" height="20" fill="none" />
        <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 0 1-2.063-2.065 2.064 2.064 0 1 1 2.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
      </svg>
    );
  }
  return (
    <svg className="contact-icon" viewBox="0 0 16 16" fill="currentColor" aria-hidden="true">
      <path d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27.68 0 1.36.09 2 .27 1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.013 8.013 0 0 0 16 8c0-4.42-3.58-8-8-8z" />
    </svg>
  );
}
