import { useEffect, useState } from "react";

const LINKS = [
  ["about", "About"],
  ["skills", "Skills"],
  ["projects", "Projects"],
  ["journey", "Journey"],
  ["contact", "Contact"],
];

export default function Nav({ name }) {
  const [active, setActive] = useState("");
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const onScroll = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      setProgress(max > 0 ? window.scrollY / max : 0);
      let cur = "";
      for (const [id] of LINKS) {
        const el = document.getElementById(id);
        if (el && el.getBoundingClientRect().top < window.innerHeight * 0.4)
          cur = id;
      }
      setActive(cur);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const initials = name
    .split(" ")
    .map((p) => p[0])
    .slice(0, 2)
    .join("");

  return (
    <>
      <div className="progress" style={{ transform: `scaleX(${progress})` }} />
      <nav className="nav">
        <a href="#top" className="nav-brand">
          <span className="nav-logo">{initials}</span>
          <span className="nav-name">{name}</span>
        </a>

        <ul>
          {LINKS.map(([id, label]) => (
            <li key={id}>
              <a href={`#${id}`} className={active === id ? "on" : ""}>
                {label}
              </a>
            </li>
          ))}
        </ul>

        <a href="#contact" className="nav-cta">
          Hire me
        </a>
      </nav>
    </>
  );
}
