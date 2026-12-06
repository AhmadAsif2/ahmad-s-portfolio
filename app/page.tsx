import Image from "next/image";
import {
  education,
  experience,
  featuredWork,
  profile,
  projects,
  skills,
} from "@/data/content";
import ThemeToggle from "./ThemeToggle";
import DotBackground from "./DotBackground";
import Doodle from "./Doodle";

function Section({
  id,
  title,
  doodle,
  children,
}: {
  id: string;
  title: string;
  doodle?: React.ReactNode;
  children: React.ReactNode;
}) {
  return (
    <section id={id} className="section" aria-labelledby={`${id}-title`}>
      {doodle}
      <h2 id={`${id}-title`} className="section-title">
        {title}
      </h2>
      {children}
    </section>
  );
}

const Arrow = () => (
  <span className="arrow" aria-hidden>
    ↗
  </span>
);

export default function Home() {
  return (
    <>
    <DotBackground />
    <ThemeToggle />
    <main className="page">
      <header className="intro">
        <span className="portrait-wrap">
          <Image
            src={profile.photo}
            alt={`Portrait of ${profile.name}`}
            width={112}
            height={112}
            priority
            className="portrait"
          />
          <Doodle name="sparkles" className="d-portrait" />
        </span>
        <div>
          <h1 className="name">
            <span className="name-text">
              {profile.name}
              <Doodle name="squiggle" className="d-underline" />
            </span>
          </h1>
          <p className="tagline">
            {profile.role} at{" "}
            <a href="https://techtics.ai" target="_blank" rel="noreferrer">
              {profile.company}
            </a>{" "}
            · {profile.location}
          </p>
          <nav className="links" aria-label="Contact links">
            <a href={profile.links.github} target="_blank" rel="noreferrer">
              GitHub
            </a>
            <a href={profile.links.linkedin} target="_blank" rel="noreferrer">
              LinkedIn
            </a>
            <a href={`mailto:${profile.email}`}>Email</a>
            <a href={profile.resume} target="_blank" rel="noreferrer">
              Résumé
            </a>
          </nav>
        </div>
      </header>

      <section className="about">
        <p>
          I&rsquo;m a full-stack software engineer with over two years of
          experience building production web applications with{" "}
          <em>React</em>, <em>Next.js</em>, <em>Nuxt.js</em>,{" "}
          <em>Laravel</em>, <em>PHP</em> and <em>Node.js</em>. I&rsquo;ve
          taken platforms from first commit to thousands of active users.
        </p>
        <p>
          I focus on fast, reliable interfaces, well-designed APIs and
          deployments that stay up. I enjoy working on complex problems and
          writing maintainable code that teams can build on.
        </p>
      </section>

      <Section
        id="experience"
        title="Experience"
        doodle={<Doodle name="brace" className="d-margin d-left" />}
      >
        <ol className="timeline">
          {experience.map((job) => (
            <li key={job.company} className="entry">
              <div className="entry-meta">{job.period}</div>
              <div className="entry-body">
                <h3 className="entry-title">
                  {job.url ? (
                    <a href={job.url} target="_blank" rel="noreferrer">
                      {job.company}
                    </a>
                  ) : (
                    job.company
                  )}
                  <span className="entry-place"> · {job.location}</span>
                </h3>
                <ul className="roles">
                  {job.roles.map((r, i) => (
                    <li key={r.title} className={i === 0 ? "role current" : "role"}>
                      {r.title}
                      {job.roles.length > 1 && (
                        <span className="role-period">{r.period}</span>
                      )}
                    </li>
                  ))}
                </ul>
                <ul className="bullets">
                  {job.highlights.map((h) => (
                    <li key={h}>{h}</li>
                  ))}
                </ul>
              </div>
            </li>
          ))}
        </ol>
      </Section>

      <Section
        id="work"
        title="Selected work"
        doodle={<Doodle name="sparkle" className="d-margin d-right" />}
      >
        <article className="feature">
          <h3 className="feature-title">{featuredWork.title}</h3>
          <p className="feature-sub">{featuredWork.subtitle}</p>
          <p className="feature-summary">{featuredWork.summary}</p>
          <div className="areas">
            {featuredWork.areas.map((area, i) => (
              <details key={area.title} className="area" open={i === 0}>
                <summary>
                  <span className="area-index">{String(i + 1).padStart(2, "0")}</span>
                  {area.title}
                </summary>
                <ul className="bullets">
                  {area.points.map((p) => (
                    <li key={p}>{p}</li>
                  ))}
                </ul>
              </details>
            ))}
          </div>
          <p className="tags">
            {featuredWork.tags.map((t) => (
              <span key={t} className="tag">
                {t}
              </span>
            ))}
          </p>
          <p className="feature-stack">Built with {featuredWork.stack}</p>
        </article>
      </Section>

      <Section
        id="projects"
        title="Projects"
        doodle={<Doodle name="code" className="d-margin d-right" />}
      >
        <ul className="projects">
          {projects.map((p) => (
            <li key={p.name} className="project">
              <a href={p.url} target="_blank" rel="noreferrer" className="project-name">
                {p.name}
                <Arrow />
              </a>
              <span className="project-stack">{p.stack}</span>
              <p>{p.description}</p>
            </li>
          ))}
        </ul>
      </Section>

      <Section id="education" title="Education">
        <div className="entry">
          <div className="entry-meta">{education.period}</div>
          <div className="entry-body">
            <h3 className="entry-title">
              {education.school}
              <span className="entry-place"> · {education.location}</span>
            </h3>
            <p className="role current">{education.degree}</p>
            <p className="muted">
              <span className="label">Coursework</span> {education.courses}
            </p>
          </div>
        </div>
      </Section>

      <Section
        id="skills"
        title="Skills"
        doodle={<Doodle name="loop" className="d-margin d-left" />}
      >
        <dl className="skills">
          {skills.map((s) => (
            <div key={s.label} className="skill-row">
              <dt>{s.label}</dt>
              <dd>{s.items}</dd>
            </div>
          ))}
        </dl>
      </Section>

      <footer className="footer">
        <Doodle name="plane" className="d-margin d-right d-plane" />
        <p>
          The best way to reach me is{" "}
          <a href={`mailto:${profile.email}`}>{profile.email}</a>. Always happy
          to talk about building things for the web.
        </p>
        <p className="muted small">
          © {new Date().getFullYear()} {profile.name} · Lahore, Pakistan
        </p>
      </footer>
    </main>
    </>
  );
}
