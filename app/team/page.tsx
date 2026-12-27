import type { Metadata } from "next";
import Link from "next/link";
import { competitions, profile } from "../content";
import { LogoMark } from "../visuals";

export const metadata: Metadata = {
  title: `Thanks to the teams | ${profile.name}`,
  description: "The people behind the hackathon and competition results.",
};

export default function TeamPage() {
  return (
    <div className="page-shell">
      <header className="topbar">
        <div className="container topbar-inner">
          <Link className="topbar-name" href="/">
            {profile.name}
          </Link>
          <Link className="team-back" href="/">
            <span aria-hidden="true">← </span>Back to profile
          </Link>
        </div>
      </header>

      <main className="container team-page">
        <h1>Thanks to the teams</h1>
        <p className="team-intro">
          These results were team efforts. Thank you to everyone who built them with me.
        </p>

        {competitions.map((c) => {
          if (!c.team) return null;
          return (
            <section key={c.team.id} id={c.team.id} className="team-section">
              <div className="team-event">
                <div className="team-logos">
                  {c.logos.map((logo) => (
                    <LogoMark key={logo.alt} logo={logo} className="logo-row" />
                  ))}
                </div>
                <h2>{c.event}</h2>
                <p>{c.place}</p>
              </div>
              <ul className="team-members">
                {c.team.members.map((m, i) => (
                  <li key={i}>
                    {m.href ? (
                      <a href={m.href} target="_blank" rel="noopener noreferrer">
                        {m.name}
                        <span aria-hidden="true"> ↗</span>
                        <span className="sr-only"> (opens in a new tab)</span>
                      </a>
                    ) : (
                      <span>{m.name}</span>
                    )}
                    <p>{m.role}</p>
                  </li>
                ))}
              </ul>
            </section>
          );
        })}
      </main>
    </div>
  );
}
