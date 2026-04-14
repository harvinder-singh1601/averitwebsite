"use client";
import { useEffect, useRef } from "react";

// ── Colour stops (navy-dark → gold palette) ────────────────────────────────
const LAYERS = [
  { hue: 212, sat: 80,  speed: 0.00018, amp: 0.22, offset: 0.0,  alpha: 0.18, width: 0.38 },
  { hue: 35,  sat: 90,  speed: 0.00024, amp: 0.18, offset: 0.6,  alpha: 0.22, width: 0.28 },
  { hue: 220, sat: 75,  speed: 0.00014, amp: 0.26, offset: 1.3,  alpha: 0.15, width: 0.44 },
  { hue: 42,  sat: 100, speed: 0.00030, amp: 0.14, offset: 2.1,  alpha: 0.28, width: 0.22 },
  { hue: 200, sat: 60,  speed: 0.00010, amp: 0.30, offset: 3.5,  alpha: 0.10, width: 0.50 },
  { hue: 38,  sat: 85,  speed: 0.00022, amp: 0.16, offset: 4.8,  alpha: 0.20, width: 0.30 },
];

const NOISE_LAYERS = [
  { freq: 2.5, speed: 0.00012, phase: 0.0  },
  { freq: 4.1, speed: 0.00020, phase: 1.57 },
  { freq: 1.8, speed: 0.00008, phase: 3.14 },
];

function sampleNoise(x, t, layer) {
  return Math.sin(x * layer.freq + t * layer.speed * 1000 + layer.phase);
}

export default function AuroraCanvas({ className = "" }) {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");

    let w, h, startTime = performance.now();
    let mouseX = -1, mouseY = -1;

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
      mouseX = (e.clientX - r.left) / w;   // 0-1
      mouseY = (e.clientY - r.top)  / h;
    };
    const onLeave = () => { mouseX = -1; mouseY = -1; };
    window.addEventListener("mousemove", onMouse);
    canvas.addEventListener("mouseleave", onLeave);

    let raf;

    const render = (now) => {
      const t  = (now - startTime) * 0.001;       // seconds

      // ── 1. Deep navy background ──────────────────────────────────────
      const bg = ctx.createLinearGradient(0, 0, 0, h);
      bg.addColorStop(0,   "#020f1e");
      bg.addColorStop(0.5, "#031e38");
      bg.addColorStop(1,   "#020f1e");
      ctx.fillStyle = bg;
      ctx.fillRect(0, 0, w, h);

      // ── 2. Aurora ribbon layers ──────────────────────────────────────
      LAYERS.forEach((layer) => {
        const tOff = t * layer.speed * 1000 + layer.offset;

        // Compute ribbon centre Y using multi-frequency noise
        const centerY = NOISE_LAYERS.reduce((acc, nl) => {
          return acc + sampleNoise(tOff * nl.speed * 100, t, nl) * 0.33;
        }, 0);

        const ribbonY = (0.35 + 0.35 * centerY) * h;         // 10%–85% of height
        const spreadH = layer.width * h;                       // ribbon height

        // Mouse warps the ribbon subtly toward cursor
        let warpedY = ribbonY;
        if (mouseX >= 0) {
          const mInfluence = Math.exp(-3.0 * Math.abs(mouseY - ribbonY / h));
          warpedY += (mouseY * h - ribbonY) * mInfluence * 0.12;
        }

        const grd = ctx.createLinearGradient(0, warpedY - spreadH, 0, warpedY + spreadH);
        const alpha = layer.alpha * (0.8 + 0.2 * Math.sin(t * layer.speed * 600 + layer.offset));
        grd.addColorStop(0,   `hsla(${layer.hue},${layer.sat}%,55%,0)`);
        grd.addColorStop(0.3, `hsla(${layer.hue},${layer.sat}%,55%,${alpha * 0.5})`);
        grd.addColorStop(0.5, `hsla(${layer.hue},${layer.sat}%,65%,${alpha})`);
        grd.addColorStop(0.7, `hsla(${layer.hue},${layer.sat}%,55%,${alpha * 0.5})`);
        grd.addColorStop(1,   `hsla(${layer.hue},${layer.sat}%,55%,0)`);

        // Warp the ribbon horizontally along a sine path
        ctx.save();
        ctx.beginPath();

        const steps = Math.ceil(w / 4);
        for (let i = 0; i <= steps; i++) {
          const x = (i / steps) * w;
          const xNorm = x / w;
          const yWarp = NOISE_LAYERS.reduce((acc, nl, ni) => {
            return acc + Math.sin(xNorm * 3.5 * nl.freq + t * layer.speed * 900 + ni * 1.2) * 0.5;
          }, 0) * spreadH * 0.35;

          const y = (i === 0 ? ctx.moveTo : ctx.lineTo).call(ctx, x, warpedY + yWarp - spreadH * 0.5);
          void y;
        }
        for (let i = steps; i >= 0; i--) {
          const x = (i / steps) * w;
          const xNorm = x / w;
          const yWarp = NOISE_LAYERS.reduce((acc, nl, ni) => {
            return acc + Math.sin(xNorm * 3.5 * nl.freq + t * layer.speed * 900 + ni * 1.2) * 0.5;
          }, 0) * spreadH * 0.35;
          ctx.lineTo(x, warpedY + yWarp + spreadH * 0.5);
        }
        ctx.closePath();
        ctx.fillStyle = grd;
        ctx.globalCompositeOperation = "screen";
        ctx.fill();
        ctx.globalCompositeOperation = "source-over";
        ctx.restore();
      });

      // ── 3. Mouse gold bloom ──────────────────────────────────────────
      if (mouseX >= 0) {
        const mx = mouseX * w, my = mouseY * h;
        const bloom = ctx.createRadialGradient(mx, my, 0, mx, my, 220);
        bloom.addColorStop(0,   "rgba(239,159,39,0.12)");
        bloom.addColorStop(0.5, "rgba(239,159,39,0.04)");
        bloom.addColorStop(1,   "rgba(0,0,0,0)");
        ctx.fillStyle = bloom;
        ctx.fillRect(0, 0, w, h);
      }

      // ── 4. Fixed Grain (Performance optimized) ───────────────────
      // We no longer loop over every pixel in render(). 
      // Instead, we skip this and rely on a static noise overlay for better performance.
      // ───────────────────────────────────────────────────────────

      // ── 5. Vignette ──────────────────────────────────────────────────
      const vgn = ctx.createRadialGradient(w*0.5, h*0.5, h*0.15, w*0.5, h*0.5, h*0.85);
      vgn.addColorStop(0, "rgba(0,0,0,0)");
      vgn.addColorStop(1, "rgba(2,9,30,0.75)");
      ctx.fillStyle = vgn;
      ctx.fillRect(0, 0, w, h);

      raf = requestAnimationFrame(render);
    };

    raf = requestAnimationFrame(render);

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("mousemove", onMouse);
      canvas.removeEventListener("mouseleave", onLeave);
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
