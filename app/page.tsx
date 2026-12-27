import Link from "next/link";
import type { CSSProperties } from "react";
import {
  certifications,
  community,
  competitions,
  experience,
  freelance,
  impact,
  launch,
  organizations,
  profile,
  skills,
  work,
} from "./content";
import { Countdown } from "./countdown";
import { ArchitectureDiagram, ContactIcon, LogoMark, TECH_ICONS } from "./visuals";

const NAV_ITEMS = [
  { label: "Work", href: "#work" },
  { label: "Experience", href: "#experience" },
  { label: "Skills", href: "#skills" },
  { label: "Education", href: "#education" },
];

export default function Home() {
  const featuredWork = work[0];
  const secondaryWork = work.slice(1);

  return (
    <div className="page-shell">
      <header className="topbar">
        <div className="container topbar-inner">
          <a className="topbar-name" href="#top">
            {profile.name}
          </a>
          <nav className="topbar-nav" aria-label="Sections">
            {NAV_ITEMS.map((n) => (
              <a key={n.href} href={n.href}>
                {n.label}
              </a>
            ))}
          </nav>
          <div className="topbar-contact">
            {profile.links.map((l) => (
              <a
                key={l.href}
                href={l.href}
                aria-label={l.name}
                title={l.name}
                target="_blank"
                rel="noopener noreferrer"
              >
                <ContactIcon name={l.icon} />
              </a>
            ))}
            <a href={`mailto:${profile.email}`} aria-label="Email" title="Email">
              <ContactIcon name="email" />
            </a>
          </div>
        </div>
      </header>

      <main id="content">
        <div className="hero-band">
          <section className="container hero" aria-labelledby="hero-name">
            <div className="hero-copy">
              <p className="hero-headline">{profile.headline}</p>
              <h1 id="hero-name">{profile.name}</h1>
              <p className="summary">
                {profile.summary
                  .split("**")
                  .map((part, i) => (i % 2 ? <strong key={i}>{part}</strong> : part))}
              </p>
              <div className="actions">
                <a className="cta" href={`mailto:${profile.email}`}>
                  <ContactIcon name="email" />
                  {profile.email}
                </a>
                <div className="hero-links">
                  {profile.links.map((l) => (
                    <a
                      key={l.href}
                      className="hero-text-link"
                      href={l.href}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <ContactIcon name={l.icon} />
                      {l.label}
                    </a>
                  ))}
                </div>
              </div>
              {launch && <Countdown {...launch} />}
            </div>

            <aside className="hero-portrait" aria-label="Profile portrait and summary">
              <img src={profile.photo} alt={profile.name} width={260} height={260} />
              <div className="portrait-meta">
                <p className="portrait-role">{profile.role}</p>
                <p className="portrait-sub">{profile.location}</p>
                <p className="portrait-sub">{profile.languages}</p>
                <div className="portrait-edu">
                  <img src={profile.education.logo.src} alt={profile.education.logo.alt} />
                  <p>
                    {profile.education.degree}
                    <span>{profile.education.short}</span>
                  </p>
                </div>
              </div>
            </aside>
          </section>
        </div>

        <section className="brand-band" aria-label="Organizations and competitions">
          <div className="container brand-band-rows">
            <div className="brand-row-block">
              <h2 className="brand-heading">Organizations worked with</h2>
              <ul
                className="brand-row-list"
                data-count={organizations.length}
                style={{ "--logo-cols": organizations.length } as CSSProperties}
              >
                {organizations.map((o) => (
                  <li key={o.logo.alt} className="brand-cell org-cell">
                    <div className="org-logo">
                      <LogoMark logo={o.logo} className="logo-row" />
                    </div>
                    <div>
                      <p className="org-role">{o.role}</p>
                      <p className="org-note">{o.note}</p>
                    </div>
                  </li>
                ))}
              </ul>
              {freelance && (
                <div className="freelance-strip">
                  <a href={freelance.profileUrl} target="_blank" rel="noopener noreferrer">
                    <LogoMark logo={freelance.logo} className="freelance-logo" />
                    <span className="sr-only"> profile (opens in a new tab)</span>
                  </a>
                  <ul>
                    {freelance.items.map((i) => (
                      <li key={i.label}>
                        {i.star ? (
                          <a
                            className="review-link"
                            href={freelance.profileUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                          >
                            <span className="star" aria-hidden="true">
                              ★
                            </span>
                            <b>{i.value}</b> <span className="link-label">{i.label}</span>
                            <span aria-hidden="true"> ↗</span>
                            <span className="sr-only"> on {freelance.name} (opens in a new tab)</span>
                          </a>
                        ) : (
                          <>
                            <b>{i.value}</b> {i.label}
                          </>
                        )}
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>

            {competitions.length > 0 && (
              <div className="brand-row-block">
                <h2 className="brand-heading">Competed at</h2>
                <ul className="brand-row-list result-row">
                  {competitions.map((c) => (
                    <li
                      key={c.event}
                      className={`brand-cell result-cell ${c.logos.length > 1 ? "result-cell-joint" : ""}`}
                    >
                      <div className="result-logos">
                        {c.logos.map((logo) => (
                          <LogoMark key={logo.alt} logo={logo} className="logo-row" />
                        ))}
                      </div>
                      <div>
                        <p className="result-place">{c.place}</p>
                        {c.role && <p className="result-role">{c.role}</p>}
                        <p className="result-event">{c.event}</p>
                        {c.team && (
                          <Link className="team-link" href={`/team#${c.team.id}`}>
                            <span className="link-label">Thanks to the team</span>
                            <span aria-hidden="true"> ↗</span>
                            <span className="sr-only">, {c.event}</span>
                          </Link>
                        )}
                      </div>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {certifications.length > 0 && (
              <div className="brand-row-block">
                <h2 className="brand-heading">Certifications &amp; badges</h2>
                <ul className="cert-groups">
                  {certifications.map(({ issuer, items }) => (
                    <li
                      key={issuer.src}
                      className="cert-group"
                      style={{ "--certs": items.length } as CSSProperties}
                    >
                      <LogoMark logo={issuer} className="issuer-logo" />
                      <ul className="cert-items">
                        {items.map((c) => (
                          <li key={c.image} className="cert-cell">
                            <div className="cert-image">
                              <img src={c.image} alt={`${c.name} badge`} />
                            </div>
                            <div>
                              <p className="cert-name">{c.name}</p>
                              <p className="result-event">{c.kind}</p>
                            </div>
                          </li>
                        ))}
                      </ul>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        </section>

        <section className="impact-section" aria-label="Key outcomes">
          <ul className="container impact-grid">
            {impact.map((i) => (
              <li key={i.label} className="impact-item">
                <b>{i.value}</b>
                <span>{i.label}</span>
              </li>
            ))}
          </ul>
        </section>

        <section id="work" className="container section work" aria-labelledby="work-heading">
          <div className="section-header">
            <span className="section-index">01</span>
            <h2 id="work-heading">Selected Work</h2>
          </div>

          {featuredWork && (
            <article className="work-featured" aria-labelledby="featured-work-title">
              <div className="work-featured-copy">
                <div className="work-featured-meta">
                  <span className="work-num">01</span>
                  <span className="featured-tag">Lead project</span>
                  <span className="proj-ctx">{featuredWork.context}</span>
                </div>
                <h3 id="featured-work-title" className="proj-name proj-name-featured">
                  {featuredWork.project}
                </h3>
                <p className="proj-result proj-result-featured">{featuredWork.result}</p>
                <ul className="proj-tech-list" aria-label={`${featuredWork.project} focus`}>
                  {featuredWork.focus.split(" · ").map((token) => {
                    const icon = TECH_ICONS[token];
                    return (
                      <li key={token} className="tech-chip">
                        {icon && (
                          <img
                            src={icon.src}
                            alt=""
                            aria-hidden="true"
                            width={16}
                            height={16}
                          />
                        )}
                        <span>{token}</span>
                      </li>
                    );
                  })}
                </ul>
              </div>

              <div className="work-featured-visual">
                <ArchitectureDiagram project={featuredWork.project} spec={featuredWork.diagram} />
              </div>
            </article>
          )}

          <ol className="work-secondary-grid" start={2}>
            {secondaryWork.map((w, idx) => {
              const focusTokens = w.focus.split(" · ");
              return (
                <li key={w.project} className="work-secondary-item">
                  <div className="work-title-row">
                    <span className="work-num">{String(idx + 2).padStart(2, "0")}</span>
                    <div>
                      <h3 className="proj-name">{w.project}</h3>
                      <p className="proj-ctx">{w.context}</p>
                    </div>
                  </div>
                  <p className="proj-result">{w.result}</p>
                  <ArchitectureDiagram project={w.project} spec={w.diagram} />
                  <ul className="proj-tech-list" aria-label={`${w.project} focus`}>
                    {focusTokens.map((token) => {
                      const icon = TECH_ICONS[token];
                      return (
                        <li key={token} className="tech-chip">
                          {icon && (
                            <img
                              src={icon.src}
                              alt=""
                              aria-hidden="true"
                              width={16}
                              height={16}
                            />
                          )}
                          <span>{token}</span>
                        </li>
                      );
                    })}
                  </ul>
                </li>
              );
            })}
          </ol>
        </section>

        <section id="experience" className="container section experience" aria-labelledby="exp-heading">
          <div className="section-header">
            <span className="section-index">02</span>
            <h2 id="exp-heading">Experience</h2>
          </div>
          <ol className="exp-list">
            {experience.map((e) => {
              const { logo } = e;
              return (
                <li key={`${e.org}-${e.period}`} className="exp-item">
                  <div className="exp-aside">
                    {logo && (
                      <div className="exp-logo-wrap">
                        <LogoMark logo={logo} className="logo-large" />
                      </div>
                    )}
                    <p className="exp-period">{e.period}</p>
                    <p className="exp-org">{e.org}</p>
                  </div>
                  <div className="exp-body">
                    <h3 className="exp-role">{e.role}</h3>
                    {e.summary && <p className="exp-summary">{e.summary}</p>}
                    <ul className="exp-bullets">
                      {e.bullets.map((b) => (
                        <li key={b}>{b}</li>
                      ))}
                    </ul>
                  </div>
                </li>
              );
            })}
          </ol>
        </section>

        <section id="skills" className="container section skills" aria-labelledby="skills-heading">
          <div className="section-header">
            <span className="section-index">03</span>
            <h2 id="skills-heading">Skills</h2>
          </div>
          <div className="skill-rows">
            {skills.map((s) => (
              <div key={s.group} className="skill-row">
                <h3>{s.group}</h3>
                <ul className="skill-tags">
                  {s.items.map((item) => {
                    const icon = TECH_ICONS[item];
                    return (
                      <li key={item} className="tech-chip">
                        {icon && (
                          <img
                            src={icon.src}
                            alt=""
                            aria-hidden="true"
                            width={16}
                            height={16}
                          />
                        )}
                        <span>{item}</span>
                      </li>
                    );
                  })}
                </ul>
              </div>
            ))}
          </div>
        </section>

        <section id="education" className="container section credentials" aria-labelledby="credentials-heading">
          <div className="section-header">
            <span className="section-index">04</span>
            <h2 id="credentials-heading">Education &amp; Community</h2>
          </div>

          <div className="cred-layout">
            <div className="cred-section">
              <h3>Studied at</h3>
              <div className="cred-with-logo">
                <div className="cred-logo-slot">
                  <LogoMark
                    logo={profile.education.logo}
                    className="logo-large"
                  />
                </div>
                <div>
                  <p className="edu-degree">{profile.education.degree}</p>
                  <p className="muted">{profile.education.school}</p>
                  <p className="mono-meta">
                    {profile.education.period} · {profile.education.gpa}
                  </p>
                </div>
              </div>
            </div>

            <div className="cred-section">
              <h3>Community</h3>
              <div className="cred-with-logo">
                <div className="cred-logo-slot">
                  <LogoMark
                    logo={community.logo}
                    className="logo-large"
                  />
                </div>
                <ul className="plain-list">
                  {community.items.map((c) => (
                    <li key={c.org}>
                      <b>{c.role}</b>{" "}
                      <span>
                        {c.org} · {c.years}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </section>

        <footer className="container site-footer">
          <p className="footer-name">{profile.name}</p>
          <div className="footer-links">
            <a href={`mailto:${profile.email}`}>{profile.email}</a>
            {profile.links.map((l) => (
              <a key={l.href} href={l.href} target="_blank" rel="noopener noreferrer">
                {l.label}
              </a>
            ))}
          </div>
        </footer>
      </main>
    </div>
  );
}
