import { Fragment, useMemo, useState } from 'react';
import {
  SanitizedConfig,
  SanitizedPublication,
} from '../../interfaces/sanitized-config';
import '../../assets/homepage.css';

type Point = [number, number];

/**
 * Builds a circular dendrogram around the photo: 10 branches, each splitting
 * into 2–3 sub-branches, each ending in 2–3 leaves evenly spaced on one circle.
 */
const buildDendrogram = (): { d: string; leaves: Point[] } => {
  const c = 180;
  const [r0, r1, r2, r3] = [100, 122, 144, 166];
  const at = (r: number, deg: number): Point => [
    c + r * Math.cos((deg * Math.PI) / 180),
    c + r * Math.sin((deg * Math.PI) / 180),
  ];
  const f = ([x, y]: Point) => `${x.toFixed(1)} ${y.toFixed(1)}`;
  const arc = (r: number, a: number, b: number) =>
    `M${f(at(r, a))}A${r} ${r} 0 0 1 ${f(at(r, b))}`;
  const line = (ra: number, rb: number, a: number) =>
    `M${f(at(ra, a))}L${f(at(rb, a))}`;

  const structure: number[][] = [];
  let k = 0;
  for (let i = 0; i < 10; i++) {
    const kids: number[] = [];
    for (let j = 0; j < (i % 2 === 0 ? 3 : 2); j++) {
      kids.push(k % 2 === 0 ? 3 : 2);
      k++;
    }
    structure.push(kids);
  }
  const total = structure.flat().reduce((sum, n) => sum + n, 0);
  const step = 360 / total;
  const mean = (xs: number[]) => xs.reduce((s, x) => s + x, 0) / xs.length;

  const parts: string[] = [];
  const leaves: Point[] = [];
  let idx = 0;
  for (const kids of structure) {
    const subAngles: number[] = [];
    for (const n of kids) {
      const leafAngles: number[] = [];
      for (let t = 0; t < n; t++) {
        leafAngles.push(-90 + (idx + t + 0.5) * step);
      }
      idx += n;
      for (const a of leafAngles) {
        parts.push(line(r2, r3, a));
        leaves.push(at(r3, a));
      }
      parts.push(arc(r2, leafAngles[0], leafAngles[leafAngles.length - 1]));
      const a2 = mean(leafAngles);
      subAngles.push(a2);
      parts.push(line(r1, r2, a2));
    }
    parts.push(arc(r1, subAngles[0], subAngles[subAngles.length - 1]));
    parts.push(line(r0, r1, mean(subAngles)));
  }
  return { d: parts.join(''), leaves };
};

const ICON_PROPS = {
  'aria-hidden': true,
  width: 18,
  height: 18,
  viewBox: '0 0 24 24',
  fill: 'none',
  stroke: 'currentColor',
  strokeWidth: 2,
  strokeLinecap: 'round',
  strokeLinejoin: 'round',
} as const;

const GithubIcon = () => (
  <svg {...ICON_PROPS}>
    <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.4 5.4 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
    <path d="M9 18c-4.51 2-5-2-7-2" />
  </svg>
);

const LinkedinIcon = () => (
  <svg {...ICON_PROPS}>
    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-4 0v7h-4v-7a6 6 0 0 1 6-6z" />
    <rect width="4" height="12" x="2" y="9" />
    <circle cx="4" cy="4" r="2" />
  </svg>
);

const MailIcon = () => (
  <svg {...ICON_PROPS}>
    <rect width="20" height="16" x="2" y="4" rx="2" />
    <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
  </svg>
);

const ArrowIcon = () => (
  <svg {...ICON_PROPS} width={16} height={16}>
    <path d="M5 12h14" />
    <path d="m12 5 7 7-7 7" />
  </svg>
);

const TYPE_LABELS: Record<string, { one: string; many: string }> = {
  preprint: { one: 'Preprint', many: 'Preprints' },
  journal: { one: 'Journal', many: 'Journals' },
  conference: { one: 'Conference', many: 'Conference' },
};

const SectionTitle = ({ num, name }: { num: number; name: string }) => (
  <h2 className="hp-section-title">
    <span className="hp-section-num">{String(num).padStart(2, '0')}</span>
    <span className="hp-section-name">{name}</span>
  </h2>
);

/** Puts the owner's name in bold inside an author list. */
const Authors = ({ authors, me }: { authors: string; me: string }) => {
  if (!me || !authors.includes(me)) return <>{authors}</>;
  const parts = authors.split(me);
  return (
    <>
      {parts.map((part, i) => (
        <Fragment key={i}>
          {part}
          {i < parts.length - 1 && <b>{me}</b>}
        </Fragment>
      ))}
    </>
  );
};

const metaLabel = (pub: SanitizedPublication): string => {
  if (pub.type === 'conference' && pub.conferenceName) {
    return pub.conferenceName.replace(/\s*\d{4}$/, '');
  }
  return TYPE_LABELS[pub.type || '']?.one || '';
};

const Homepage = ({ config }: { config: SanitizedConfig }) => {
  const [filter, setFilter] = useState('all');
  const dendrogram = useMemo(buildDendrogram, []);

  const name = config.seo.title || config.github.username;
  const spaceAt = name.lastIndexOf(' ');
  const firstName = spaceAt > 0 ? name.slice(0, spaceAt) : name;
  const lastName = spaceAt > 0 ? name.slice(spaceAt + 1) : '';

  const { hero, social, publications } = config;
  const githubUrl = `https://github.com/${config.github.username}`;
  const linkedinUrl = social.linkedin
    ? `https://www.linkedin.com/in/${social.linkedin}`
    : '';
  const emailUrl = social.email ? `mailto:${social.email}` : '';

  const typeFilters = Object.keys(TYPE_LABELS).map((type) => ({
    id: type,
    label: TYPE_LABELS[type].many,
    count: publications.filter((p) => p.type === type).length,
  }));
  const filters = [
    { id: 'all', label: 'All', count: publications.length },
    ...typeFilters.filter((f) => f.count > 0),
  ];
  const shown =
    filter === 'all'
      ? publications
      : publications.filter((p) => p.type === filter);

  const sections = [
    'about',
    config.skills.length ? 'interests' : '',
    publications.length ? 'publications' : '',
    config.experiences.length || config.educations.length ? 'resume' : '',
    emailUrl || linkedinUrl ? 'contact' : '',
  ].filter(Boolean);
  const num = (id: string) => sections.indexOf(id) + 1;
  const sectionName: Record<string, string> = {
    about: 'About',
    interests: 'Interests',
    publications: 'Publications',
    resume: 'Resume',
    contact: 'Contact',
  };

  const dash = hero.contactLine.lastIndexOf(' — ');
  const contactStart =
    dash >= 0 ? hero.contactLine.slice(0, dash + 3) : hero.contactLine;
  const contactEnd = dash >= 0 ? hero.contactLine.slice(dash + 3) : '';

  return (
    <div className="hp">
      <header className="hp-topbar">
        <div className="hp-wrap">
          <a className="hp-brand" href="#top">
            {name}
          </a>
          <nav className="hp-nav" aria-label="Sections">
            {sections.map((id) => (
              <a key={id} href={`#${id}`}>
                {sectionName[id]}
              </a>
            ))}
            <span className="hp-nav-divider" aria-hidden="true" />
            <span className="hp-icons">
              <a href={githubUrl} aria-label="GitHub">
                <GithubIcon />
              </a>
              {linkedinUrl && (
                <a href={linkedinUrl} aria-label="LinkedIn">
                  <LinkedinIcon />
                </a>
              )}
              {emailUrl && (
                <a href={emailUrl} aria-label="Email">
                  <MailIcon />
                </a>
              )}
            </span>
          </nav>
        </div>
      </header>

      <main id="top" className="hp-wrap">
        <section className="hp-hero">
          <div className="hp-hero-text">
            {hero.headline && <p className="hp-kicker">{hero.headline}</p>}
            <h1 className="hp-name">
              {firstName}
              {lastName && (
                <>
                  <br />
                  <em>{lastName}</em>
                </>
              )}
            </h1>
            {hero.tagline && <p className="hp-tagline">{hero.tagline}</p>}
            <div className="hp-buttons">
              {emailUrl && (
                <a className="hp-btn hp-btn-primary" href={emailUrl}>
                  Get in touch
                  <ArrowIcon />
                </a>
              )}
              <a className="hp-btn" href={githubUrl}>
                <GithubIcon />
                GitHub
              </a>
              {linkedinUrl && (
                <a className="hp-btn" href={linkedinUrl}>
                  <LinkedinIcon />
                  LinkedIn
                </a>
              )}
            </div>
          </div>
          {hero.photo && (
            <div className="hp-portrait-col">
              <div className="hp-portrait">
                <svg
                  aria-hidden="true"
                  viewBox="0 0 360 360"
                  fill="none"
                  stroke="var(--accent)"
                  strokeWidth={0.9}
                >
                  <path d={dendrogram.d} strokeOpacity={0.5} />
                  <g fill="#ffffff" strokeWidth={1}>
                    {dendrogram.leaves.map(([x, y], i) => (
                      <circle
                        key={i}
                        cx={x.toFixed(1)}
                        cy={y.toFixed(1)}
                        r={2.2}
                      />
                    ))}
                  </g>
                </svg>
                <img src={hero.photo} alt={`Portrait of ${name}`} />
              </div>
            </div>
          )}
        </section>

        <section id="about" className="hp-section">
          <SectionTitle num={num('about')} name="About" />
          <div className="hp-section-body">
            {config.about.descriptionHtml ? (
              <div
                className="hp-about"
                dangerouslySetInnerHTML={{
                  __html: config.about.descriptionHtml,
                }}
              />
            ) : (
              <div className="hp-about">
                <p>{config.about.description}</p>
              </div>
            )}
          </div>
        </section>

        {config.skills.length > 0 && (
          <section id="interests" className="hp-section">
            <SectionTitle num={num('interests')} name="Interests" />
            <div className="hp-section-body hp-interests">
              {config.skills.map((skill, i) => (
                <Fragment key={skill}>
                  {i > 0 && (
                    <span className="hp-interests-sep" aria-hidden="true">
                      /
                    </span>
                  )}
                  <span>{skill}</span>
                </Fragment>
              ))}
            </div>
          </section>
        )}

        {publications.length > 0 && (
          <section id="publications" className="hp-section">
            <SectionTitle num={num('publications')} name="Publications" />
            <div className="hp-section-body">
              {filters.length > 2 && (
                <div
                  className="hp-filters"
                  role="group"
                  aria-label="Filter publications"
                >
                  {filters.map((f) => (
                    <button
                      key={f.id}
                      type="button"
                      className="hp-chip"
                      aria-pressed={filter === f.id}
                      onClick={() => setFilter(f.id)}
                    >
                      {f.label} · {f.count}
                    </button>
                  ))}
                </div>
              )}
              {shown.map((pub) => (
                <article className="hp-pub" key={pub.title}>
                  <p className="hp-pub-meta">
                    {pub.year}
                    <br />
                    {metaLabel(pub)}
                  </p>
                  <div className="hp-pub-body">
                    <h3 className="hp-pub-title">{pub.title}</h3>
                    <p className="hp-pub-authors">
                      {pub.authors && (
                        <Authors authors={pub.authors} me={name} />
                      )}
                      {(pub.conferenceName || pub.journalName) && (
                        <>
                          {' · '}
                          <i>{pub.conferenceName || pub.journalName}</i>
                        </>
                      )}
                    </p>
                    {pub.description && (
                      <p className="hp-pub-summary">{pub.description}</p>
                    )}
                    {(pub.link || pub.codeUrl) && (
                      <p className="hp-pub-links">
                        {pub.link && (
                          <a
                            className="hp-link"
                            href={pub.link}
                            target="_blank"
                            rel="noopener noreferrer"
                          >
                            {pub.linkLabel || 'Paper'} ↗
                          </a>
                        )}
                        {pub.codeUrl && (
                          <a
                            className="hp-link"
                            href={pub.codeUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                          >
                            Code ↗
                          </a>
                        )}
                      </p>
                    )}
                  </div>
                </article>
              ))}
            </div>
          </section>
        )}

        {sections.includes('resume') && (
          <section id="resume" className="hp-section">
            <SectionTitle num={num('resume')} name="Resume" />
            <div className="hp-section-body hp-resume">
              {config.experiences.length > 0 && (
                <div className="hp-resume-col">
                  <h3>Positions</h3>
                  {config.experiences.map((exp, i) => (
                    <div className="hp-resume-item" key={i}>
                      <b>{exp.position}</b>, {exp.company}
                      <br />
                      <span className="hp-date">
                        {exp.from} – {exp.to}
                      </span>
                    </div>
                  ))}
                </div>
              )}
              {config.educations.length > 0 && (
                <div className="hp-resume-col">
                  <h3>Education</h3>
                  {config.educations.map((edu, i) => (
                    <div className="hp-resume-item" key={i}>
                      <b>{edu.degree}</b>
                      <br />
                      {edu.institution}
                      <br />
                      <span className="hp-date">
                        {edu.from} – {edu.to}
                      </span>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </section>
        )}

        {sections.includes('contact') && (
          <section id="contact" className="hp-section">
            <SectionTitle num={num('contact')} name="Contact" />
            <div className="hp-section-body hp-contact">
              {hero.contactLine && (
                <p className="hp-contact-line">
                  {contactStart}
                  {contactEnd && <em>{contactEnd}</em>}
                </p>
              )}
              <div className="hp-buttons">
                {emailUrl && (
                  <a className="hp-btn hp-btn-small" href={emailUrl}>
                    <MailIcon />
                    {social.email}
                  </a>
                )}
                <a className="hp-btn hp-btn-small" href={githubUrl}>
                  <GithubIcon />
                  GitHub
                </a>
                {linkedinUrl && (
                  <a className="hp-btn hp-btn-small" href={linkedinUrl}>
                    <LinkedinIcon />
                    LinkedIn
                  </a>
                )}
              </div>
            </div>
          </section>
        )}
      </main>

      <footer className="hp-footer">
        <div className="hp-wrap">
          <span>
            © {new Date().getFullYear()} {name}
          </span>
          {hero.location && <span>{hero.location}</span>}
        </div>
      </footer>
    </div>
  );
};

export default Homepage;
