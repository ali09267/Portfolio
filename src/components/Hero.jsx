import { useEffect, useState } from "react";
import { profile, contact } from "../data/portfolio";

function useTyping(words) {
  const [text, setText] = useState("");
  const [i, setI] = useState(0);
  const [del, setDel] = useState(false);

  useEffect(() => {
    const word = words[i % words.length];
    const speed = del ? 28 : 55;
    const t = setTimeout(
      () => {
        if (!del && text === word) return setTimeout(() => setDel(true), 1300);
        if (del && text === "") {
          setDel(false);
          return setI(i + 1);
        }
        setText(
          del ? word.slice(0, text.length - 1) : word.slice(0, text.length + 1),
        );
      },
      text === word && !del ? 1300 : speed,
    );
    return () => clearTimeout(t);
  }, [text, del, i, words]);

  return text;
}

export default function Hero({ ready }) {
  const typed = useTyping(profile.roles);
  const [imgOk, setImgOk] = useState(true);
  const initials = profile.name
    .split(" ")
    .map((p) => p[0])
    .slice(0, 2)
    .join("");

  return (
    <header id="top" className={`hero ${ready ? "ready" : ""}`}>
      <div className="hero-text">
        <p className="eyebrow">Hello, I'm</p>
        <h1 className="hero-name">
          {profile.name.split(" ").map((w, i) => (
            <span key={i} style={{ "--i": i }}>
              {w}&nbsp;
            </span>
          ))}
        </h1>
        <p className="typing">
          <span>{typed}</span>
          <i className="caret" />
        </p>
        <p className="hero-sum">{profile.summary}</p>
        <div className="hero-cta">
          <a className="btn primary" href="#projects">
            View my work
          </a>
          <a className="btn ghost" href="#contact">
            Get in touch
          </a>
          {contact.resumeUrl && (
            <a
              className="btn ghost"
              href={contact.resumeUrl}
              target="_blank"
              rel="noreferrer"
            >
              Resume
            </a>
          )}
        </div>
        <p className="loc">{profile.location}</p>
      </div>

      <div className="hero-photo">
        <div className="ring" />
        <div className="ring r2" />
        <div className="photo-frame">
          {imgOk ? (
            <img
              src={profile.photo}
              alt={profile.name}
              onError={() => setImgOk(false)}
            />
          ) : (
            <div className="photo-fallback">{initials}</div>
          )}
        </div>
        <span className="orb o1" />
        <span className="orb o2" />
        <span className="orb o3" />
      </div>
    </header>
  );
}
