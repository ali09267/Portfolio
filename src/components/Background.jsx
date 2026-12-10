import { useEffect, useRef } from "react";

// Frozen night sky: twinkling stars + slow falling ice dust.
export default function Background() {
  const ref = useRef(null);

  useEffect(() => {
    const c = ref.current;
    const ctx = c.getContext("2d");
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    let w = 0, h = 0, raf = 0, stars = [], dust = [];
    const mouse = { x: 0, y: 0 };

    const resize = () => {
      w = window.innerWidth;
      h = window.innerHeight;
      c.width = w * dpr;
      c.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      stars = Array.from({ length: Math.round((w * h) / 9000) }, () => ({
        x: Math.random() * w,
        y: Math.random() * h,
        r: Math.random() * 1.3 + 0.2,
        ph: Math.random() * 6.28,
        sp: 0.5 + Math.random() * 1.5,
        z: Math.random() * 0.8 + 0.2,
      }));
      dust = Array.from({ length: 40 }, () => ({
        x: Math.random() * w,
        y: Math.random() * h,
        r: Math.random() * 2.2 + 0.6,
        vy: 0.15 + Math.random() * 0.4,
        vx: (Math.random() - 0.5) * 0.2,
        a: 0.15 + Math.random() * 0.35,
      }));
    };
    resize();
    window.addEventListener("resize", resize);
    const onMove = (e) => {
      mouse.x = e.clientX / w - 0.5;
      mouse.y = e.clientY / h - 0.5;
    };
    window.addEventListener("mousemove", onMove);

    const draw = (ms) => {
      const t = ms / 1000;
      ctx.clearRect(0, 0, w, h);
      for (const s of stars) {
        const a = 0.35 + 0.65 * Math.abs(Math.sin(t * s.sp + s.ph));
        ctx.globalAlpha = a * s.z;
        ctx.fillStyle = "#f0f8ff";
        ctx.beginPath();
        ctx.arc(s.x + mouse.x * 18 * s.z, s.y + mouse.y * 18 * s.z, s.r, 0, 6.28);
        ctx.fill();
      }
      for (const d of dust) {
        d.y += d.vy;
        d.x += d.vx + Math.sin(t + d.y * 0.01) * 0.1;
        if (d.y > h + 5) { d.y = -5; d.x = Math.random() * w; }
        ctx.globalAlpha = d.a;
        ctx.fillStyle = "#bae6fd";
        ctx.beginPath();
        ctx.arc(d.x, d.y, d.r, 0, 6.28);
        ctx.fill();
      }
      ctx.globalAlpha = 1;
      raf = requestAnimationFrame(draw);
    };
    raf = requestAnimationFrame(draw);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", resize);
      window.removeEventListener("mousemove", onMove);
    };
  }, []);

  return <canvas ref={ref} className="bg-canvas" aria-hidden="true" />;
}
