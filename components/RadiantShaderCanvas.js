"use client";
import { useEffect, useRef } from "react";

const VERT = `
attribute vec2 a_pos;
void main() { gl_Position = vec4(a_pos, 0.0, 1.0); }
`;

const FRAG = `
precision highp float;
uniform float u_time;
uniform vec2  u_res;
uniform vec2  u_mouse;

// ── Smooth noise helpers ──────────────────────────────────────────────────
vec3 hash3(vec2 p) {
  vec3 q = vec3(dot(p, vec2(127.1, 311.7)),
                dot(p, vec2(269.5, 183.3)),
                dot(p, vec2(419.2, 371.9)));
  return fract(sin(q) * 43758.5453);
}
float noise(vec2 p) {
  vec2 i = floor(p);
  vec2 f = fract(p);
  vec2 u = f * f * (3.0 - 2.0 * f);
  return mix(mix(dot(hash3(i + vec2(0,0)).xy, f - vec2(0,0)),
                 dot(hash3(i + vec2(1,0)).xy, f - vec2(1,0)), u.x),
             mix(dot(hash3(i + vec2(0,1)).xy, f - vec2(0,1)),
                 dot(hash3(i + vec2(1,1)).xy, f - vec2(1,1)), u.x), u.y);
}
float fbm(vec2 p) {
  float v = 0.0, a = 0.5;
  for (int i = 0; i < 5; i++) {
    v += a * noise(p);
    p *= 2.3;
    a *= 0.5;
  }
  return v;
}

// ── Colour palette ────────────────────────────────────────────────────────
// navy-dark  #031e38   (3, 30, 56)
// navy       #042C53   (4, 44, 83)
// gold       #EF9F27   (239, 159, 39)
vec3 navyDark = vec3(0.012, 0.118, 0.220);
vec3 navy     = vec3(0.016, 0.173, 0.325);
vec3 gold     = vec3(0.937, 0.624, 0.153);

void main() {
  vec2 uv = gl_FragCoord.xy / u_res;
  vec2 st = uv * 2.0 - 1.0;
  st.x *= u_res.x / u_res.y;

  float t = u_time * 0.18;

  // Mouse influence (subtle warp)
  vec2 mouse = (u_mouse / u_res) * 2.0 - 1.0;
  mouse.y *= -1.0;
  float mDist = length(st - mouse * vec2(u_res.x / u_res.y, 1.0));
  float mWarp = 0.12 * exp(-mDist * 1.4);

  // Multi-octave noise warp
  vec2 q = vec2(fbm(st + t * 0.7), fbm(st + t * 0.5 + vec2(3.1, 5.7)));
  vec2 r = vec2(fbm(st + 1.7 * q + vec2(1.7, 9.2) + t * 0.3),
                fbm(st + 1.7 * q + vec2(8.3, 2.8) + t * 0.27));
  float f = fbm(st + 1.8 * r + mWarp * vec2(cos(t), sin(t)));

  // Gold blob (upper-left to center)
  vec2 goldCenter = vec2(-0.4 + 0.15 * sin(t * 0.6), 0.3 + 0.1 * cos(t * 0.4));
  float gBlob = exp(-3.5 * length(st - goldCenter));
  gBlob *= 0.55 + 0.45 * sin(f * 6.28 + t);

  // Navy mid-blob (lower-right)
  vec2 navyCenter = vec2(0.5 + 0.12 * cos(t * 0.5), -0.4 + 0.12 * sin(t * 0.7));
  float nBlob = exp(-3.0 * length(st - navyCenter));
  nBlob *= 0.4 + 0.4 * cos(f * 5.0 - t * 0.8);

  // Compose
  float blend = clamp(f * 1.2 + 0.4, 0.0, 1.0);
  vec3 col = mix(navyDark, navy, blend);
  col = mix(col, gold, gBlob * 0.55);
  col = mix(col, navy * 1.4, nBlob * 0.35);

  // Vignette
  float vig = 1.0 - 0.7 * pow(length(uv - 0.5) * 1.5, 2.0);
  col *= vig;

  // Subtle grain (cinematic)
  float grain = (hash3(uv + fract(t * 13.7)).x - 0.5) * 0.025;
  col += grain;

  gl_FragColor = vec4(clamp(col, 0.0, 1.0), 1.0);
}
`;

function compileShader(gl, type, src) {
  const sh = gl.createShader(type);
  gl.shaderSource(sh, src);
  gl.compileShader(sh);
  return sh;
}

export default function RadiantShaderCanvas({ className = "" }) {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const gl = canvas.getContext("webgl", { antialias: false, alpha: false });
    if (!gl) return; // fallback gracefully

    // compile & link
    const vs = compileShader(gl, gl.VERTEX_SHADER, VERT);
    const fs = compileShader(gl, gl.FRAGMENT_SHADER, FRAG);
    const prog = gl.createProgram();
    gl.attachShader(prog, vs);
    gl.attachShader(prog, fs);
    gl.linkProgram(prog);
    gl.useProgram(prog);

    // full-screen quad
    const buf = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buf);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1,-1, 1,-1, -1,1, 1,1]), gl.STATIC_DRAW);
    const aPos = gl.getAttribLocation(prog, "a_pos");
    gl.enableVertexAttribArray(aPos);
    gl.vertexAttribPointer(aPos, 2, gl.FLOAT, false, 0, 0);

    // uniforms
    const uTime  = gl.getUniformLocation(prog, "u_time");
    const uRes   = gl.getUniformLocation(prog, "u_res");
    const uMouse = gl.getUniformLocation(prog, "u_mouse");

    let mouse = { x: canvas.width / 2, y: canvas.height / 2 };
    const onMouse = (e) => {
      const r = canvas.getBoundingClientRect();
      mouse = { x: e.clientX - r.left, y: e.clientY - r.top };
    };
    window.addEventListener("mousemove", onMouse);

    let raf;
    const resize = () => {
      canvas.width  = canvas.clientWidth;
      canvas.height = canvas.clientHeight;
      gl.viewport(0, 0, canvas.width, canvas.height);
    };
    resize();
    const ro = new ResizeObserver(resize);
    ro.observe(canvas);

    const render = (t) => {
      gl.uniform1f(uTime,  t * 0.001);
      gl.uniform2f(uRes,   canvas.width, canvas.height);
      gl.uniform2f(uMouse, mouse.x, canvas.height - mouse.y);
      gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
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
