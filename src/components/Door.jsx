import { useEffect, useRef, useState } from "react";

const HUES = [262, 272, 285, 200, 210, 190];

// One half of the door: a field of shiny disco balls of many sizes.
function DiscoCanvas() {
  const ref = useRef(null);

  useEffect(() => {
    const c = ref.current;
    const ctx = c.getContext("2d");
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    let w = 0, h = 0, raf = 0, balls = [];

    const resize = () => {
      w = c.clientWidth;
      h = c.clientHeight;
      c.width = w * dpr;
      c.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const count = Math.min(150, Math.round((w * h) / 8500));
      balls = Array.from({ length: count }, () => ({
        x: Math.random() * w,
        y: Math.random() * h,
        r: 4 + Math.pow(Math.random(), 2.3) * 46,
        ph: Math.random() * Math.PI * 2,
        sp: 0.6 + Math.random() * 1.4,
        hue: HUES[Math.floor(Math.random() * HUES.length)],
        drift: 0.2 + Math.random() * 0.6,
        spin: (Math.random() - 0.5) * 0.8,
      }));
      balls.sort((a, b) => a.r - b.r); // small ones behind
    };
    resize();
    window.addEventListener("resize", resize);

    const star = (x, y, len, alpha) => {
      ctx.save();
      ctx.translate(x, y);
      ctx.globalAlpha = alpha;
      ctx.fillStyle = "#f0f8ff";
      ctx.beginPath();
      ctx.moveTo(0, -len);
      ctx.quadraticCurveTo(0, 0, len, 0);
      ctx.quadraticCurveTo(0, 0, 0, len);
      ctx.quadraticCurveTo(0, 0, -len, 0);
      ctx.quadraticCurveTo(0, 0, 0, -len);
      ctx.fill();
      ctx.restore();
    };

    const draw = (ms) => {
      const t = ms / 1000;
      // base
      const bg = ctx.createLinearGradient(0, 0, w, h);
      bg.addColorStop(0, "#160b3a");
      bg.addColorStop(1, "#0a1235");
      ctx.globalAlpha = 1;
      ctx.fillStyle = bg;
      ctx.fillRect(0, 0, w, h);

      // soft moving disco light pools
      for (let i = 0; i < 3; i++) {
        const gx = w * (0.5 + 0.45 * Math.sin(t * 0.5 + i * 2.1));
        const gy = h * (0.5 + 0.4 * Math.cos(t * 0.4 + i * 1.7));
        const g = ctx.createRadialGradient(gx, gy, 0, gx, gy, Math.max(w, h) * 0.45);
        const hue = [275, 200, 300][i];
        g.addColorStop(0, `hsla(${hue},90%,65%,.22)`);
        g.addColorStop(1, "hsla(0,0%,0%,0)");
        ctx.fillStyle = g;
        ctx.fillRect(0, 0, w, h);
      }

      for (const b of balls) {
        const bx = b.x + Math.sin(t * b.drift + b.ph) * 6;
        const by = b.y + Math.cos(t * b.drift * 0.8 + b.ph) * 6;
        const g = ctx.createRadialGradient(bx - b.r * 0.35, by - b.r * 0.35, b.r * 0.08, bx, by, b.r);
        g.addColorStop(0, `hsl(${b.hue},95%,94%)`);
        g.addColorStop(0.45, `hsl(${b.hue},75%,64%)`);
        g.addColorStop(1, `hsl(${b.hue},60%,20%)`);
        ctx.globalAlpha = 0.96;
        ctx.fillStyle = g;
        ctx.beginPath();
        ctx.arc(bx, by, b.r, 0, Math.PI * 2);
        ctx.fill();

        // mirror facets on bigger balls
        if (b.r > 15) {
          ctx.save();
          ctx.beginPath();
          ctx.arc(bx, by, b.r, 0, Math.PI * 2);
          ctx.clip();
          ctx.strokeStyle = "rgba(240,248,255,.22)";
          ctx.lineWidth = 0.7;
          const step = Math.max(5, b.r / 3.2);
          const off = (t * 10 * b.spin) % step;
          for (let k = -b.r * 2; k < b.r * 2; k += step) {
            const x = bx + k + off;
            ctx.beginPath();
            ctx.moveTo(x, by - b.r);
            ctx.quadraticCurveTo(x + (x - bx) * 0.35, by, x, by + b.r);
            ctx.stroke();
          }
          for (let k = -b.r; k <= b.r; k += step) {
            ctx.beginPath();
            ctx.moveTo(bx - b.r, by + k);
            ctx.quadraticCurveTo(bx, by + k + k * 0.35, bx + b.r, by + k);
            ctx.stroke();
          }
          ctx.restore();
        }

        // twinkle
        const s = Math.pow(Math.max(0, Math.sin(t * b.sp * 2 + b.ph)), 14);
        if (s > 0.06) {
          star(bx - b.r * 0.3, by - b.r * 0.3, b.r * (0.5 + s * 0.9) + 3, s);
        }
      }
      ctx.globalAlpha = 1;
      raf = requestAnimationFrame(draw);
    };
    raf = requestAnimationFrame(draw);

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", resize);
    };
  }, []);

  return <canvas ref={ref} className="door-canvas" />;
}

export default function Door({ onOpen, onDone }) {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const t1 = setTimeout(() => {
      setOpen(true);
      onOpen?.();
    }, reduce ? 50 : 900); // short pause so the door is seen
    const t2 = setTimeout(() => onDone?.(), reduce ? 200 : 900 + 1650);
    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
    };
  }, []); // eslint-disable-line

  return (
    <div className={`door ${open ? "open" : ""}`} aria-hidden="true">
      <div className="door-panel left">
        <DiscoCanvas />
        <span className="door-knob" />
      </div>
      <div className="door-panel right">
        <DiscoCanvas />
        <span className="door-knob" />
      </div>
      <div className="door-seam" />
    </div>
  );
}
