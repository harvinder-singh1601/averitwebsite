"use client";
import { useEffect, useRef } from "react";

/* ─────────────────────────────────────────────────────────────────
   PERSPECTIVE DATA GRID
   A Tron-style infinite grid receding to a horizon vanishing point,
   with glowing gold pulse nodes and a soft depth fog.
   Mouse moves the vanishing point for a parallax feel.
───────────────────────────────────────────────────────────────── */

const COLS        = 14;      // vertical grid lines
const ROWS        = 18;      // horizontal grid lines (depth slices)
const HORIZON     = 0.42;    // horizon as fraction of canvas height
const FOV_SCALE   = 1.6;     // controls how wide the grid fans out
const SCROLL_SPD  = 0.5;     // grid scroll speed (illusion of moving forward)
const GOLD        = [239, 159, 39];
const GOLD_DIM    = [186, 117, 23];
const NAVY        = [4,   44,  83];
const NAVY_DARK   = [3,   30,  56];

function rgba([r,g,b], a) { return `rgba(${r},${g},${b},${a})`; }

export default function PerspectiveGridCanvas({ className = "" }) {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");

    let w = 0, h = 0;
    let mouseNX = 0.5, mouseNY = 0.5;   // 0-1 normalised
    let targetMX = 0.5, targetMY = 0.5;
    let t = 0;

    const resize = () => {
      w = canvas.clientWidth;
      h = canvas.clientHeight;
      canvas.width  = w;
      canvas.height = h;
    };
    const ro = new ResizeObserver(resize);
    ro.observe(canvas);
    resize();

    const onMouse = (e) => {
      const r = canvas.getBoundingClientRect();
      targetMX = (e.clientX - r.left) / w;
      targetMY = (e.clientY - r.top)  / h;
    };
    window.addEventListener("mousemove", onMouse);

    // ── project a grid point to screen space ──────────────────────────
    // tx: -1..1 (horizontal position along floor)
    // tz: 0..1 (0 = horizon, 1 = bottom of screen)
    const project = (tx, tz, vpX, vpY) => {
      // vanishing point
      const vx = vpX * w;
      const vy = vpY * h;
      // bottom anchor
      const bx = w * (0.5 + tx * FOV_SCALE);
      const by = h;
      // interpolate (tz=0 → horizon, tz=1 → bottom edge)
      const x = vx + (bx - vx) * tz;
      const y = vy + (by - vy) * tz;
      return { x, y };
    };

    // ── depth  0..1 — how far from horizon each row is ────────────────
    // using quadratic spacing so far rows are dense, near rows wide
    const rowDepth = (rowI, scroll) => {
      const frac = ((rowI + scroll % 1) / ROWS);
      return frac * frac;   // quadratic → perspective compression
    };

    // ── Pulse nodes ──────────────────────────────────────────────────
    const PULSES = Array.from({ length: 14 }, (_, i) => ({
      col:  Math.floor(Math.random() * (COLS + 1)),
      row:  Math.floor(Math.random() * ROWS),
      phase: Math.random() * Math.PI * 2,
      speed: 0.6 + Math.random() * 0.8,
    }));

    let raf;
    let prev = performance.now();

    const render = (now) => {
      const dt = Math.min((now - prev) * 0.001, 0.05);
      prev = now;
      t += dt;

      // Smooth mouse
      mouseNX += (targetMX - mouseNX) * 0.06;
      mouseNY += (targetMY - mouseNY) * 0.06;

      // Vanishing point follows mouse subtly
      const vpX = 0.5 + (mouseNX - 0.5) * 0.06;
      const vpY = HORIZON + (mouseNY - 0.5) * 0.04;

      const scroll = t * SCROLL_SPD;

      // ── Background ──────────────────────────────────────────────────
      const bgG = ctx.createLinearGradient(0, 0, 0, h);
      bgG.addColorStop(0,   rgba(NAVY_DARK, 1));
      bgG.addColorStop(0.5, rgba(NAVY, 1));
      bgG.addColorStop(1,   rgba(NAVY_DARK, 1));
      ctx.fillStyle = bgG;
      ctx.fillRect(0, 0, w, h);

      // Upper sky gradient (subtle)
      const skyG = ctx.createLinearGradient(0,0,0,h*0.5);
      skyG.addColorStop(0,   rgba([8,20,55], 0.5));
      skyG.addColorStop(1,   rgba(NAVY_DARK, 0));
      ctx.fillStyle = skyG;
      ctx.fillRect(0, 0, w, h * 0.5);

      // ── Horizon glow ────────────────────────────────────────────────
      const hY = vpY * h;
      const hGlow = ctx.createRadialGradient(w*0.5, hY, 0, w*0.5, hY, w * 0.65);
      hGlow.addColorStop(0,   rgba(GOLD, 0.14));
      hGlow.addColorStop(0.4, rgba(GOLD, 0.04));
      hGlow.addColorStop(1,   rgba(GOLD, 0));
      ctx.fillStyle = hGlow;
      ctx.fillRect(0, 0, w, h);

      // ── Floor grid ──────────────────────────────────────────────────
      ctx.save();
      // Clip to floor area only
      ctx.beginPath();
      ctx.rect(0, hY, w, h - hY);
      ctx.clip();

      // -- Horizontal lines (depth slices) --
      for (let ri = 0; ri <= ROWS; ri++) {
        const depth = rowDepth(ri, scroll);
        if (depth < 0.002) continue;

        const pL = project(-1, depth, vpX, vpY);
        const pR = project( 1, depth, vpX, vpY);

        // Fog: near rows are brighter
        const fog = Math.pow(depth, 0.5);
        const alpha = 0.08 + fog * 0.38;

        const isNear = depth > 0.7;
        ctx.beginPath();
        ctx.moveTo(pL.x, pL.y);
        ctx.lineTo(pR.x, pR.y);
        ctx.strokeStyle = rgba(GOLD_DIM, alpha * (isNear ? 1.2 : 0.7));
        ctx.lineWidth   = isNear ? 0.8 + fog * 1.2 : 0.4 + fog * 0.6;
        ctx.stroke();
      }

      // -- Vertical lines (columns) --
      const colPositions = Array.from({ length: COLS + 1 }, (_, ci) => {
        return -1 + (2 * ci) / COLS;   // -1 to +1
      });

      colPositions.forEach((tx) => {
        const pTop  = project(tx, 0.001, vpX, vpY);
        const pBot  = project(tx, 1.0,   vpX, vpY);

        const grad = ctx.createLinearGradient(pTop.x, pTop.y, pBot.x, pBot.y);
        grad.addColorStop(0,   rgba(GOLD_DIM, 0.0));
        grad.addColorStop(0.3, rgba(GOLD_DIM, 0.18));
        grad.addColorStop(1,   rgba(GOLD_DIM, 0.55));

        ctx.beginPath();
        ctx.moveTo(pTop.x, pTop.y);
        ctx.lineTo(pBot.x, pBot.y);
        ctx.strokeStyle = grad;
        ctx.lineWidth   = 0.7;
        ctx.stroke();
      });

      ctx.restore();

      // ── Pulse nodes ─────────────────────────────────────────────────
      PULSES.forEach((p) => {
        const ri   = p.row;
        const tx   = colPositions[p.col] ?? 0;
        const depth = rowDepth(ri, scroll);
        if (depth < 0.01 || depth > 0.98) return;

        const pos   = project(tx, depth, vpX, vpY);
        const pulse = 0.4 + 0.6 * Math.abs(Math.sin(t * p.speed + p.phase));
        const radius = (4 + 8 * depth) * pulse;
        const alpha  = 0.6 * pulse * Math.pow(depth, 0.6);

        if (alpha < 0.04) return;

        // Glow ring
        const glow = ctx.createRadialGradient(pos.x, pos.y, 0, pos.x, pos.y, radius * 3);
        glow.addColorStop(0,   rgba(GOLD, alpha * 0.9));
        glow.addColorStop(0.4, rgba(GOLD, alpha * 0.3));
        glow.addColorStop(1,   rgba(GOLD, 0));
        ctx.fillStyle = glow;
        ctx.beginPath();
        ctx.arc(pos.x, pos.y, radius * 3, 0, Math.PI * 2);
        ctx.fill();

        // Core dot
        ctx.fillStyle = rgba(GOLD, Math.min(1, alpha * 2.5));
        ctx.beginPath();
        ctx.arc(pos.x, pos.y, Math.max(0.5, radius * 0.35), 0, Math.PI * 2);
        ctx.fill();
      });

      // ── Mouse gold bloom ────────────────────────────────────────────
      const mx = mouseNX * w, my = mouseNY * h;
      const bloom = ctx.createRadialGradient(mx, my, 0, mx, my, 280);
      bloom.addColorStop(0,   rgba(GOLD, 0.06));
      bloom.addColorStop(0.5, rgba(GOLD, 0.02));
      bloom.addColorStop(1,   rgba(GOLD, 0));
      ctx.fillStyle = bloom;
      ctx.fillRect(0, 0, w, h);

      // ── Vignette ────────────────────────────────────────────────────
      const vig = ctx.createRadialGradient(w*0.5, h*0.5, h*0.1, w*0.5, h*0.5, h*0.95);
      vig.addColorStop(0, "rgba(0,0,0,0)");
      vig.addColorStop(1, rgba(NAVY_DARK, 0.82));
      ctx.fillStyle = vig;
      ctx.fillRect(0, 0, w, h);

      raf = requestAnimationFrame(render);
    };

    raf = requestAnimationFrame(render);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("mousemove", onMouse);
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
