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
  const [open, setOpen] = useState(false); // mobile menu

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
    const onKey = (e) => e.key === "Escape" && setOpen(false);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("keydown", onKey);
    };
  }, []);

  const close = () => setOpen(false);
  const initials = name
    .split(" ")
    .map((p) => p[0])
    .slice(0, 2)
    .join("");

  return (
    <>
      <div className="progress" style={{ transform: `scaleX(${progress})` }} />
      <nav className={`nav ${open ? "is-open" : ""}`}>
        <a href="#top" className="nav-brand" onClick={close}>
          <span className="nav-logo">{initials}</span>
          <span className="nav-name">{name}</span>
        </a>

        <div className="nav-menu" id="nav-menu">
          <ul>
            {LINKS.map(([id, label]) => (
              <li key={id}>
                <a
                  href={`#${id}`}
                  className={active === id ? "on" : ""}
                  onClick={close}
                >
                  {label}
                </a>
              </li>
            ))}
          </ul>
          <a href="#contact" className="nav-cta" onClick={close}>
            Hire me <span>↗</span>
          </a>
        </div>

        <button
          className="nav-toggle"
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          aria-controls="nav-menu"
          onClick={() => setOpen((o) => !o)}
        >
          <span />
          <span />
          <span />
        </button>
      </nav>
    </>
  );
}
