import { useEffect, useState } from "react";
import Door from "./components/Door";
import Background from "./components/Background";
import Nav from "./components/Nav";
import Hero from "./components/Hero";
import { About, Skills, Projects, Journey, Contact } from "./components/Sections";
import { profile } from "./data/portfolio";

export default function App() {
  const [opening, setOpening] = useState(false); // door started opening
  const [doorGone, setDoorGone] = useState(false);

  // lock scroll while the door is closed
  useEffect(() => {
    document.body.style.overflow = doorGone ? "" : "hidden";
  }, [doorGone]);

  // soft cursor glow
  useEffect(() => {
    const move = (e) => {
      document.documentElement.style.setProperty("--cx", `${e.clientX}px`);
      document.documentElement.style.setProperty("--cy", `${e.clientY}px`);
    };
    window.addEventListener("mousemove", move);
    return () => window.removeEventListener("mousemove", move);
  }, []);

  return (
    <>
      {!doorGone && <Door onOpen={() => setOpening(true)} onDone={() => setDoorGone(true)} />}
      <div className={`site ${opening ? "revealed" : ""}`}>
        <Background />
        <div className="cursor-glow" />
        <Nav name={profile.name} />
        <main>
          <Hero ready={opening} />
          <About />
          <Skills />
          <Projects />
          <Journey />
          <Contact />
        </main>
      </div>
    </>
  );
}
