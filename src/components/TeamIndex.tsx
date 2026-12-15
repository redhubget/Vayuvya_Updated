"use client";

import { ABOUT_DATA, type TeamMember } from "@/data/pages";

function LinkedInIcon() {
  return (
    <svg
      width="16"
      height="16"
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
    >
      <path d="M6.94 8.5H3.56V19.5H6.94V8.5ZM5.25 3.5C4.14 3.5 3.25 4.39 3.25 5.5C3.25 6.6 4.14 7.5 5.25 7.5C6.35 7.5 7.25 6.6 7.25 5.5C7.25 4.39 6.35 3.5 5.25 3.5ZM20.44 13.02C20.44 9.88 18.76 8.22 16.16 8.22C14.37 8.22 13.48 9.2 13.02 9.93V8.5H9.65C9.7 9.48 9.65 19.5 9.65 19.5H13.02V13.36C13.02 13.02 13.05 12.69 13.15 12.45C13.42 11.78 14.03 11.09 15.07 11.09C16.41 11.09 17.07 12.11 17.07 13.6V19.5H20.44V13.02Z" />
    </svg>
  );
}

function LinkedInAction({
  member,
  compact = false,
}: {
  member: TeamMember;
  compact?: boolean;
}) {
  const cls = `sf-learn-btn ${compact ? "sf-learn-btn--compact" : ""}`;

  if (member.linkedin) {
    return (
      <a
        href={member.linkedin}
        target="_blank"
        rel="noopener noreferrer"
        className={`${cls} cursor-target`}
        data-cursor-label="LinkedIn"
        style={{ gap: 8 }}
      >
        <LinkedInIcon />
        <span>LinkedIn</span>
      </a>
    );
  }

  return (
    <span
      className={`${cls} sf-learn-btn--muted`}
      aria-disabled="true"
      title="LinkedIn profile not yet linked"
      style={{ gap: 8 }}
    >
      <LinkedInIcon />
      <span>LinkedIn</span>
    </span>
  );
}

export function TeamIndex() {
  return (
    <>
      {/* Section 1: Leadership (3-column white-framed portrait cards on dark #08090b) */}
      <section id="team" className="sf-team-band">
        <div className="sf-team-container">
          <p className="eyebrow" style={{ textAlign: "center", marginBottom: 12 }}>
            People
          </p>
          <h2 className="sf-team-heading">Leadership &amp Directors</h2>
          <p className="sf-team-sub">{ABOUT_DATA.teamIntro}</p>

          <div className="sf-founders-grid">
            {ABOUT_DATA.leadership.map((member) => (
              <article key={member.name} className="sf-card sf-card--founder">
                <div className="sf-profile-card">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={member.photo}
                    alt={member.name}
                    className="sf-profile-card__img"
                    loading="lazy"
                  />
                  {member.linkedin && (
                    <div className="sf-profile-card__overlay">
                      <a
                        href={member.linkedin}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="sf-social-btn cursor-target"
                        data-cursor-label="LinkedIn"
                        aria-label={`${member.name} on LinkedIn`}
                      >
                        <LinkedInIcon />
                      </a>
                    </div>
                  )}
                </div>

                <h3 className="sf-card__name">{member.name}</h3>
                <p className="sf-card__role">{member.role}</p>

                <LinkedInAction member={member} />
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Section 2: Key Investors & Advisors (charcoal #1c1e22 container, 6-col row) */}
      <section className="sf-team-band sf-team-band--advisors">
        <div className="sf-advisors-panel">
          <h2 className="sf-team-heading">Key Investors &amp; Advisors</h2>

          <div className="sf-advisors-grid">
            {ABOUT_DATA.advisors.map((member) => (
              <article key={member.name} className="sf-card sf-card--advisor">
                <div className="sf-profile-card sf-profile-card--compact">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={member.photo}
                    alt={member.name}
                    className="sf-profile-card__img"
                    loading="lazy"
                  />
                  {member.linkedin && (
                    <div className="sf-profile-card__overlay">
                      <a
                        href={member.linkedin}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="sf-social-btn cursor-target"
                        data-cursor-label="LinkedIn"
                        aria-label={`${member.name} on LinkedIn`}
                      >
                        <LinkedInIcon />
                      </a>
                    </div>
                  )}
                </div>

                <h3 className="sf-card__name sf-card__name--compact">
                  {member.name}
                </h3>
                <p className="sf-card__role sf-card__role--compact">
                  {member.role}
                </p>

                <LinkedInAction member={member} compact />
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
