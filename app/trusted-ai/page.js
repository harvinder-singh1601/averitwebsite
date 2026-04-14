"use client";
import React, { useRef, useEffect, useState } from "react";
import { motion, useScroll, useTransform, useMotionValue, useMotionTemplate, AnimatePresence } from "framer-motion";
import Link from "next/link";
import MagneticButton from "@/components/MagneticButton";
import PremiumHeading from "@/components/PremiumHeading";
import Reveal from "@/components/Reveal";

// ─── FLOATING PARTICLES ───────────────────────────────────────────────────────
const FloatingParticles = ({ count = 25, color = "#EF9F27" }) => {
  const [particles, setParticles] = useState([]);
  useEffect(() => {
    setParticles(
      Array.from({ length: count }).map((_, i) => ({
        id: i,
        x: Math.random() * 100,
        y: Math.random() * 100,
        size: Math.random() * 2.5 + 1,
        duration: Math.random() * 18 + 16,
        delay: Math.random() * -18,
      }))
    );
  }, [count]);
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none z-0">
      {particles.map((p) => (
        <motion.div
          key={p.id}
          initial={{ x: `${p.x}%`, y: `${p.y}%`, opacity: 0 }}
          animate={{ y: [`${p.y}%`, `${p.y - 25}%`, `${p.y}%`], opacity: [0, 0.5, 0] }}
          transition={{ duration: p.duration, repeat: Infinity, delay: p.delay, ease: "easeInOut" }}
          style={{ width: p.size, height: p.size, backgroundColor: color, borderRadius: "50%", position: "absolute" }}
        />
      ))}
    </div>
  );
};

// ─── GLASS STAT CARD ──────────────────────────────────────────────────────────
const GlassStatCard = ({ value, label, icon, delay = 0 }) => (
  <motion.div
    initial={{ opacity: 0, y: 20, scale: 0.95 }}
    animate={{ opacity: 1, y: 0, scale: 1 }}
    transition={{ duration: 1, delay, ease: [0.16, 1, 0.3, 1] }}
    className="group relative flex items-center gap-4 px-6 py-5 rounded-2xl overflow-hidden cursor-default"
    style={{
      background: "rgba(255,255,255,0.08)",
      backdropFilter: "blur(20px)",
      border: "1px solid rgba(255,255,255,0.15)",
      boxShadow: "0 8px 32px rgba(0,0,0,0.3), inset 0 1px 0 rgba(255,255,255,0.1)",
    }}
  >
    <div className="text-3xl shrink-0 group-hover:scale-110 transition-transform duration-500">{icon}</div>
    <div>
      <div className="text-2xl font-black text-white leading-none">{value}</div>
      <div className="text-white/50 text-xs font-semibold uppercase tracking-widest mt-1">{label}</div>
    </div>
    {/* Hover glow */}
    <div className="absolute inset-0 bg-gradient-to-r from-gold/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
  </motion.div>
);

// ─── PILLAR CARD (Orinex-style Icon Card) ─────────────────────────────────────
const PillarCard = ({ icon, title, description, idx }) => {
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const handleMouseMove = ({ currentTarget, clientX, clientY }) => {
    const { left, top } = currentTarget.getBoundingClientRect();
    mouseX.set(clientX - left);
    mouseY.set(clientY - top);
  };
  return (
    <motion.div
      onMouseMove={handleMouseMove}
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 1, delay: idx * 0.1, ease: [0.16, 1, 0.3, 1] }}
      className="group relative p-8 rounded-[2.5rem] border border-navy/8 bg-white overflow-hidden cursor-default hover:border-gold/30 transition-all duration-700 hover:shadow-[0_20px_60px_rgba(4,44,83,0.1)]"
    >
      {/* Radial spotlight on hover */}
      <motion.div
        className="pointer-events-none absolute -inset-px opacity-0 transition duration-700 group-hover:opacity-100 z-0 rounded-[2.5rem]"
        style={{
          background: useMotionTemplate`radial-gradient(350px circle at ${mouseX}px ${mouseY}px, rgba(239,159,39,0.1), transparent 80%)`,
        }}
      />
      {/* Top accent line */}
      <div className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-gold/50 to-transparent scale-x-0 group-hover:scale-x-100 transition-transform duration-700 origin-left rounded-t-[2.5rem]" />

      <div className="relative z-10">
        <motion.div
          animate={{ y: [0, -6, 0] }}
          transition={{ duration: 4 + idx * 0.5, repeat: Infinity, ease: "easeInOut", delay: idx * 0.3 }}
          className="w-16 h-16 rounded-2xl flex items-center justify-center text-3xl mb-6 group-hover:scale-110 transition-transform duration-500"
          style={{ background: "linear-gradient(135deg, #fdf4e3, #faeeda)", boxShadow: "0 4px 20px rgba(239,159,39,0.15)" }}
        >
          {icon}
        </motion.div>
        <h3 className="text-xl font-bold text-navy mb-3 group-hover:text-gold transition-colors duration-500 font-[family-name:var(--font-display)]">{title}</h3>
        <p className="text-navy/55 text-sm leading-relaxed">{description}</p>
      </div>
    </motion.div>
  );
};

// ─── PROCESS STEP (Numbered, like Orinex "How It Works") ──────────────────────
const ProcessStep = ({ number, title, description, isActive, onClick }) => (
  <motion.div
    onClick={onClick}
    initial={{ opacity: 0, x: -30 }}
    whileInView={{ opacity: 1, x: 0 }}
    viewport={{ once: true }}
    transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
    className={`group flex gap-6 p-6 rounded-2xl cursor-pointer transition-all duration-500 ${
      isActive ? "bg-navy text-white shadow-[0_12px_40px_rgba(4,44,83,0.25)]" : "hover:bg-soft-bg"
    }`}
  >
    <div className={`shrink-0 text-5xl font-black leading-none font-[family-name:var(--font-display)] transition-colors duration-500 ${
      isActive ? "text-gold" : "text-navy/10 group-hover:text-gold/40"
    }`}>
      {String(number).padStart(2, "0")}
    </div>
    <div>
      <h4 className={`text-lg font-bold mb-2 font-[family-name:var(--font-display)] transition-colors duration-500 ${isActive ? "text-white" : "text-navy"}`}>{title}</h4>
      <p className={`text-sm leading-relaxed transition-colors duration-500 ${isActive ? "text-white/65" : "text-navy/50"}`}>{description}</p>
    </div>
  </motion.div>
);

// ─── TRUST METRIC BAR ─────────────────────────────────────────────────────────
const TrustMetric = ({ label, value, pct, delay = 0 }) => (
  <motion.div
    initial={{ opacity: 0, y: 20 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true }}
    transition={{ duration: 0.8, delay, ease: [0.16, 1, 0.3, 1] }}
    className="group"
  >
    <div className="flex justify-between items-end mb-3">
      <span className="text-sm font-bold text-navy/70 uppercase tracking-wider">{label}</span>
      <span className="text-2xl font-black text-gold font-[family-name:var(--font-display)]">{value}</span>
    </div>
    <div className="h-2 bg-navy/8 rounded-full overflow-hidden">
      <motion.div
        initial={{ width: 0 }}
        whileInView={{ width: `${pct}%` }}
        viewport={{ once: true }}
        transition={{ duration: 1.2, delay: delay + 0.3, ease: [0.16, 1, 0.3, 1] }}
        className="h-full rounded-full bg-gradient-to-r from-gold to-[#C89B53]"
      />
    </div>
  </motion.div>
);


// ─── CANVAS RINGS ──────────────────────────────────────────────────────────────
const ZONE_LABELS = ["Design", "Testing", "Governance", "Monitoring"];
const ZONE_RADII  = [50, 110, 170, 230];
const ZONE_SPEEDS = [1 - 1*0.055, 1 - 3*0.055, 1 - 6*0.055, 1 - 8*0.055];
const LABEL_OFFSET = -Math.PI * 0.72;

const CanvasRings = ({ activeRing }) => {
  const canvasRef = useRef(null);
  const angleRef  = useRef(0);
  const frameRef  = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    const W = canvas.width, H = canvas.height;
    const cx = W * 0.52, cy = H * 0.5;
    const RINGS = 10, BASE_R = 26, GAP = 24;

    const draw = () => {
      ctx.clearRect(0, 0, W, H);
      angleRef.current += 0.007;

      /* ── Arcs ── */
      for (let i = 0; i < RINGS; i++) {
        const r = BASE_R + i * GAP;
        const speed = 1 - i * 0.055;
        const start = angleRef.current * speed;
        const end   = start + Math.PI * 1.15;
        const zone  = Math.floor(i / 2.5);
        const lit   = activeRing === null || activeRing === zone;
        const alpha = (lit ? 1 : 0.18) * (1 - i * 0.07);

        ctx.beginPath();
        ctx.arc(cx, cy, r, start, end);
        ctx.strokeStyle = `rgba(239,159,39,${alpha})`;
        ctx.lineWidth   = lit ? 3 : 1.5;
        ctx.lineCap     = "round";
        ctx.shadowBlur  = lit ? 16 : 3;
        ctx.shadowColor = `rgba(239,159,39,${alpha * 0.8})`;
        ctx.stroke();
        ctx.shadowBlur  = 0;
      }

      frameRef.current = requestAnimationFrame(draw);
    };

    draw();
    return () => cancelAnimationFrame(frameRef.current);
  }, [activeRing]);

  return (
    <canvas
      ref={canvasRef}
      width={500}
      height={500}
      className="w-full h-full"
      style={{ display: "block" }}
    />
  );
};


// ═══════════════════════════════════════════════════════════════════
// MAIN PAGE
// ═══════════════════════════════════════════════════════════════════
export default function TrustedAIPage() {
  const heroRef = useRef(null);
  const { scrollYProgress } = useScroll({ target: heroRef, offset: ["start start", "end start"] });
  const heroY = useTransform(scrollYProgress, [0, 1], ["0%", "25%"]);
  const heroOpacity = useTransform(scrollYProgress, [0, 0.6], [1, 0]);

  const [activeStep, setActiveStep] = useState(0);
  const [activeAssuranceRing, setActiveAssuranceRing] = useState(null);

  const pillars = [
    { icon: "🔒", title: "Data Sovereignty", description: "You retain 100% ownership of your model weights and fine-tuned parameters. Zero third-party lock-in, ever." },
    { icon: "⚖️", title: "Ethical Alignment", description: "Automated bias-detection and fairness audits are embedded at every layer of the ingestion pipeline." },
    { icon: "👁️", title: "Operational Transparency", description: "Explainability by default. Every AI decision comes with a full reasoning audit trail you can present to regulators." },
    { icon: "🛡️", title: "Robust Security", description: "Zero-trust API layers and encrypted latent spaces fortified against next-generation AI-specific threats." },
    { icon: "📜", title: "Regulatory Compliance", description: "Built-in compliance engines for GDPR, EU AI Act, and region-specific frameworks — shipped, not bolted on." },
    { icon: "⚡", title: "Hallucination Defense", description: "Fact-checking layers and cross-reference protocols that filter out AI fabrications before they reach your users." },
  ];

  const processSteps = [
    { title: "Architecture Audit", description: "We begin with a deep-dive audit of your existing or planned AI systems, mapping every point of risk, opacity, and compliance exposure." },
    { title: "Governance Blueprint", description: "We design and document your AI Governance Framework — policies, access controls, and escalation protocols tailored to your sector." },
    { title: "Safe Deployment", description: "Every model goes live through our staged rollout process — sandbox testing, red-team adversarial checks, and canary deployment." },
    { title: "Continuous Monitoring", description: "Post-deployment, our monitoring suite watches for drift, anomalies, and model degradation — alerting your team in real time." },
  ];

  return (
    <main className="relative bg-white text-navy font-sans overflow-x-hidden">

      {/* ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
          SECTION 1: CINEMATIC HERO
      ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━ */}
      <section ref={heroRef} className="relative w-full min-h-screen flex items-center justify-center overflow-hidden bg-[#010B18]">
        {/* Parallax Background with Ken Burns zoom + shimmer */}
        <motion.div style={{ y: heroY }} className="absolute inset-0 z-0">
          <motion.div
            animate={{ scale: [1.05, 1.15, 1.05], x: ["0%", "2%", "0%"] }}
            transition={{ duration: 20, repeat: Infinity, ease: "easeInOut" }}
            className="w-full h-full"
            style={{
              backgroundImage: "url('/retrofit_trust_hero.png')",
              backgroundSize: "cover",
              backgroundPosition: "center",
              filter: "brightness(0.65) contrast(1.15) saturate(0.85)",
            }}
          />
        </motion.div>

        {/* Animated gold radial glow pulse */}
        <motion.div
          animate={{ opacity: [0.15, 0.35, 0.15], scale: [1, 1.2, 1] }}
          transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
          className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[800px] h-[400px] rounded-full z-[5] pointer-events-none"
          style={{
            background: "radial-gradient(ellipse at center, rgba(239,159,39,0.25) 0%, transparent 70%)",
            filter: "blur(40px)",
          }}
        />

        {/* Scanline shimmer overlay */}
        <div
          className="absolute inset-0 z-[6] pointer-events-none opacity-[0.04]"
          style={{
            backgroundImage: "repeating-linear-gradient(0deg, transparent, transparent 2px, rgba(255,255,255,1) 2px, rgba(255,255,255,1) 3px)",
            backgroundSize: "100% 4px",
          }}
        />

        {/* Dark Overlays */}
        <div className="absolute inset-0 bg-gradient-to-b from-[#010B18]/70 via-[#010B18]/30 to-[#010B18]/85 z-[7]" />
        <div className="absolute inset-0 bg-gradient-to-r from-[#010B18]/70 via-transparent to-transparent z-[7]" />

        {/* Gold mesh grid */}
        <div className="absolute inset-0 z-[8] opacity-[0.06]"
          style={{
            backgroundImage: `linear-gradient(rgba(239,159,39,1) 1px, transparent 1px), linear-gradient(90deg, rgba(239,159,39,1) 1px, transparent 1px)`,
            backgroundSize: "80px 80px",
          }}
        />

        <FloatingParticles count={40} color="#EF9F27" />

        {/* Content */}
        <motion.div style={{ opacity: heroOpacity }} className="relative z-20 w-full max-w-[1200px] mx-auto px-6 sm:px-16 pt-40 pb-24 flex flex-col items-center text-center">
          {/* Centered Text */}
          <div className="flex flex-col items-center">

            {/* Heading */}
            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1.2, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
              className="text-[3rem] sm:text-[4rem] lg:text-[5rem] font-black text-white leading-[1.08] tracking-tight mb-8 font-[family-name:var(--font-display)]"
            >
              Trusted AI{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-b from-[#EF9F27] via-[#C89B53] to-[#8f6828] drop-shadow-md italic pr-4">
                by Design.
              </span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, delay: 0.25, ease: [0.16, 1, 0.3, 1] }}
              className="text-xl md:text-2xl text-white/65 leading-relaxed max-w-5xl mx-auto mb-12 font-light text-balance"
            >
              We engineer safety, transparency, and control into AI systems before they go live—so enterprises can scale AI with confidence, not contingency plans.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, delay: 0.35, ease: [0.16, 1, 0.3, 1] }}
              className="flex flex-wrap justify-center gap-4"
            >
              <MagneticButton href="/contact" variant="gold">
                Start with an AI Readiness &amp; Risk Audit
              </MagneticButton>

              <MagneticButton href="#framework" variant="navy" iconColor="white">
                Explore the Trusted AI Framework
              </MagneticButton>
            </motion.div>
          </div>
        </motion.div>


      </section>


      {/* ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
          SECTION 2: THE HIDDEN RISK (Redesigned Premium Layout - Navy/Gold Theme)
      ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━ */}
      <section className="relative w-full pt-16 pb-16 px-6 bg-[#f8f9fa] overflow-hidden">
        {/* Premium mesh background */}
        <div className="absolute inset-0 z-0"
          style={{
            backgroundImage: `radial-gradient(#e5e7eb 1px, transparent 1px)`,
            backgroundSize: "40px 40px"
          }}
        />
        <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-b from-[#f8f9fa] via-transparent to-[#f8f9fa] pointer-events-none z-0" />
        {/* Subtle Gold / Navy Background Glows */}
        <div className="absolute -right-[20%] top-[10%] w-[800px] h-[800px] bg-gold/5 rounded-full blur-[120px] pointer-events-none z-0" />
        <div className="absolute -left-[10%] bottom-[10%] w-[600px] h-[600px] bg-navy/5 rounded-full blur-[100px] pointer-events-none z-0" />

        <div className="max-w-[1300px] mx-auto relative z-10">
          {/* Header */}
          <div className="text-center mb-20 md:mb-32">

            <Reveal delay={0.1}>
              <h2 className="text-5xl md:text-6xl lg:text-[5.5rem] font-black text-navy leading-[1.05] tracking-tighter mb-8 font-[family-name:var(--font-display)]">
                The Real Risk:{" "}
                <span className="text-transparent bg-clip-text bg-gradient-to-b from-[#EF9F27] via-[#C89B53] to-[#8f6828] drop-shadow-md italic pr-4">Uncontrolled AI.</span>
              </h2>
            </Reveal>
          </div>

          {/* Azzle-Style Premium Connected 4-Column Row */}
          <div className="w-full rounded-3xl border border-navy/10 overflow-hidden bg-white shadow-sm flex flex-col lg:flex-row mt-12">
            {[
              {
                icon: (
                  <svg className="w-10 h-10" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M12 2L15.09 8.26L22 9.27L17 14.14L18.18 21.02L12 17.77L5.82 21.02L7 14.14L2 9.27L8.91 8.26L12 2Z" />
                  </svg>
                ),
                problem: "Unexplainable AI Outputs",
                consequence: "AI systems producing outputs no one can explain, causing massive brand damage from hallucinations or biased decisions.",
              },
              {
                icon: (
                  <svg className="w-10 h-10" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M12 2C6.48 2 2 6.48 2 12C2 17.52 6.48 22 12 22C17.52 22 22 17.52 22 12C22 6.48 17.52 2 12 2ZM11 19.93C7.05 19.43 4 16.05 4 12C4 7.95 7.05 4.57 11 4.07V19.93ZM13 4.07C16.95 4.57 20 7.95 20 12C20 16.05 16.95 19.43 13 19.93V4.07Z" />
                  </svg>
                ),
                problem: "Data Privacy Breaches",
                consequence: "Models silently interacting with sensitive and regulated data, triggering regulatory exposure, audit failures, and heavy fines.",
              },
              {
                icon: (
                  <svg className="w-10 h-10" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M21 3H3C2.44772 3 2 3.44772 2 4V20C2 20.5523 2.44772 21 3 21H21C21.5523 21 22 20.5523 22 20V4C22 3.44772 21.5523 3 21 3ZM20 19H4V5H20V19ZM11 11H7V13H11V11ZM17 11H13V13H17V11Z" />
                  </svg>
                ),
                problem: "Autonomous Agents Gone Rogue",
                consequence: "Agents acting entirely beyond their intended scope, leading to costly rollbacks, rewrites, or complete system shutdowns.",
              },
              {
                icon: (
                  <svg className="w-10 h-10" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M12 1L3 5V11C3 16.55 6.84 21.74 12 23C17.16 21.74 21 16.55 21 11V5L12 1ZM12 20.91C8.05 19.78 5 15.65 5 11.23V6.3L12 3.19L19 6.3V11.23C19 15.65 15.95 19.78 12 20.91ZM10.59 15L7.05 11.46L8.46 10.05L10.59 12.17L15.54 7.22L16.95 8.64L10.59 15Z" />
                  </svg>
                ),
                problem: "Reactive Compliance Teams",
                consequence: "Compliance brought in only after a crisis surfaces, causing intense internal resistance and stalling enterprise adoption.",
              }
            ].map((item, i) => (
              <Reveal key={i} delay={0.1 + i * 0.1} y={30} className="flex-1">
                <div 
                  className="group relative h-full py-12 px-10 transition-colors duration-500 flex flex-col justify-between overflow-hidden"
                >
                  {/* Absolute positioning background hover */}
                  <div className="absolute inset-0 bg-navy opacity-0 group-hover:opacity-100 transition-opacity duration-500 z-0" />

                  <div className="relative z-10 flex flex-col items-center text-center">
                    <div className="w-14 h-14 rounded-2xl bg-navy/5 group-hover:bg-white/10 flex items-center justify-center text-navy transition-colors duration-500 group-hover:text-gold mb-8">
                      <div className="transform transition-transform duration-[800ms] group-hover:rotate-[360deg]">
                        {item.icon}
                      </div>
                    </div>
                    
                    <h3 className="text-xl md:text-2xl font-bold text-navy leading-snug mb-4 group-hover:text-white transition-colors duration-500 font-[family-name:var(--font-display)]">
                      {item.problem}
                    </h3>

                    <p className="text-sm md:text-base text-navy/60 leading-relaxed font-medium group-hover:text-white/60 transition-colors duration-500">
                      {item.consequence}
                    </p>
                  </div>

                  {/* Premium Faded Dividers */}
                  {i !== 3 && (
                    <>
                      {/* Desktop Divider */}
                      <div className="hidden lg:block absolute right-0 top-[15%] bottom-[15%] w-[1px] z-20">
                         {/* Resting State */}
                         <div className="absolute inset-0 bg-gradient-to-b from-transparent via-navy/15 to-transparent group-hover:opacity-0 transition-opacity duration-700" />
                         {/* Hover State */}
                         <div className="absolute inset-0 bg-gradient-to-b from-transparent via-gold/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-700" />
                      </div>
                      
                      {/* Mobile Divider */}
                      <div className="lg:hidden absolute bottom-0 left-[15%] right-[15%] h-[1px] z-20">
                         {/* Resting State */}
                         <div className="absolute inset-0 bg-gradient-to-r from-transparent via-navy/15 to-transparent group-hover:opacity-0 transition-opacity duration-700" />
                         {/* Hover State */}
                         <div className="absolute inset-0 bg-gradient-to-r from-transparent via-gold/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-700" />
                      </div>
                    </>
                  )}
                </div>
              </Reveal>
            ))}
          </div>

          {/* Standardized Bottom Tagline */}
          <div className="mt-16 flex flex-col items-center overflow-hidden">
            <motion.div 
              initial={{ y: 50, opacity: 0 }}
              whileInView={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.4, duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
              className="flex flex-col items-center gap-4 w-full"
            >
              <span className="text-navy/40 text-[11px] sm:text-[13px] font-bold tracking-[0.4em] uppercase text-center max-w-4xl leading-loose pb-2 px-6">
                Most enterprises are deploying AI without the architectural foundations to make it safe, auditable, or stable under pressure.
              </span>
              <div className="w-1 h-12 bg-gradient-to-b from-gold to-transparent opacity-50" />
            </motion.div>
          </div>
        </div>
      </section>


      {/* ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
          SECTION 3: YOU CAN'T RETROFIT TRUST (Timeline/Axis Layout)
      ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━ */}
      <section className="relative w-full pt-16 pb-16 px-6 bg-navy overflow-hidden">
        {/* Abstract Cinematic Background */}
        <div className="absolute top-0 right-[10%] w-[600px] h-[600px] bg-gold/5 rounded-full blur-[120px] pointer-events-none z-0" />
        <div className="absolute bottom-[-10%] left-[-10%] w-[800px] h-[800px] bg-red-500/5 rounded-full blur-[150px] pointer-events-none z-0" />
        <div className="absolute inset-0 bg-[url('/noise.png')] opacity-10 mix-blend-overlay pointer-events-none z-0" />

        <div className="max-w-[1300px] mx-auto relative z-10">
          
          {/* Header */}
          <div className="text-center mb-16 md:mb-20">
            <Reveal>
              <h2 className="text-4xl md:text-5xl lg:text-[4.8rem] font-black text-white leading-[1.05] tracking-tight mb-8 font-[family-name:var(--font-display)]">
                Trust Must Be <span className="text-transparent bg-clip-text bg-gradient-to-b from-[#EF9F27] via-[#C89B53] to-[#8f6828] drop-shadow-md italic pr-4">Built Early</span>
              </h2>
            </Reveal>
          </div>

          {/* Central Axis Typography Layout */}
          <div className="relative max-w-[1300px] mx-auto mb-20 mt-4 font-[family-name:var(--font-display)]">
            {/* The Glowing Vertical Trunk */}
            <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-[1px] bg-gradient-to-b from-transparent via-gold/40 to-transparent md:-translate-x-1/2" />

            {/* Global Column Headers (Hidden on Mobile, Visible on Desktop) */}
            <div className="hidden md:flex w-full mb-12 relative px-4 md:px-0">
              <div className="w-1/2 md:pr-8 md:text-right text-left">
                <span className="inline-block px-4 py-1.5 rounded-full border border-white/20 bg-white/5 text-white/50 text-xs font-bold uppercase tracking-[0.2em]">
                  The Common Mistake
                </span>
              </div>
              <div className="w-1/2 md:pl-8 text-left">
                <span className="inline-block px-4 py-1.5 rounded-full border border-red-500/20 bg-red-500/5 text-red-400 text-xs font-bold uppercase tracking-[0.2em]">
                  The Hidden Cost
                </span>
              </div>
            </div>

            {/* Mapped Timeline Rows */}
            <div className="flex flex-col gap-6 md:gap-8">
              {[
                {
                  mistake: "Adding guardrails after models are deployed",
                  cost: "Fragile systems that resist change"
                },
                {
                  mistake: "Introducing explainability only when auditors ask",
                  cost: "Expensive re-architecture instead of incremental fixes"
                },
                {
                  mistake: "Applying human oversight after incidents occur",
                  cost: "Downtime, rollbacks, and loss of stakeholder confidence"
                },
                {
                  mistake: "Rewriting data handling once customers raise concerns",
                  cost: "Compliance gaps that cannot be patched without rebuilding core workflows"
                }
              ].map((pair, i) => (
                <Reveal key={i} delay={i * 0.1}>
                  <div className="flex flex-col md:flex-row w-full items-center relative">
                    
                    {/* Left Side: The Mistake */}
                    <div className="w-full md:w-1/2 pl-12 md:pl-0 md:pr-8 py-3 md:text-right text-left peer/left group/left z-20 cursor-default">
                      {/* Mobile-only header */}
                      <span className="md:hidden block text-white/30 text-[10px] uppercase tracking-[0.2em] font-bold mb-2">
                        The Mistake
                      </span>
                      <p className="text-white/50 text-lg lg:text-xl font-light leading-relaxed group-hover/left:text-white group-hover/left:drop-shadow-[0_0_12px_rgba(255,255,255,0.4)] transition-all duration-500 md:whitespace-nowrap">
                        {pair.mistake}
                      </p>
                    </div>

                    {/* Right Side: The Cost */}
                    <div className="w-full md:w-1/2 pl-12 md:pl-8 mt-6 md:mt-0 py-3 relative peer/right group/right z-20 cursor-default">
                      {/* Mobile-only header */}
                      <span className="md:hidden block text-red-400 text-[10px] uppercase tracking-[0.2em] font-bold mb-2 mt-4 border-t border-white/5 pt-4">
                        The Cost
                      </span>
                      <p className="text-white/50 text-lg lg:text-xl font-light leading-relaxed group-hover/right:text-gold group-hover/right:drop-shadow-[0_0_12px_rgba(239,159,39,0.4)] transition-all duration-500 md:whitespace-nowrap">
                        {pair.cost}
                      </p>
                    </div>

                    {/* Glowing Node on the axis (Reacts to peers) */}
                    <div className="absolute left-4 md:left-1/2 top-1/2 w-3 h-3 rounded-full bg-navy border-[2px] border-white/20 md:-translate-x-1/2 -translate-y-1/2 transition-all duration-500 z-10
                      peer-hover/left:scale-[1.8] peer-hover/left:border-white peer-hover/left:shadow-[0_0_15px_rgba(255,255,255,0.6)]
                      peer-hover/right:scale-[1.8] peer-hover/right:border-gold peer-hover/right:shadow-[0_0_15px_rgba(239,159,39,0.6)]" 
                    />
                    
                  </div>
                </Reveal>
              ))}
            </div>
          </div>

          {/* Standardized Bottom Tagline */}
          <div className="mt-16 flex flex-col items-center overflow-hidden">
            <motion.div 
              initial={{ y: 50, opacity: 0 }}
              whileInView={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.4, duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
              className="flex flex-col items-center gap-4 w-full"
            >
              <span className="text-white/40 text-[11px] sm:text-[13px] font-bold tracking-[0.4em] uppercase text-center max-w-4xl leading-loose pb-2 px-6">
                Most AI incidents don't happen at launch. They happen when unsafe assumptions harden into production dependencies.
              </span>
              <div className="w-1 h-12 bg-gradient-to-b from-gold to-transparent opacity-50" />
            </motion.div>
          </div>
          
        </div>
      </section>


      {/* ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
          SECTION 4: AI ASSURANCE (THE MISSING DISCIPLINE)
      ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━ */}
      <section className="relative w-full pt-20 pb-16 px-6 bg-white overflow-hidden">
        {/* Subtle decorative background elements */}
        <div className="absolute top-0 right-0 w-1/2 h-full bg-gradient-to-l from-gold/5 to-transparent pointer-events-none z-0" />
        <div className="absolute top-[20%] -left-[10%] w-[500px] h-[500px] bg-navy/5 rounded-full blur-[100px] pointer-events-none z-0" />

        <div className="max-w-[1300px] mx-auto relative z-10">
          {/* Header left-aligned and tighter */}
          <div className="text-left mb-16 max-w-4xl">
            <Reveal delay={0.1}>
              <h2 className="text-5xl md:text-6xl lg:text-7xl font-black text-navy leading-[1.05] tracking-tight mb-8 font-[family-name:var(--font-display)] text-balance">
                AI Assurance: <br />
                <span className="text-transparent bg-clip-text bg-gradient-to-b from-[#EF9F27] via-[#C89B53] to-[#8f6828] drop-shadow-md italic pr-12 -mr-8 inline-block">
                  From Compliance to
                </span>{" "}
                <span className="text-transparent bg-clip-text bg-gradient-to-b from-[#EF9F27] via-[#C89B53] to-[#8f6828] drop-shadow-md italic pr-12 -mr-8 inline-block">
                  Operational Confidence
                </span>
              </h2>
            </Reveal>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-[2fr_3fr] gap-8 lg:gap-12 items-center">
            
            {/* Left: Content */}
            <div className="lg:-mt-24">


              {/* Spans List */}
              <div className="space-y-6 mb-12">
                {[
                  { title: "Design Review & Risk Classification", ringId: 0 },
                  { title: "System-Level Testing & Adversarial Eval", ringId: 1 },
                  { title: "Governance Controls & Human Oversight", ringId: 2 },
                  { title: "Continuous Monitoring After Deployment", ringId: 3 }
                ].map((item, idx) => (
                  <Reveal key={idx} delay={0.3 + idx * 0.1}>
                    <div 
                      onMouseEnter={() => setActiveAssuranceRing(item.ringId)}
                      onMouseLeave={() => setActiveAssuranceRing(null)}
                      className="flex items-center gap-4 group cursor-pointer"
                    >
                      <motion.div 
                        animate={{ width: activeAssuranceRing === item.ringId ? 56 : 40, backgroundColor: activeAssuranceRing === item.ringId ? "#EF9F27" : "rgba(239,159,39,0.3)" }}
                        className="h-[2px]" 
                      />
                      <span className={`text-lg font-bold transition-all duration-300 tracking-tight ${
                        activeAssuranceRing === item.ringId ? "text-navy scale-105" : "text-navy/50"
                      }`}>
                        {item.title}
                      </span>
                    </div>
                  </Reveal>
                ))}
              </div>

              <Reveal delay={0.7}>
                <div className="p-6 rounded-2xl bg-navy text-white shadow-[0_20px_50px_rgba(4,44,83,0.15)] relative overflow-hidden group">
                  <div className="absolute top-0 right-0 w-32 h-32 bg-gold/10 rounded-full -mr-16 -mt-16 blur-3xl group-hover:bg-gold/20 transition-all duration-700" />
                  <p className="relative z-10 text-white/80 leading-relaxed italic">
                    "Averit embeds AI Assurance into the system lifecycle itself—because trust earned after deployment is usually too late."
                  </p>
                </div>
              </Reveal>
            </div>

            {/* Right: Canvas Ring Animation (Reference Style) */}
            <div className="relative w-full aspect-square flex items-center justify-center overflow-hidden -mt-12 lg:-mt-20">
              {/* Subtle radial glow from center */}
              <motion.div
                animate={{ opacity: [0.2, 0.5, 0.2] }}
                transition={{ duration: 4, repeat: Infinity }}
                className="absolute inset-0 pointer-events-none"
                style={{ background: 'radial-gradient(ellipse at 52% 50%, rgba(239,159,39,0.15) 0%, transparent 60%)' }}
              />
              {/* The Canvas Animation */}
              <div className="absolute inset-0">
                <CanvasRings activeRing={activeAssuranceRing} />
              </div>
            </div>
          </div>

          {/* Standardized Bottom Tagline */}
          <div className="mt-16 flex flex-col items-center overflow-hidden">
            <motion.div 
              initial={{ y: 50, opacity: 0 }}
              whileInView={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.4, duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
              className="flex flex-col items-center gap-4 w-full"
            >
              <span className="text-navy/40 text-[11px] sm:text-[13px] font-bold tracking-[0.4em] uppercase text-center max-w-5xl leading-loose pb-2 px-6">
                AI Assurance is the discipline of ensuring AI systems are safe, reliable, and fit for purpose in real-world conditions. It is an engineering responsibility.
              </span>
              <div className="w-1 h-12 bg-gradient-to-b from-gold to-transparent opacity-50" />
            </motion.div>
          </div>
        </div>
      </section>

      {/* ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
          SECTION 4.5: BLACK BOX VS GLASS BOX (Immersive Background)
      ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━ */}
      <section className="relative w-full min-h-[90vh] flex items-center justify-center pt-20 pb-32 px-6 bg-[#010B18] overflow-hidden">
        {/* Full-width Immersive Background Image - Brighter for maximum visibility */}
        <div className="absolute inset-0 z-0 bg-[#010712]">
          <img 
            src="/black_vs_glass_box_bg.png" 
            alt="Black Box vs Glass Box Comparison" 
            className="w-full h-full object-cover opacity-100"
          />
          {/* Extremely light overlay just to blend edges */}
          <div className="absolute inset-0 bg-black/15" />
        </div>

        <div className="max-w-[1300px] mx-auto relative z-10 text-center drop-shadow-[0_10px_30px_rgba(0,0,0,0.8)]">
          <Reveal delay={0.1}>
            <h2 className="text-5xl md:text-6xl lg:text-7xl font-black text-white leading-[1.05] tracking-tight mb-12 font-[family-name:var(--font-display)] drop-shadow-2xl">
              From Black Box AI to <span className="text-transparent bg-clip-text bg-gradient-to-b from-[#EF9F27] via-[#C89B53] to-[#8f6828] drop-shadow-md italic px-[0.3em] -mx-[0.3em]">Glass&nbsp;Box&nbsp;Systems.</span>
            </h2>
          </Reveal>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 mt-20 max-w-5xl mx-auto backdrop-blur-[2px] p-8 rounded-3xl bg-black/5">
            <Reveal delay={0.3} x={-20}>
              <div className="text-left space-y-6">
                <h3 className="text-gold text-2xl font-black uppercase tracking-widest font-[family-name:var(--font-display)]">Black Box AI</h3>
                <div className="space-y-4">
                  {[
                    "Optimized for speed to demo",
                    "Opaque decision-making",
                    "Reactive risk handling",
                    "Fragile under regulation and scale"
                  ].map((text, i) => (
                    <div key={i} className="flex gap-4 items-center">
                        <span className="text-red-500 font-bold text-xl drop-shadow-lg">✕</span>
                        <span className="text-white text-lg font-medium tracking-wide drop-shadow-md">{text}</span>
                    </div>
                  ))}
                </div>
              </div>
            </Reveal>

            <Reveal delay={0.5} x={20}>
              <div className="text-left space-y-6">
                <h3 className="text-gold text-2xl font-black uppercase tracking-widest font-[family-name:var(--font-display)]">Glass Box AI</h3>
                <div className="space-y-4">
                  {[
                    "Designed for safe scale",
                    "Transparent and explainable by default",
                    "Governed, observable, and controllable",
                    "Built to withstand audits, incidents, and growth"
                  ].map((text, i) => (
                    <div key={i} className="flex gap-4 items-center">
                        <span className="text-gold text-xl drop-shadow-lg">✓</span>
                        <span className="text-white text-lg font-medium tracking-wide drop-shadow-md">{text}</span>
                    </div>
                  ))}
                </div>
              </div>
            </Reveal>
          </div>

          <Reveal delay={0.7} y={30}>
            <div className="mt-8">
              <h3 className="text-2xl md:text-3xl font-light text-white leading-relaxed tracking-wide italic">
                “We don’t ship AI and hope it behaves.”
              </h3>
              <p className="text-gold font-bold text-xl md:text-2xl mt-4 uppercase tracking-[0.2em]">
                We engineer systems that are accountable by design.
              </p>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
          SECTION 4.8: THE FOUR PILLARS (Board-level Clarity - Pattern Match)
      ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━ */}
      <section className="relative w-full pt-24 pb-16 px-6 bg-[#f8f9fa] overflow-hidden border-t border-navy/5">
         {/* Premium mesh background matching Section 2 */}
         <div className="absolute inset-0 z-0"
          style={{
            backgroundImage: `radial-gradient(#e5e7eb 1px, transparent 1px)`,
            backgroundSize: "40px 40px"
          }}
        />
        <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-b from-[#f8f9fa] via-transparent to-[#f8f9fa] pointer-events-none z-0" />
        
        <div className="max-w-[1300px] mx-auto relative z-10 text-center">
          <div className="text-center mb-16">
            <Reveal>
              <h2 className="text-5xl md:text-6xl lg:text-7xl font-black text-navy leading-[1.05] tracking-tight mb-8 font-[family-name:var(--font-display)]">
                The Four Pillars of <span className="text-transparent bg-clip-text bg-gradient-to-b from-[#EF9F27] via-[#C89B53] to-[#8f6828] drop-shadow-md italic pr-4">Trusted AI.</span>
              </h2>
            </Reveal>
          </div>

          {/* Connected 4-Column Row Pattern Match - Compact size with Staggered Reveal */}
          <div className="w-full max-w-6xl mx-auto rounded-[2.5rem] border border-navy/10 overflow-hidden bg-white shadow-sm flex flex-col lg:flex-row mt-12">
            {[
              {
                title: "Security & Privacy",
                icon: (
                  <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
                  </svg>
                ),
                promise: "Your data is isolated, protected, and never treated casually.",
                tag: "PRIVACY FIRST"
              },
              {
                title: "Safety & Reliability",
                icon: (
                  <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                  </svg>
                ),
                promise: "AI that understands its limits and fails safely.",
                tag: "KILL SWITCH READY"
              },
              {
                title: "Fairness & Bias",
                icon: (
                  <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 6l3 1m0 0l-3 9a5.002 5.002 0 006.001 0M6 7l3 9M6 7l6-2m6 2l3-1m-3 1l-3 9a5.002 5.002 0 006.001 0M18 7l3 9m-3-9l-6-2m0-2v2m0 16V5m0 16H9m3 0h3" />
                  </svg>
                ),
                promise: "Decisions you can defend — to regulators and customers.",
                tag: "AUDITED"
              },
              {
                title: "Transparency",
                icon: (
                  <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                  </svg>
                ),
                promise: "No black boxes. Ever. Full explainability.",
                tag: "GLASS BOX"
              }
            ].map((pillar, i) => (
              <Reveal key={i} delay={0.1 + i * 0.1} y={30} className="flex-1">
                <div 
                  className="group relative h-full py-10 px-8 transition-all duration-500 flex flex-col justify-between overflow-hidden"
                >
                  {/* Absolute positioning background hover */}
                  <div className="absolute inset-0 bg-navy opacity-0 group-hover:opacity-100 transition-opacity duration-500 z-0" />

                  <div className="relative z-10 flex flex-col items-center text-center">
                    <div className="w-12 h-12 rounded-xl bg-navy/5 group-hover:bg-white/10 flex items-center justify-center text-navy transition-colors duration-500 group-hover:text-gold mb-6">
                      <div className="transform transition-transform duration-[800ms] group-hover:rotate-[360deg]">
                        {pillar.icon}
                      </div>
                    </div>
                    
                    <h3 className="text-xl font-bold text-navy leading-snug mb-3 group-hover:text-white transition-colors duration-500 font-[family-name:var(--font-display)]">
                      {pillar.title}
                    </h3>

                    <p className="text-sm text-navy/50 leading-relaxed font-medium mb-6 group-hover:text-white/60 transition-colors duration-500">
                      {pillar.promise}
                    </p>
                  </div>

                <div className="relative z-10 mt-auto overflow-hidden text-center">
                  <div className="transform translate-y-8 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-500 ease-out">
                    <span className="inline-block px-4 py-1.5 rounded-full bg-navy/5 text-navy/40 text-[10px] font-black tracking-[0.2em] uppercase group-hover:bg-white/10 group-hover:text-gold transition-colors duration-500">
                      {pillar.tag}
                    </span>
                  </div>
                </div>

                {/* Premium Faded Dividers */}
                {i !== 3 && (
                  <>
                    <div className="hidden lg:block absolute right-0 top-[15%] bottom-[15%] w-[1px] z-20">
                       <div className="absolute inset-0 bg-gradient-to-b from-transparent via-navy/15 to-transparent group-hover:opacity-0 transition-opacity duration-700" />
                       <div className="absolute inset-0 bg-gradient-to-b from-transparent via-gold/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-700" />
                    </div>
                    <div className="lg:hidden absolute bottom-0 left-[15%] right-[15%] h-[1px] z-20">
                       <div className="absolute inset-0 bg-gradient-to-r from-transparent via-navy/15 to-transparent group-hover:opacity-0 transition-opacity duration-700" />
                       <div className="absolute inset-0 bg-gradient-to-r from-transparent via-gold/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-700" />
                    </div>
                  </>
                )}
              </div>
            </Reveal>
            ))}
          </div>

          {/* Standardized Bottom Tagline */}
          <div className="mt-20 flex flex-col items-center overflow-hidden">
            <motion.div 
              initial={{ y: 50, opacity: 0 }}
              whileInView={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.4, duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
              className="flex flex-col items-center gap-4 w-full"
            >
              <span className="text-navy/40 text-[11px] sm:text-[13px] font-bold tracking-[0.4em] uppercase text-center max-w-5xl leading-loose pb-2 px-6">
                A framework for board-level clarity and engineering rigor, ensuring your AI systems are secure, auditable, and accountable.
              </span>
              <div className="w-1 h-12 bg-gradient-to-b from-gold to-transparent opacity-50" />
            </motion.div>
          </div>
        </div>
      </section>

      {/* ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
          SECTION 4.9: THE KILL SWITCH (Aivox Split Layout Pattern)
      ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━ */}
      <section className="relative w-full pt-16 pb-24 px-6 bg-white overflow-hidden">
        {/* Subtle decorative elements */}
        <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-gold/5 rounded-full blur-[100px] pointer-events-none z-0" />
        <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-navy/5 rounded-full blur-[80px] pointer-events-none z-0" />

        <div className="max-w-[1300px] mx-auto relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-[40%_60%] gap-16 items-center">
            
            {/* Left: Content */}
            <div className="space-y-8">
              <Reveal delay={0.1}>
                <h2 className="text-4xl md:text-5xl lg:text-6xl font-black text-navy leading-[1.1] tracking-tight font-[family-name:var(--font-display)]">
                  Control Is Not Optional. <br />
                  <span className="text-transparent bg-clip-text bg-gradient-to-b from-[#EF9F27] via-[#C89B53] to-[#8f6828] drop-shadow-md italic pr-4">
                    It’s Engineered.
                  </span>
                </h2>
              </Reveal>

              <Reveal delay={0.2}>
                <div className="space-y-6">
                  <p className="text-navy/60 text-xl md:text-2xl font-light leading-relaxed">
                    Every AI system Averit deploys includes a <span className="text-navy font-bold">Kill Switch</span>—a real, enforceable control available to both client and agency.
                  </p>
                  <div className="pt-4 border-t border-navy/10">
                    <p className="text-sm font-black text-navy uppercase tracking-[0.2em] mb-2 opacity-40">The Mandate</p>
                    <p className="text-lg font-bold text-navy italic">
                      "This is not theoretical governance. <br className="hidden sm:block" /> This is operational control."
                    </p>
                  </div>
                </div>
              </Reveal>

              <Reveal delay={0.3}>
                <MagneticButton href="/contact" variant="gold" className="!px-10 !py-6 !text-sm shadow-[0_20px_50px_rgba(239,159,39,0.25)]">
                  View Readiness Charter
                </MagneticButton>
              </Reveal>

            </div>

            {/* Right: The Card Grid (Oversized, High-Impact) */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 relative">
              {/* Card 1: Triggers - Navy */}
              <Reveal delay={0.4} className="h-full">
                <div className="group relative h-full p-10 rounded-[2.8rem] bg-navy text-white overflow-hidden shadow-2xl hover:-translate-y-2 transition-all duration-500">
                  <div className="absolute top-0 right-0 w-32 h-32 bg-white/5 rounded-full -mr-16 -mt-16 blur-2xl group-hover:bg-gold/10 transition-all duration-700" />
                  <div className="relative z-10 flex flex-col items-center text-center">
                    <div className="w-14 h-14 rounded-2xl bg-white/10 flex items-center justify-center text-gold mb-8 shadow-inner">
                      <div className="transform transition-transform duration-[800ms] group-hover:rotate-[360deg]">
                        <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
                        </svg>
                      </div>
                    </div>
                    <h3 className="text-3xl font-black mb-4 font-[family-name:var(--font-display)]">Triggers</h3>
                    <p className="text-white/60 text-lg leading-relaxed font-light">
                      Unsafe output, anomalous behaviour, unauthorized access.
                    </p>
                  </div>
                </div>
              </Reveal>

              {/* Card 2: Action - Gold */}
              <Reveal delay={0.5} className="h-full">
                <div className="group relative h-full p-10 rounded-[2.8rem] bg-gradient-to-br from-gold to-[#C89B53] text-navy overflow-hidden shadow-2xl hover:-translate-y-2 transition-all duration-500">
                  <div className="absolute top-0 right-0 w-32 h-32 bg-white/20 rounded-full -mr-16 -mt-16 blur-2xl group-hover:bg-white/40 transition-all duration-700" />
                  <div className="relative z-10 flex flex-col items-center text-center">
                    <div className="w-14 h-14 rounded-2xl bg-navy/10 flex items-center justify-center text-navy mb-8 shadow-inner">
                      <div className="transform transition-transform duration-[800ms] group-hover:rotate-[360deg]">
                        <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M18.364 18.364A9 9 0 005.636 5.636m12.728 12.728A9 9 0 015.636 5.636m12.728 12.728L5.636 5.636" />
                        </svg>
                      </div>
                    </div>
                    <h3 className="text-3xl font-black mb-4 font-[family-name:var(--font-display)]">Action</h3>
                    <p className="text-navy/70 text-lg leading-relaxed font-bold">
                      Immediate suspension or real-time rollback.
                    </p>
                  </div>
                </div>
              </Reveal>

              {/* Card 3: Outcome - Silver */}
              <Reveal delay={0.6} className="md:col-span-2 h-full">
                <div className="group relative h-full p-10 rounded-[2.8rem] bg-[#f2f4f7] border border-navy/5 text-navy overflow-hidden shadow-xl hover:-translate-y-2 transition-all duration-500">
                  <div className="absolute top-0 right-0 w-64 h-64 bg-navy/5 rounded-full -mr-32 -mt-32 blur-3xl group-hover:bg-gold/10 transition-all duration-700" />
                  <div className="relative z-10 flex flex-col md:flex-row md:items-center gap-10">
                    <div className="w-14 h-14 rounded-2xl bg-navy/5 flex items-center justify-center text-gold mb-4 md:mb-0 shadow-inner shrink-0">
                      <div className="transform transition-transform duration-[800ms] group-hover:rotate-[360deg]">
                        <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                        </svg>
                      </div>
                    </div>
                    <div>
                      <h3 className="text-3xl font-black mb-2 font-[family-name:var(--font-display)]">Outcome</h3>
                      <p className="text-navy/60 text-lg leading-relaxed font-regular">
                        Reduced blast radius, preserved trust, and faster enterprise recovery.
                      </p>
                    </div>
                    <div className="ml-auto flex items-center gap-2 px-6 py-4 rounded-3xl bg-white shadow-sm border border-navy/5 group-hover:border-gold/30 transition-all duration-500">
                      <div className="w-3 h-3 rounded-full bg-green-500 animate-pulse" />
                      <span className="text-xs font-black uppercase tracking-widest text-navy/40">Verified Safe</span>
                    </div>
                  </div>
                </div>
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      {/* ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
          SECTION 4.9.5: COMPLIANCE CLOUD (Elegro Style Grid)
      ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━ */}
      <section className="relative w-full pt-16 pb-20 px-6 bg-[#FAF9F6] overflow-hidden">
        {/* Subtle background glow */}
        <div className="absolute top-1/2 right-0 -translate-y-1/2 w-[500px] h-[500px] bg-gold/5 rounded-full blur-[100px] pointer-events-none" />
        
        <div className="max-w-[1300px] mx-auto relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            
            {/* Left Column: Content */}
            <div className="max-w-xl">
              <Reveal delay={0.1}>
                <h2 className="text-4xl md:text-5xl lg:text-6xl font-black text-navy leading-[1.1] tracking-tight font-[family-name:var(--font-display)] mb-8">
                  Our Every Deployment <br />
                  <span className="text-transparent bg-clip-text bg-gradient-to-b from-[#EF9F27] via-[#C89B53] to-[#8f6828] drop-shadow-md italic box-decoration-clone px-6 -mx-6">
                    Supports Global Compliance.
                  </span>
                </h2>
              </Reveal>

              <Reveal delay={0.2}>
                <p className="text-lg text-navy/50 leading-relaxed mb-10 font-light">
                  Averit systems are engineered to meet the world’s most stringent regulatory frameworks out of the box. No extra configuration, no compliance debt.
                </p>
              </Reveal>

              <Reveal delay={0.3}>
                <MagneticButton href="/readiness" variant="gold" className="!px-10 !py-5 !text-xs">
                  Review Readiness
                </MagneticButton>
              </Reveal>
            </div>

            {/* Right Column: The "Logo Cloud" / Bubble Grid (Elegro Style) */}
            <div className="relative">
              <div className="grid grid-cols-3 gap-4 md:gap-8">
                {[
                  { name: "GDPR", size: "w-32 h-32 md:w-36 md:h-36", delay: 0.1, color: "text-navy" },
                  { name: "EU AI Act", size: "w-40 h-40 md:w-44 md:h-44", delay: 0.2, color: "text-navy" },
                  { name: "ISO 27001", size: "w-32 h-32 md:w-36 md:h-36", delay: 0.3, color: "text-navy" },
                  { name: "SOC 2 Type II", size: "w-40 h-40 md:w-44 md:h-44", delay: 0.4, color: "text-navy" },
                  { name: "Averit", size: "w-48 h-48 md:w-52 md:h-52", delay: 0.0, color: "text-navy", main: true },
                  { name: "CCPA", size: "w-32 h-32 md:w-36 md:h-36", delay: 0.5, color: "text-gold" },
                ].map((badge, idx) => (
                  <Reveal key={idx} delay={badge.delay} className="flex items-center justify-center">
                    <div className={`
                      ${badge.size} rounded-full bg-white shadow-[0_15px_40px_rgba(0,0,0,0.04)] 
                      flex flex-col items-center justify-center p-4 text-center 
                      hover:scale-105 hover:shadow-xl transition-all duration-500 cursor-default
                      ${badge.main ? "border-2 border-gold shadow-gold/10" : "border border-navy/5"}
                    `}>
                      {badge.main ? (
                        <span className="text-xl font-black tracking-tighter text-navy uppercase">Averit</span>
                      ) : (
                        <>
                          <div className={`text-sm md:text-md font-black ${badge.color} leading-tight`}>
                            {badge.name.split(' ').map((word, i) => (
                              <span key={i} className="block">{word}</span>
                            ))}
                          </div>
                        </>
                      )}
                    </div>
                  </Reveal>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
          SECTION 5: THE 6 PILLARS (Orinex Icon Grid)
      ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━ */}
      <section id="framework" className="relative w-full py-36 px-6 bg-[#F7FAFE]">
        {/* Subtle grid bg */}
        <div className="absolute inset-0 opacity-40"
          style={{
            backgroundImage: `radial-gradient(#B5D4F4 1px, transparent 1px)`,
            backgroundSize: "30px 30px",
          }}
        />
        <div className="max-w-[1300px] mx-auto relative z-10">
          <div className="text-center mb-20">
            <Reveal>
              <p className="text-gold/80 text-xs font-black uppercase tracking-[0.4em] mb-4">Our Framework</p>
            </Reveal>
            <PremiumHeading
              navyBefore="The Six Pillars of"
              goldText="Trusted AI"
              align="center"
              goldClassName="italic pr-4"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {pillars.map((p, i) => <PillarCard key={i} {...p} idx={i} />)}
          </div>

          {/* Standardized Bottom Tagline */}
          <div className="mt-20 flex flex-col items-center overflow-hidden">
            <motion.div 
              initial={{ y: 50, opacity: 0 }}
              whileInView={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.4, duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
              className="flex flex-col items-center gap-4 w-full"
            >
              <span className="text-navy/40 text-[11px] sm:text-[13px] font-bold tracking-[0.4em] uppercase text-center max-w-5xl leading-loose pb-2 px-6">
                A comprehensive architecture covering every dimension of enterprise AI safety — from data to deployment.
              </span>
              <div className="w-1 h-12 bg-gradient-to-b from-gold to-transparent opacity-50" />
            </motion.div>
          </div>
        </div>
      </section>


      {/* ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
          SECTION 5: HOW IT WORKS (Orinex Vertical Tabs style)
      ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━ */}
      <section className="relative w-full py-36 px-6 bg-white overflow-hidden">
        <div className="absolute left-0 top-0 bottom-0 w-1/3 bg-gradient-to-r from-gold/3 to-transparent pointer-events-none" />

        <div className="max-w-[1300px] mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
            {/* Left: Step List */}
            <div>
              <Reveal>
                <p className="text-gold/80 text-xs font-black uppercase tracking-[0.4em] mb-4">The Process</p>
              </Reveal>
              <PremiumHeading
                navyBefore="How We Deliver"
                goldText="Safe AI"
                navyAfter="at Scale"
                align="left"
                size="text-4xl sm:text-5xl"
                className="mb-10"
                goldClassName="italic pr-4"
              />
              <div className="space-y-3">
                {processSteps.map((step, idx) => (
                  <ProcessStep
                    key={idx}
                    number={idx + 1}
                    {...step}
                    isActive={activeStep === idx}
                    onClick={() => setActiveStep(idx)}
                  />
                ))}
              </div>
            </div>

            {/* Right: Visual Panel */}
            <div className="sticky top-24">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeStep}
                  initial={{ opacity: 0, y: 20, scale: 0.97 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: -20, scale: 0.97 }}
                  transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
                  className="rounded-[3rem] overflow-hidden aspect-square bg-navy relative flex flex-col items-center justify-center p-12 text-center"
                  style={{ boxShadow: "0 40px 80px rgba(4,44,83,0.25)" }}
                >
                  {/* Background glow */}
                  <div className="absolute inset-0 bg-gradient-to-br from-navy via-navy to-[#0a1f38]" />
                  <div className="absolute inset-0 opacity-20"
                    style={{
                      backgroundImage: `radial-gradient(rgba(239,159,39,0.4) 1px, transparent 1px)`,
                      backgroundSize: "24px 24px",
                    }}
                  />

                  {/* Step number */}
                  <motion.div
                    animate={{ scale: [1, 1.05, 1] }}
                    transition={{ duration: 4, repeat: Infinity }}
                    className="text-[10rem] font-black text-gold/10 absolute top-4 right-8 leading-none font-[family-name:var(--font-display)] select-none"
                  >
                    {String(activeStep + 1).padStart(2, "0")}
                  </motion.div>

                  <div className="relative z-10">
                    <motion.div
                      animate={{ y: [0, -8, 0] }}
                      transition={{ duration: 3, repeat: Infinity }}
                      className="text-6xl mb-6"
                    >
                      {["🔎", "📋", "🚀", "📊"][activeStep]}
                    </motion.div>
                    <h3 className="text-3xl font-bold text-white mb-4 font-[family-name:var(--font-display)]">
                      {processSteps[activeStep].title}
                    </h3>
                    <p className="text-white/55 leading-relaxed max-w-xs mx-auto">
                      {processSteps[activeStep].description}
                    </p>

                    {/* Step counter */}
                    <div className="mt-10 flex gap-2 justify-center">
                      {processSteps.map((_, i) => (
                        <motion.button
                          key={i}
                          onClick={() => setActiveStep(i)}
                          animate={{ width: activeStep === i ? 32 : 8 }}
                          className={`h-2 rounded-full transition-colors duration-500 ${activeStep === i ? "bg-gold" : "bg-white/20"}`}
                        />
                      ))}
                    </div>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </div>
      </section>


      {/* ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
          SECTION 5.5: BUILT FOR TEAMS (Orinex Asymmetric Layout)
      ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━ */}
      <section className="relative w-full pt-16 pb-24 px-6 bg-white overflow-hidden">
        <div className="max-w-[1300px] mx-auto relative z-10">
          
          {/* Header Area */}
          <div className="flex flex-col items-center text-center justify-center gap-6 mb-20 max-w-4xl mx-auto">
            <Reveal>
              <h2 className="text-4xl md:text-5xl lg:text-6xl font-black text-navy leading-[1.1] tracking-tight font-[family-name:var(--font-display)]">
                Built for Teams Who <br />
                <span className="text-transparent bg-clip-text bg-gradient-to-b from-[#EF9F27] via-[#C89B53] to-[#8f6828] drop-shadow-md italic box-decoration-clone px-10 -mx-10 leading-relaxed">
                  Can't Afford AI Mistakes&nbsp;
                </span>
              </h2>
            </Reveal>
          </div>

          {/* Asymmetric Masonry Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 items-start">
            
            {/* Card 1: Finance */}
            <Reveal delay={0.1} className="w-full">
              <div className="group relative w-full pt-12"> {/* Re-added group */}
                <div className="relative aspect-[4/5] rounded-[3rem] overflow-hidden shadow-2xl">
                   <img src="/finance_ai_abstract.png" alt="Finance AI" className="absolute inset-0 w-full h-full object-cover grayscale-[0.5] group-hover:grayscale-0 group-hover:scale-110 transition-all duration-700" />
                   <div className="absolute inset-0 bg-navy/20 group-hover:bg-navy/0 transition-colors duration-500" />
                </div>
                {/* Floating Content Box */}
                <div className="absolute -bottom-6 -right-4 bg-white p-8 rounded-[2.5rem] shadow-xl border border-navy/5 max-w-[85%] transition-transform duration-500">
                  <h3 className="text-2xl font-black text-navy mb-3">Finance & FinTech</h3>
                  <p className="text-navy/50 text-sm leading-relaxed mb-6">Explainability, bias audits, and strict audit trails for regulatory environments.</p>
                  <MagneticButton href="/contact" variant="gold" className="!px-6 !py-3 !text-[10px] w-full flex items-center justify-between">
                    <span>VIEW FINANCE USE CASES</span>
                  </MagneticButton>
                </div>
              </div>
            </Reveal>

            {/* Card 2: Healthcare */}
            <Reveal delay={0.3} className="w-full">
              <div className="group relative w-full md:pb-12"> {/* Re-added group */}
                <div className="relative aspect-[4/5] rounded-[3rem] overflow-hidden shadow-2xl">
                   <img src="/healthcare_ai_abstract.png" alt="Medical AI" className="absolute inset-0 w-full h-full object-cover grayscale-[0.5] group-hover:grayscale-0 group-hover:scale-110 transition-all duration-700" />
                   <div className="absolute inset-0 bg-navy/20 group-hover:bg-navy/0 transition-colors duration-500" />
                </div>
                {/* Floating Content Box */}
                <div className="absolute -bottom-6 -right-4 bg-white p-8 rounded-[2.5rem] shadow-xl border border-navy/5 max-w-[85%] transition-transform duration-500">
                  <h3 className="text-2xl font-black text-navy mb-3">Medical & Healthcare</h3>
                  <p className="text-navy/50 text-sm leading-relaxed mb-6">Privacy, patient safety, and clinical reliability with human-in-the-loop.</p>
                  <MagneticButton href="/contact" variant="gold" className="!px-6 !py-3 !text-[10px] w-full flex items-center justify-between">
                    <span>VIEW HEALTHCARE USE CASES</span>
                  </MagneticButton>
                </div>
              </div>
            </Reveal>

            {/* Card 3: Enterprise SaaS */}
            <Reveal delay={0.5} className="w-full">
              <div className="group relative w-full pt-20 lg:pt-24"> {/* Re-added group */}
                <div className="relative aspect-[4/5] rounded-[3rem] overflow-hidden shadow-2xl bg-navy">
                   <img src="/navy_gold_ai_cube.png" alt="SaaS AI" className="absolute inset-0 w-full h-full object-cover grayscale-[0.5] group-hover:grayscale-0 group-hover:scale-110 transition-all duration-700" />
                   <div className="absolute inset-0 bg-navy/20 group-hover:bg-navy/0 transition-colors duration-500" />
                </div>
                {/* Floating Content Box */}
                <div className="absolute -bottom-6 -right-4 bg-white p-8 rounded-[2.5rem] shadow-xl border border-navy/5 max-w-[85%] transition-transform duration-500">
                  <h3 className="text-2xl font-black text-navy mb-3">Enterprise SaaS</h3>
                  <p className="text-navy/50 text-sm leading-relaxed mb-6">Secure RAG, controlled automation, and robust data governance to protect I.P.</p>
                  <MagneticButton href="/contact" variant="gold" className="!px-6 !py-3 !text-[10px] w-full flex items-center justify-between">
                    <span>VIEW SAAS USE CASES</span>
                  </MagneticButton>
                </div>
              </div>
            </Reveal>

          </div>

          {/* Standardized Bottom Tagline */}
          <div className="mt-20 flex flex-col items-center overflow-hidden">
            <motion.div 
              initial={{ y: 50, opacity: 0 }}
              whileInView={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.4, duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
              className="flex flex-col items-center gap-4 w-full"
            >
              <span className="text-navy/40 text-[11px] sm:text-[13px] font-bold tracking-[0.4em] uppercase text-center max-w-5xl leading-loose pb-2 px-6">
                Averit provides the precision layer needed for industries where "good enough" is a liability.
              </span>
              <div className="w-1 h-12 bg-gradient-to-b from-gold to-transparent opacity-50" />
            </motion.div>
          </div>
        </div>
      </section>


      {/* ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
          SECTION 7: CTA (Final — Orinex "Ready to Work" Section)
      ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━ */}
      <section className="relative w-full pt-6 pb-8 px-6 overflow-hidden bg-[#020B1C]">
        {/* Decorative Grid BG */}
        <div className="absolute inset-0 opacity-[0.03] pointer-events-none" 
          style={{ backgroundImage: `radial-gradient(#EF9F27 1px, transparent 1px)`, backgroundSize: "40px 40px" }}
        />

        <div className="max-w-[1300px] mx-auto relative z-10 grid grid-cols-1 lg:grid-cols-12 items-center gap-12">
          
          {/* Left: Content Area */}
          <div className="lg:col-span-6 text-white">
            <Reveal delay={0.1}>
              <h2 className="text-4xl md:text-5xl lg:text-7xl font-black leading-[1.05] tracking-tight font-[family-name:var(--font-display)] mb-10 max-w-4xl">
                Build AI You <br />
                <span className="text-transparent bg-clip-text bg-gradient-to-b from-[#EF9F27] via-[#C89B53] to-[#8f6828] drop-shadow-md italic box-decoration-clone px-10 -mx-10 whitespace-nowrap mt-2">
                  Can Stand Behind&nbsp;
                </span>
              </h2>
            </Reveal>
            <Reveal delay={0.3}>
               <MagneticButton href="/contact" variant="gold" className="!px-10 !py-5 !text-[11px] !rounded-full shadow-2xl">
                  Talk to a Trusted AI Architect
               </MagneticButton>
            </Reveal>
          </div>

          {/* Center: Hero/Character Visual */}
          <div className="lg:col-span-4 flex justify-center relative">
            <Reveal delay={0.3}>
              <div className="relative w-full max-w-[600px]">
                <motion.div
                  animate={{ y: [0, -25, 0] }}
                  transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
                  className="relative z-10"
                >
                  <img 
                    src="/purpleblackbox.png" 
                    alt="Averit AI Visual" 
                    className="w-full h-auto object-contain rounded-[4rem] drop-shadow-[0_0_100px_rgba(147,51,234,0.3)]" 
                  />
                </motion.div>
                {/* Removed Yellow Glow as requested */}
              </div>
            </Reveal>
          </div>

          {/* Right: Rotating Circle CTA */}
          <div className="lg:col-span-2 flex justify-center lg:justify-end">
             <Reveal delay={0.5}>
                <div className="relative w-48 h-48 flex items-center justify-center group cursor-pointer">
                  {/* Rotating Text */}
                  <motion.div 
                    animate={{ rotate: 360 }}
                    transition={{ duration: 15, repeat: Infinity, ease: "linear" }}
                    className="absolute inset-0 flex items-center justify-center"
                  >
                    <svg viewBox="0 0 100 100" className="w-full h-full text-gold/30 font-bold uppercase tracking-[0.5em] text-[8px]">
                      <path id="circlePath" d="M 50, 50 m -37, 0 a 37,37 0 1,1 74,0 a 37,37 0 1,1 -74,0" fill="none" />
                      <text fill="currentColor">
                        <textPath xlinkHref="#circlePath">
                          Request a Demo — Request a Demo —&nbsp;
                        </textPath>
                      </text>
                    </svg>
                  </motion.div>
                  {/* Center Gold Button */}
                  <motion.div 
                    whileHover={{ scale: 1.1 }}
                    className="w-20 h-20 rounded-full bg-gold flex items-center justify-center text-navy shadow-xl group-hover:bg-white transition-colors duration-500"
                  >
                    <svg className="w-8 h-8 transform group-hover:rotate-45 transition-transform duration-500" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M17 8l4 4m0 0l-4 4m4-4H3" /></svg>
                  </motion.div>
                </div>
             </Reveal>
          </div>
        </div>

        {/* Standardized Bottom Tagline */}
        <div className="mt-4 flex flex-col items-center overflow-hidden relative z-10 w-full mb-8">
          <motion.div 
            initial={{ y: 50, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.4, duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-col items-center gap-4 w-full"
          >
            <span className="text-white/40 text-[11px] sm:text-[13px] font-bold tracking-[0.4em] uppercase text-center max-w-5xl leading-loose pb-2 px-6">
              Start with clarity. Deploy with confidence. Scale without regret.
            </span>
            <div className="w-1 h-12 bg-gradient-to-b from-gold to-transparent opacity-50" />
          </motion.div>
        </div>

        {/* Floating background shapes */}
        <div className="absolute -bottom-24 -left-24 w-96 h-96 bg-navy-900/40 blur-[100px] rounded-full" />
        <div className="absolute -top-24 -right-24 w-96 h-96 bg-gold/5 blur-[100px] rounded-full" />
      </section>

    </main>
  );
}
