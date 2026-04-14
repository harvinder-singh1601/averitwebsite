"use client";
import { useEffect, useRef } from "react";

/* ─────────────────────────────────────────────────────────────────
   TOPOGRAPHIC CONTOUR LINES
   Iso-contour lines drawn from a smoothly-animated 2D noise field.
   Clean, no glow — matches a premium enterprise consultancy aesthetic.
───────────────────────────────────────────────────────────────── */

// ── Smooth noise (2D Perlin-style using value noise + smoothstep) ──
function fade(t) { return t * t * t * (t * (t * 6 - 15) + 10); }
function lerp(a, b, t) { return a + (b - a) * t; }

const PERM = new Uint8Array(512);
const GRAD = [];
(function init() {
  const p = Array.from({ length: 256 }, (_, i) => i);
  for (let i = 255; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [p[i], p[j]] = [p[j], p[i]];
  }
  for (let i = 0; i < 512; i++) PERM[i] = p[i & 255];
  const angles = [0, Math.PI/4, Math.PI/2, 3*Math.PI/4,
                  Math.PI, 5*Math.PI/4, 3*Math.PI/2, 7*Math.PI/4];
  for (let i = 0; i < 8; i++) GRAD.push([Math.cos(angles[i]), Math.sin(angles[i])]);
})();

function dot2(g, x, y) { return g[0]*x + g[1]*y; }

function perlin2(x, y) {
  const xi = Math.floor(x) & 255, yi = Math.floor(y) & 255;
  const xf = x - Math.floor(x), yf = y - Math.floor(y);
  const u = fade(xf), v = fade(yf);

  const aa = PERM[PERM[xi]   + yi],     ab = PERM[PERM[xi]   + yi+1];
  const ba = PERM[PERM[xi+1] + yi],     bb = PERM[PERM[xi+1] + yi+1];

  return lerp(
    lerp(dot2(GRAD[aa&7], xf,   yf  ), dot2(GRAD[ba&7], xf-1, yf  ), u),
    lerp(dot2(GRAD[ab&7], xf,   yf-1), dot2(GRAD[bb&7], xf-1, yf-1), u), v
  );
}

function fbm(x, y, oct = 5) {
  let v = 0, amp = 0.5, freq = 1;
  for (let i = 0; i < oct; i++) {
    v += perlin2(x * freq, y * freq) * amp;
    freq *= 2.1;
    amp  *= 0.48;
  }
  return v;
}

/* ── Marching Squares — returns line segments for a given iso-level ── */
const EDGE_TABLE = [
  [],[[0,1],[3,0]],[[0,1],[1,2]],[[3,0],[1,2]],
  [[1,2],[2,3]],[[0,1],[1,2],[2,3],[3,0]],[[0,1],[2,3]],[[3,0],[2,3]],
  [[2,3],[3,0]],[[0,1],[2,3]],[[0,1],[2,3],[3,0],[1,2]],[[1,2],[2,3]],
  [[3,0],[1,2]],[[0,1],[1,2]],[[3,0],[0,1]],[]
];

function interp(v0, v1, level) {
  if (Math.abs(v1 - v0) < 1e-10) return 0.5;
  return (level - v0) / (v1 - v0);
}

function marchSquares(grid, rows, cols, level) {
  const segments = [];
  for (let r = 0; r < rows - 1; r++) {
    for (let c = 0; c < cols - 1; c++) {
      const v00 = grid[r    ][c  ];
      const v10 = grid[r    ][c+1];
      const v11 = grid[r + 1][c+1];
      const v01 = grid[r + 1][c  ];

      let idx = 0;
      if (v00 > level) idx |= 1;
      if (v10 > level) idx |= 2;
      if (v11 > level) idx |= 4;
      if (v01 > level) idx |= 8;

      const edges = EDGE_TABLE[idx];
      // edge vertices: top=0, right=1, bottom=2, left=3
      const fx = (e) => {
        if (e === 0) return c + interp(v00, v10, level);
        if (e === 1) return c + 1;
        if (e === 2) return c + interp(v01, v11, level);
        return c;
      };
      const fy = (e) => {
        if (e === 0) return r;
        if (e === 1) return r + interp(v10, v11, level);
        if (e === 2) return r + 1;
        return r + interp(v00, v01, level);
      };

      for (let i = 0; i < edges.length; i += 2) {
        const [e0, e1] = edges[i], [e2, e3] = edges[i+1] ?? [edges[i][1], edges[i][1]];
        // each pair is one segment
        if (i + 1 < edges.length) {
          segments.push([fx(edges[i][0]), fy(edges[i][0]),
                         fx(edges[i][1]), fy(edges[i][1])]);
        }
      }
    }
  }
  return segments;
}

/* ── Canvas component ─────────────────────────────────────────── */
export default function TopoLinesCanvas({ className = "" }) {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");

    let w = 0, h = 0;
    const GRID_RES  = 80;   // grid resolution
    const LEVELS    = 12;   // iso lines count
    const NOISE_SCL = 2.8;  // noise zoom
    const SPEED     = 0.07; // animation speed

    let t = 0, raf, prev = performance.now();

    const resize = () => {
      w = canvas.clientWidth;
      h = canvas.clientHeight;
      canvas.width  = w;
      canvas.height = h;
    };
    const ro = new ResizeObserver(resize);
    ro.observe(canvas);
    resize();

    const render = (now) => {
      const dt = Math.min((now - prev) * 0.001, 0.05);
      prev = now;
      t += dt * SPEED;

      // ── Background ──────────────────────────────────────────────
      ctx.fillStyle = "#031e38";
      ctx.fillRect(0, 0, w, h);

      // ── Build noise grid ────────────────────────────────────────
      const cols = GRID_RES + 1;
      const rows = Math.round(GRID_RES * (h / w)) + 1;
      const cw = w / GRID_RES;
      const ch = h / (rows - 1);

      const grid = Array.from({ length: rows }, (_, r) =>
        Array.from({ length: cols }, (_, c) => {
          const nx = (c / GRID_RES) * NOISE_SCL;
          const ny = (r / (rows - 1)) * NOISE_SCL;
          return fbm(nx + t, ny + t * 0.5);
        })
      );

      // ── Find global min/max to normalise levels ──────────────────
      let minV = Infinity, maxV = -Infinity;
      grid.forEach(row => row.forEach(v => {
        if (v < minV) minV = v;
        if (v > maxV) maxV = v;
      }));

      // ── Draw each iso-contour ────────────────────────────────────
      for (let li = 0; li < LEVELS; li++) {
        const level = minV + ((li + 0.5) / LEVELS) * (maxV - minV);
        // Alternate gold/navy-light tones subtly
        const frac = li / (LEVELS - 1);
        // Gold at peaks, muted blue at troughs
        const r = Math.round(lerp(60, 186, frac));
        const g = Math.round(lerp(90, 117, frac));
        const b = Math.round(lerp(130, 23, frac));
        const alpha = lerp(0.12, 0.45, frac);

        ctx.strokeStyle = `rgba(${r},${g},${b},${alpha})`;
        ctx.lineWidth   = lerp(0.4, 1.0, frac);
        ctx.lineCap     = "round";
        ctx.beginPath();

        const segs = marchSquares(grid, rows, cols, level);
        segs.forEach(([x0, y0, x1, y1]) => {
          ctx.moveTo(x0 * cw, y0 * ch);
          ctx.lineTo(x1 * cw, y1 * ch);
        });
        ctx.stroke();
      }

      // ── Subtle diagonal vignette from top-right (gold tint) ─────
      const dgrd = ctx.createLinearGradient(w, 0, 0, h);
      dgrd.addColorStop(0,   "rgba(186,117,23,0.07)");
      dgrd.addColorStop(0.5, "rgba(4,44,83,0.0)");
      dgrd.addColorStop(1,   "rgba(3,30,56,0.12)");
      ctx.fillStyle = dgrd;
      ctx.fillRect(0, 0, w, h);

      // ── Edge vignette ────────────────────────────────────────────
      const vig = ctx.createRadialGradient(w*0.5, h*0.5, h*0.15, w*0.5, h*0.5, h*0.9);
      vig.addColorStop(0, "rgba(0,0,0,0)");
      vig.addColorStop(1, "rgba(2,12,30,0.70)");
      ctx.fillStyle = vig;
      ctx.fillRect(0, 0, w, h);

      raf = requestAnimationFrame(render);
    };

    raf = requestAnimationFrame(render);
    return () => {
      cancelAnimationFrame(raf);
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
