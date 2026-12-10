import Reveal from "./Reveal";
import {
  profile, contact, stats, skills, projects,
  education, experience, achievements, languages,
} from "../data/portfolio";

function Title({ kicker, children }) {
  return (
    <Reveal className="sec-title">
      <span>{kicker}</span>
      <h2>{children}</h2>
    </Reveal>
  );
}

/* ---------------- About ---------------- */
export function About() {
  return (
    <section id="about" className="section">
      <Title kicker="01 / about">Who I am</Title>
      <div className="about-grid">
        <Reveal className="glass about-card">
          <p>{profile.summary}</p>
          <p className="muted">
            I enjoy turning ideas into real, deployed products, especially ones where AI does
            something genuinely useful: understanding a resume, answering a shopper's question,
            or turning messy messages into clean data.
          </p>
          <div className="chips">
            {languages.map((l) => <span key={l} className="chip">{l}</span>)}
          </div>
        </Reveal>
        <div className="stats">
          {stats.map((s, i) => (
            <Reveal key={s.label} delay={i * 90} className="glass stat">
              <b>{s.value}</b>
              <span>{s.label}</span>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------------- Skills ---------------- */
export function Skills() {
  return (
    <section id="skills" className="section">
      <Title kicker="02 / skills">What I work with</Title>
      <div className="skills-grid">
        {skills.map((g, i) => (
          <Reveal key={g.group} delay={i * 80} className="glass skill-card">
            <h3>{g.group}</h3>
            <div className="chips">
              {g.items.map((s) => <span key={s} className="chip glow">{s}</span>)}
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

/* ---------------- Projects ---------------- */
function ProjectCard({ p, i }) {
  const move = (e) => {
    const r = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - r.left;
    const y = e.clientY - r.top;
    const el = e.currentTarget;
    el.style.setProperty("--mx", `${x}px`);
    el.style.setProperty("--my", `${y}px`);
    el.style.setProperty("--rx", `${((y / r.height) - 0.5) * -6}deg`);
    el.style.setProperty("--ry", `${((x / r.width) - 0.5) * 6}deg`);
  };
  const leave = (e) => {
    e.currentTarget.style.setProperty("--rx", "0deg");
    e.currentTarget.style.setProperty("--ry", "0deg");
  };

  return (
    <Reveal delay={(i % 2) * 100} className={`project ${p.featured ? "featured" : ""}`}>
      <div className="project-in" onMouseMove={move} onMouseLeave={leave}>
        <div className="project-top">
          <span className="num">{String(i + 1).padStart(2, "0")}</span>
          {p.featured && <span className="badge">Featured</span>}
        </div>
        <h3>{p.title}</h3>
        <p className="sub">{p.subtitle}</p>
        <p className="desc">{p.description}</p>
        <div className="chips">
          {p.tech.map((t) => <span key={t} className="chip small">{t}</span>)}
        </div>
        <div className="project-links">
          {p.live && <a href={p.live} target="_blank" rel="noreferrer" className="btn primary sm">Live demo ↗</a>}
          {p.github && <a href={p.github} target="_blank" rel="noreferrer" className="btn ghost sm">GitHub ↗</a>}
        </div>
      </div>
    </Reveal>
  );
}

export function Projects() {
  return (
    <section id="projects" className="section">
      <Title kicker="03 / projects">Things I've built</Title>
      <div className="projects-grid">
        {projects.map((p, i) => <ProjectCard key={p.title} p={p} i={i} />)}
      </div>
    </section>
  );
}

/* ---------------- Journey ---------------- */
export function Journey() {
  return (
    <section id="journey" className="section">
      <Title kicker="04 / journey">Education, experience & wins</Title>
      <div className="journey-grid">
        <div>
          <h3 className="col-title">Education</h3>
          <div className="timeline">
            {education.map((e, i) => (
              <Reveal key={e.degree} delay={i * 100} className="t-item">
                <span className="dot" />
                <b>{e.degree}</b>
                {e.place && <em>{e.place}</em>}
                <small>{e.period}{e.note ? `  ·  ${e.note}` : ""}</small>
              </Reveal>
            ))}
          </div>

          <h3 className="col-title" style={{ marginTop: 36 }}>Experience</h3>
          <div className="timeline">
            {experience.map((e) => (
              <Reveal key={e.role} className="t-item">
                <span className="dot" />
                <b>{e.role}</b>
                <em>{e.place}</em>
                <small>{e.period}</small>
                <ul>{e.points.map((pt) => <li key={pt}>{pt}</li>)}</ul>
              </Reveal>
            ))}
          </div>
        </div>

        <div>
          <h3 className="col-title">Achievements</h3>
          <div className="ach-list">
            {achievements.map((a, i) => (
              <Reveal key={a} delay={i * 90} className="glass ach">
                <span className="star">✦</span>
                <span>{a}</span>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

/* ---------------- Contact ---------------- */
export function Contact() {
  const items = [
    contact.email && { label: "Email", value: contact.email, href: `mailto:${contact.email}`, icon: "✉" },
    contact.phone && { label: "Phone", value: contact.phone, href: `tel:${contact.phone.replace(/\s/g, "")}`, icon: "☎" },
    contact.linkedin && { label: "LinkedIn", value: "Connect with me", href: contact.linkedin, icon: "in" },
    contact.github && { label: "GitHub", value: contact.github.replace("https://", ""), href: contact.github, icon: "</>" },
  ].filter(Boolean);

  return (
    <section id="contact" className="section contact">
      <Title kicker="05 / contact">Let's build something</Title>
      <Reveal className="contact-lead">
        Have a project, an internship, or an AI idea? I'd love to hear about it.
      </Reveal>
      <div className="contact-grid">
        {items.map((it, i) => (
          <Reveal key={it.label} delay={i * 90}>
            <a className="glass contact-card" href={it.href}
               target={it.href.startsWith("http") ? "_blank" : undefined} rel="noreferrer">
              <span className="c-icon">{it.icon}</span>
              <span className="c-text"><small>{it.label}</small><b>{it.value}</b></span>
            </a>
          </Reveal>
        ))}
      </div>
      <footer className="footer">
        <span>© {new Date().getFullYear()} {profile.name}</span>
        <span>Built with React · Frozen-night theme</span>
      </footer>
    </section>
  );
}
