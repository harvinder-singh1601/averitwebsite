"use client";
import { useEffect, useRef } from "react";

const NAVY_DARK  = { r: 3,   g: 30,  b: 56  };   // #031e38
const NAVY       = { r: 4,   g: 44,  b: 83  };   // #042C53
const GOLD       = { r: 239, g: 159, b: 39  };   // #EF9F27
const GOLD_MID   = { r: 186, g: 117, b: 23  };   // #BA7517

function lerp(a, b, t) { return a + (b - a) * t; }
function rgb(c, a = 1) { return `rgba(${c.r},${c.g},${c.b},${a})`; }

class Node {
  constructor(w, h) { this.reset(w, h); }
  reset(w, h) {
    this.x  = Math.random() * w;
    this.y  = Math.random() * h;
    this.vx = (Math.random() - 0.5) * 0.35;
    this.vy = (Math.random() - 0.5) * 0.35;
    this.r  = Math.random() * 2 + 1.2;
    // 80% navy nodes, 20% gold
    this.isGold = Math.random() < 0.2;
    this.pulse  = Math.random() * Math.PI * 2;
    this.pulseSpeed = 0.025 + Math.random() * 0.02;
  }
  update(w, h) {
    this.x += this.vx;
    this.y += this.vy;
    this.pulse += this.pulseSpeed;
    if (this.x < 0 || this.x > w) this.vx *= -1;
    if (this.y < 0 || this.y > h) this.vy *= -1;
  }
}

export default function NeuralNetworkCanvas({ className = "" }) {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");

    let w, h, nodes = [], mouse = { x: -9999, y: -9999 };
    const NODE_COUNT = 90;
    const MAX_DIST   = 160;
    const MOUSE_DIST = 220;
    const MOUSE_ATTRACT = 200; // mouse creates extra connections in this radius

    const resize = () => {
      w = canvas.clientWidth;
      h = canvas.clientHeight;
      canvas.width = w;
      canvas.height = h;
    };

    const init = () => {
      resize();
      nodes = Array.from({ length: NODE_COUNT }, () => new Node(w, h));
    };

    const onMouse = (e) => {
      const r = canvas.getBoundingClientRect();
      mouse = { x: e.clientX - r.left, y: e.clientY - r.top };
    };
    const onMouseOut = () => { mouse = { x: -9999, y: -9999 }; };

    window.addEventListener("mousemove", onMouse);
    canvas.addEventListener("mouseleave", onMouseOut);
    const ro = new ResizeObserver(init);
    ro.observe(canvas);
    init();

    let raf;
    const render = () => {
      // ── Background gradient ──────────────────────────────────────────
      const bg = ctx.createLinearGradient(0, 0, w, h);
      bg.addColorStop(0,   rgb(NAVY_DARK));
      bg.addColorStop(0.5, rgb(NAVY));
      bg.addColorStop(1,   rgb(NAVY_DARK));
      ctx.fillStyle = bg;
      ctx.fillRect(0, 0, w, h);

      // ── Soft glow at mouse position ──────────────────────────────────
      if (mouse.x > 0) {
        const mg = ctx.createRadialGradient(mouse.x, mouse.y, 0, mouse.x, mouse.y, MOUSE_ATTRACT);
        mg.addColorStop(0,   rgb(GOLD, 0.07));
        mg.addColorStop(0.5, rgb(GOLD, 0.03));
        mg.addColorStop(1,   "rgba(0,0,0,0)");
        ctx.fillStyle = mg;
        ctx.fillRect(0, 0, w, h);
      }

      // ── Update nodes ─────────────────────────────────────────────────
      nodes.forEach(n => n.update(w, h));

      // ── Draw edges ───────────────────────────────────────────────────
      for (let i = 0; i < nodes.length; i++) {
        const a = nodes[i];
        for (let j = i + 1; j < nodes.length; j++) {
          const b = nodes[j];
          const dx = a.x - b.x;
          const dy = a.y - b.y;
          const dist = Math.sqrt(dx * dx + dy * dy);

          // Mouse proximity bonus — within MOUSE_DIST draw extra connections
          const mda = Math.hypot(a.x - mouse.x, a.y - mouse.y);
          const mdb = Math.hypot(b.x - mouse.x, b.y - mouse.y);
          const isMouseEdge = mda < MOUSE_DIST && mdb < MOUSE_DIST;
          const threshold = isMouseEdge ? MAX_DIST * 1.8 : MAX_DIST;

          if (dist < threshold) {
            const alpha = isMouseEdge
              ? lerp(0.6, 0.05, dist / (threshold))
              : lerp(0.35, 0.02, dist / MAX_DIST);

            const bothGold = a.isGold && b.isGold;
            const eitherGold = a.isGold || b.isGold;

            ctx.beginPath();
            ctx.strokeStyle = bothGold
              ? rgb(GOLD, alpha * 0.9)
              : eitherGold
              ? rgb(GOLD_MID, alpha * 0.55)
              : rgb({ r: 100, g: 150, b: 220 }, alpha * 0.5);
            ctx.lineWidth = isMouseEdge ? lerp(1.2, 0.2, dist / threshold) : 0.6;
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(b.x, b.y);
            ctx.stroke();
          }
        }

        // Mouse to node connector
        const md = Math.hypot(a.x - mouse.x, a.y - mouse.y);
        if (md < MOUSE_ATTRACT) {
          const alpha = lerp(0.7, 0, md / MOUSE_ATTRACT);
          ctx.beginPath();
          ctx.strokeStyle = rgb(GOLD, alpha * 0.8);
          ctx.lineWidth = lerp(1.5, 0.1, md / MOUSE_ATTRACT);
          ctx.moveTo(mouse.x, mouse.y);
          ctx.lineTo(a.x, a.y);
          ctx.stroke();
        }
      }

      // ── Draw nodes ───────────────────────────────────────────────────
      nodes.forEach(n => {
        const brightness = 0.6 + 0.4 * Math.sin(n.pulse);
        const md = Math.hypot(n.x - mouse.x, n.y - mouse.y);
        const nearMouse = md < MOUSE_DIST;

        if (n.isGold) {
          // Gold node with outer glow
          const glowR = (n.r + (nearMouse ? 6 : 3)) * brightness;
          const grd = ctx.createRadialGradient(n.x, n.y, 0, n.x, n.y, glowR * 3);
          grd.addColorStop(0,   rgb(GOLD, 0.7 * brightness));
          grd.addColorStop(0.4, rgb(GOLD_MID, 0.25 * brightness));
          grd.addColorStop(1,   "rgba(0,0,0,0)");
          ctx.fillStyle = grd;
          ctx.beginPath();
          ctx.arc(n.x, n.y, glowR * 3, 0, Math.PI * 2);
          ctx.fill();
          // Core dot
          ctx.fillStyle = rgb(GOLD, 0.95);
          ctx.beginPath();
          ctx.arc(n.x, n.y, nearMouse ? n.r * 2 : n.r, 0, Math.PI * 2);
          ctx.fill();
        } else {
          // Navy/blue node
          const baseAlpha = nearMouse ? 0.85 : 0.45 + 0.3 * brightness;
          ctx.fillStyle = rgb({ r: 120, g: 175, b: 240 }, baseAlpha);
          ctx.beginPath();
          ctx.arc(n.x, n.y, nearMouse ? n.r * 1.5 : n.r * 0.85, 0, Math.PI * 2);
          ctx.fill();
        }
      });

      // ── Mouse cursor node ────────────────────────────────────────────
      if (mouse.x > 0) {
        const mg2 = ctx.createRadialGradient(mouse.x, mouse.y, 0, mouse.x, mouse.y, 18);
        mg2.addColorStop(0,   rgb(GOLD, 0.9));
        mg2.addColorStop(0.4, rgb(GOLD, 0.4));
        mg2.addColorStop(1,   "rgba(0,0,0,0)");
        ctx.fillStyle = mg2;
        ctx.beginPath();
        ctx.arc(mouse.x, mouse.y, 18, 0, Math.PI * 2);
        ctx.fill();
      }

      raf = requestAnimationFrame(render);
    };

    raf = requestAnimationFrame(render);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("mousemove", onMouse);
      canvas.removeEventListener("mouseleave", onMouseOut);
      ro.disconnect();
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className={`absolute inset-0 w-full h-full ${className}`}
      style={{ display: "block" }}
    />
  );
}
