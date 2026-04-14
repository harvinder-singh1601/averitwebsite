"use client";

import React, { useRef } from "react";
import { motion, useScroll, useTransform, useInView, useMotionValue, animate } from "framer-motion";
import MagneticButton from "@/components/MagneticButton";
import Reveal from "@/components/Reveal";
import Link from "next/link";

// ─── FLOATING PARTICLES (REUSED FROM GET IN TOUCH FOR CONSISTENCY) ───────────
const FloatingParticles = ({ count = 40, color = "#EF9F27" }) => {
  const particles = Array.from({ length: count }).map((_, i) => ({
    id: i,
    x: Math.random() * 100,
    y: Math.random() * 100,
    size: Math.random() * 2 + 1,
    duration: Math.random() * 15 + 15,
    delay: Math.random() * -15,
  }));

  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none z-0">
      {particles.map((p) => (
        <motion.div
          key={p.id}
          initial={{ x: `${p.x}%`, y: `${p.y}%`, opacity: 0 }}
          animate={{ y: [`${p.y}%`, `${p.y - 20}%`, `${p.y}%`], opacity: [0, 0.3, 0] }}
          transition={{ duration: p.duration, repeat: Infinity, delay: p.delay, ease: "easeInOut" }}
          style={{ width: p.size, height: p.size, backgroundColor: color, borderRadius: "50%", position: "absolute" }}
        />
      ))}
    </div>
  );
};

// ─── KINETIC COUNTER (FOR STATISTICS) ───────────────────────────────────────
const Counter = ({ target, duration = 2 }) => {
  const [count, setCount] = React.useState(0);
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  React.useEffect(() => {
    if (inView) {
      animate(0, target, {
        duration: duration,
        ease: [0.16, 1, 0.3, 1],
        onUpdate: (latest) => setCount(Math.round(latest))
      });
    }
  }, [inView, target, duration]);

  return <span ref={ref}>{count}</span>;
};

export default function AboutPage() {
  const heroRef = useRef(null);
  const { scrollYProgress } = useScroll({ target: heroRef, offset: ["start start", "end start"] });

  const heroOpacity = useTransform(scrollYProgress, [0, 0.5], [1, 0]);
  const heroScale = useTransform(scrollYProgress, [0, 0.5], [1, 0.95]);

  return (
    <main className="bg-navy-dark min-h-screen text-white font-sans overflow-x-hidden">

      {/* ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
          SECTION 1: HERO SECTION (Above the Fold)
      ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━ */}
      <section ref={heroRef} className="relative min-h-[90vh] flex flex-col items-center justify-center overflow-hidden">
        <FloatingParticles count={50} color="#EF9F27" />

        <motion.div
          style={{ opacity: heroOpacity, scale: heroScale }}
          className="relative z-10 max-w-[1300px] mx-auto px-6 text-center pt-[200px]"
        >
          {/* H1 Headline - Kinetic Typography */}
          <div className="mb-10 overflow-hidden">
            <h1 className="text-6xl md:text-8xl lg:text-[8.5rem] font-black leading-[1.05] tracking-tighter flex flex-col items-center">
              <div className="flex flex-wrap justify-center gap-x-4 sm:gap-x-6">
                {["Building", "AI", "You"].map((word, i) => (
                  <motion.span
                    key={`hero-${i}`}
                    initial={{ opacity: 0, y: 60, letterSpacing: "0.1em" }}
                    animate={{ opacity: 1, y: 0, letterSpacing: "-0.05em" }}
                    transition={{ duration: 1, delay: 0.2 + (i * 0.1), ease: [0.16, 1, 0.3, 1] }}
                    className="inline-block"
                  >
                    {word}
                  </motion.span>
                ))}
              </div>
              <motion.span
                initial={{ opacity: 0, scale: 0.9, y: 40 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                transition={{ duration: 1.2, delay: 0.6, ease: [0.16, 1, 0.3, 1] }}
                className="text-gold font-bold italic drop-shadow-lg block mt-2"
              >
                Can Trust.
              </motion.span>
            </h1>
          </div>

          {/* Subheadline & Trust Indicators */}
          <Reveal delay={0.8}>
            <p className="text-xl md:text-2xl text-white/60 max-w-5xl mx-auto mb-12 font-light leading-relaxed">
              Enterprise-Grade. Safety-First. Transparent. <br />
              the AI development partner that engineers security, reliability, and compliance into every solution.
            </p>
          </Reveal>

          <div className="flex flex-wrap justify-center gap-4 md:gap-6 mb-16 px-4">
            {[
              "Model-Agnostic Implementation Partner",
              "Regulatory Framework Compliant",
              "Continuous Monitoring"
            ].map((badge, i) => (
              <Reveal key={i} delay={1 + (i * 0.1)}>
                <motion.div
                  whileHover={{ y: -5, backgroundColor: "rgba(255,255,255,0.08)", borderColor: "rgba(239, 159, 39, 0.4)" }}
                  className="px-8 py-4 rounded-full border border-white/10 bg-white/[0.02] backdrop-blur-md text-[10px] font-black tracking-[0.2em] uppercase text-white/40 flex items-center gap-3 transition-all duration-500 cursor-default group"
                >
                  <span className="text-gold group-hover:scale-125 transition-transform duration-500">✓</span>
                  <span className="group-hover:text-white/80 transition-colors duration-500">{badge}</span>
                </motion.div>
              </Reveal>
            ))}
          </div>

          <Reveal delay={1.3}>
            <MagneticButton
              variant="gold-outline"
              showIcon={true}
              className="px-10 py-5 rounded-full font-bold uppercase tracking-widest text-xs hover:scale-105 transition-transform"
            >
              Request AI Readiness Assessment
            </MagneticButton>
          </Reveal>
        </motion.div>
      </section>

      {/* ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
          SECTION 2: THE PROBLEM STATEMENT (ARCHITECTURAL NARRATIVE)
      ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━ */}
      <section className="relative py-40 px-6 bg-[#031E38] overflow-hidden">
        <div className="max-w-[1300px] mx-auto relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-20 items-start">

            {/* Left Side: Impact Heading */}
            <div className="lg:col-span-12 xl:col-span-7">
              <Reveal>
                <h2 className="text-5xl md:text-7xl lg:text-[5.5rem] font-black tracking-tighter mb-12 text-white leading-[1.05]">
                  Why 92% of Organizations <br />
                  <span className="text-white/30 italic font-light">Struggle to Scale AI</span>
                </h2>
              </Reveal>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-10 border-t border-white/5 pt-12">
                <Reveal delay={0.2}>
                  <h3 className="text-2xl font-bold text-white leading-tight">
                    &quot;Immense Promise Meets <br /> Unacceptable Risk&quot;
                  </h3>
                </Reveal>
                <Reveal delay={0.3}>
                  <p className="text-white/40 text-sm font-bold uppercase tracking-widest">Global Risk Assessment</p>
                </Reveal>
              </div>
            </div>

            {/* Right Side: Editorial Context */}
            <div className="lg:col-span-12 xl:col-span-5 pt-4 lg:pt-10">
              <Reveal delay={0.4} y={20}>
                <div className="space-y-8">
                  <p className="text-xl md:text-2xl text-white/70 leading-relaxed font-light">
                    AI could contribute <span className="text-white font-bold">$15.7 trillion</span> to the global economy by 2030, yet unsafe implementations have led to catastrophic failures.
                  </p>

                  <p className="text-lg text-white/40 leading-relaxed font-light italic">
                    Most enterprises are stuck in <span className="text-gold font-medium">&quot;Pilot Purgatory&quot;</span>, unable to bridge the structural gap from experimentation to enterprise-grade deployment.
                  </p>
                </div>
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      {/* ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
          SECTION 3: THE STRATEGIC PORTAL (SYNCED TO CRYSTAL ASSET)
      ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━ */}
      <section className="relative pt-24 pb-44 px-6 bg-[#F8FAFC] overflow-hidden min-h-screen flex flex-col items-center justify-center">

        <div className="max-w-[1400px] w-full mx-auto relative z-10">

          {/* Monumental Header Area */}
          <div className="text-center mb-4 relative z-30">
            <Reveal>
              <h2 className="text-5xl md:text-7xl lg:text-8xl font-black tracking-tighter text-[#0B1E38] leading-none mb-10">
                Architecture <span className="text-gold italic font-light px-4">of Trust</span>
              </h2>
            </Reveal>
          </div>

          {/* Symmetrical Core Layout */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center relative -mt-20">

            {/* Left: The "Problem" Narrative (Opaque) */}
            <div className="lg:col-span-4 order-2 lg:order-1">
              <Reveal x={-30}>
                <div className="max-w-[350px] ml-auto lg:text-right space-y-6">
                  <span className="text-red-500 font-bold tracking-[0.3em] uppercase text-[8px] mb-2 block">The Legacy Risk</span>
                  <h3 className="text-3xl font-black text-[#0B1E38] tracking-tighter leading-tight">Traditional <br />Opaque AI</h3>
                  <div className="w-12 h-[2px] bg-red-500/20 lg:ml-auto" />
                  <p className="text-slate-500 text-lg leading-relaxed font-light">
                    Legacy AI models operate in a "Black Box" — where decision logic is hidden and risks are invisible. This creates an unacceptable liability for modern enterprise systems.
                  </p>
                </div>
              </Reveal>
            </div>

            {/* Center: The Prismatic Visual */}
            <div className="lg:col-span-4 order-1 lg:order-2 flex justify-center py-20 lg:py-0">
              <Reveal scale={0.9} delay={0.4}>
                <motion.div
                  animate={{
                    y: [0, -30, 0],
                    rotate: [0, 5, 0],
                    scale: [1, 1.05, 1]
                  }}
                  transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
                  className="relative z-20 w-[450px] lg:w-[500px] aspect-square flex items-center justify-center"
                >
                  <img
                    src="/image.png"
                    alt="Prismatic AI Architecture"
                    className="w-full h-auto drop-shadow-[0_60px_100px_rgba(239,159,39,0.25)]"
                  />
                  {/* Concentric Glow Rings */}
                  <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[110%] h-[110%] border border-gold/5 rounded-full animate-spin-slow pointer-events-none" />
                  <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[130%] h-[130%] border border-gold/5 rounded-full animate-reverse-spin-slow pointer-events-none" />
                </motion.div>
              </Reveal>
            </div>

            {/* Right: The "Solution" Narrative (Glass Box) */}
            <div className="lg:col-span-4 order-3">
              <Reveal x={30}>
                <div className="max-w-[350px] space-y-6">
                  <span className="text-[#10B981] font-bold tracking-[0.3em] uppercase text-[8px] mb-2 block">The Averit Solution</span>
                  <h3 className="text-3xl font-black text-[#0B1E38] tracking-tighter leading-tight">Engineered <br />Transparency</h3>
                  <div className="w-12 h-[2px] bg-[#10B981]/20" />
                  <p className="text-slate-500 text-lg leading-relaxed font-light">
                    Where others see a black box, we build a "Glass Box." Every decision path is traceable, every model is audited, and every output is accountable to your enterprise goals.
                  </p>
                </div>
              </Reveal>
            </div>

          </div>

          {/* Strategic CTA Anchor: Authentic Hero Signature Style */}
          <Reveal delay={0.8} y={30}>
            <div className="flex flex-col items-center mt-20 pt-10 border-t border-slate-100">
              <MagneticButton
                href="/trusted-ai"
                variant="gold"
              >
                Explore the Framework
              </MagneticButton>
            </div>
          </Reveal>

        </div>

      </section>

      {/* ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
          SECTION 6: OUR TEAM (THE ARCHITECTURAL NARRATIVE / NO CARDS)
      ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━ */}
      <section className="relative pt-[90px] pb-96 px-6 bg-white overflow-hidden">
        
        <div className="max-w-7xl mx-auto">
          {/* Section Header: Centered Editorial */}
          <div className="text-center mb-32">
            <Reveal>
              <h2 className="text-6xl md:text-8xl font-black tracking-tighter text-navy leading-none">
                More Than <span className="text-gold italic font-light">Engineers</span>
              </h2>
            </Reveal>
          </div>

          {/* Staggered Editorial Grid: No Cards, Only Structure */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-16 md:gap-0 relative z-10">
             
             {[
               { 
                 title: "Security Architects", 
                 tag: "RESILIENCE", 
                 desc: "Ensuring every model is hard-coded against adversarial threats and data leakage from day one." 
               },
               { 
                 title: "AI Ethicists", 
                 tag: "TRUST", 
                 desc: "Overseeing bias-audits and regulatory alignment to ensure technology serves human interest without harm." 
               },
               { 
                 title: "ML Engineers", 
                 tag: "POWER", 
                 desc: "Building high-performance, model-agnostic systems that scale seamlessly across enterprise environments." 
               }
             ].map((pillar, i) => (
               <Reveal key={i} delay={0.2 * i}>
                 <div className={`relative px-12 pb-20 ${i !== 2 ? 'md:border-r border-navy/[0.05]' : ''}`}>
                    {/* Secondary Background Numeric Indicator */}
                    <div className="absolute top-0 left-10 pointer-events-none select-none opacity-[0.03]">
                       <span className="text-[12rem] font-black text-navy leading-none">0{i+1}</span>
                    </div>

                    <div className="relative z-10 space-y-6">
                      <span className="text-gold font-bold tracking-[0.3em] uppercase text-[9px] mb-4 block">{pillar.tag}</span>
                      <h3 className="text-4xl font-black text-navy tracking-tight leading-tight mb-6">{pillar.title}</h3>
                      <p className="text-navy/50 text-xl leading-relaxed font-light">
                        {pillar.desc}
                      </p>
                    </div>
                 </div>
               </Reveal>
             ))}

          </div>

          {/* Preserved Horizontal Career CTA with Background Brand-Mark */}
          <Reveal delay={0.6} y={30}>
            <div className="-mt-10 pt-20 relative">
               
               <div className="relative z-10 flex flex-col items-center">
                  <MagneticButton href="/careers" variant="gold">
                    Join The Collective
                  </MagneticButton>
               </div>
            </div>
          </Reveal>
        </div>

        {/* Full-Width Kinetic Background Marquee (Perfect Seamless Infinite Loop) */}
        <div className="absolute bottom-[110px] left-0 w-full opacity-[0.03] select-none pointer-events-none overflow-hidden">
           <motion.div 
             animate={{ x: ["0%", "-50%"] }}
             transition={{ duration: 40, repeat: Infinity, ease: "linear" }}
             className="flex w-max"
           >
             <div className="flex items-center gap-20 pr-20">
               <span className="text-[14rem] font-black text-navy tracking-tighter">JOIN OUR MISSION</span>
             </div>
             <div className="flex items-center gap-20 pr-20">
               <span className="text-[14rem] font-black text-navy tracking-tighter">JOIN OUR MISSION</span>
             </div>
           </motion.div>
        </div>

      </section>

      {/* ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
          SECTION 7: WHY NOW (Urgency & Market Context)
      ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━ */}
      {/* ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
          SECTION 7: WHY NOW (Urgency & Market Context)
      ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━ */}
      <section className="relative py-44 px-6 bg-navy text-white overflow-hidden">
        {/* Subtle Market Pulse Glow */}
        <div className="absolute top-1/2 left-0 -translate-y-1/2 w-[500px] h-[500px] bg-gold/5 rounded-full blur-[120px] pointer-events-none" />
        
        <div className="max-w-7xl mx-auto relative z-10">
          <div className="flex flex-col lg:flex-row gap-20 items-center">

            <div className="lg:w-1/2 relative">
              <Reveal y={50}>
                <div className="relative group">
                  <motion.span
                    initial={{ scale: 0.7, opacity: 0 }}
                    whileInView={{ scale: 1, opacity: 1 }}
                    transition={{ 
                      type: "spring", 
                      stiffness: 100, 
                      damping: 20,
                      delay: 0.2
                    }}
                    className="text-[12rem] md:text-[16rem] font-black text-gold leading-none block tracking-tighter"
                  >
                    <Counter target={92} duration={1.5} />%
                  </motion.span>
                  <Reveal delay={0.4}>
                    <p className="text-xl md:text-2xl font-black tracking-tight -mt-8 text-white max-w-sm">
                      of organizations use AI, but most are stuck in pilot purgatory.
                    </p>
                  </Reveal>
                </div>
              </Reveal>
            </div>

            <div className="lg:w-1/2 space-y-12">
              <Reveal delay={0.2} x={40}>
                <h3 className="text-4xl md:text-6xl font-black mb-8 tracking-tighter leading-[0.95]">
                  The Window for <br className="hidden md:block" /> Competitive <br className="hidden md:block" /> Advantage <span className="text-gold italic font-light italic">is Closing</span>
                </h3>
              </Reveal>
              
              <div className="space-y-8">
                <Reveal delay={0.3}>
                  <p className="text-xl md:text-2xl text-white/60 leading-relaxed font-light border-l-2 border-gold/40 pl-8">
                    AI adoption is accelerating faster than any technology in history. But the first-mover advantage belongs to those who deploy <span className="text-white font-bold">safely and compliantly.</span>
                  </p>
                </Reveal>

                <Reveal delay={0.4}>
                  <p className="text-lg text-white/40 leading-relaxed max-w-xl pl-8">
                    Reckless implementation is no longer an option. The future of enterprise AI is defined by rigor, auditability, and ethical alignment.
                  </p>
                </Reveal>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
          SECTION 8: OUR COMMITMENT (THE ARCHITECTURAL CROSS-HAIR GRID)
      ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━ */}
      <section className="relative pt-20 pb-20 px-6 bg-white overflow-hidden border-t border-slate-50">
        <div className="max-w-7xl mx-auto relative z-10">
          {/* Main Monumental Header */}
          <div className="mb-20 text-center">
            <Reveal>
              <h2 className="text-4xl md:text-[5rem] lg:text-[6rem] font-black text-navy tracking-tighter leading-[0.9] mx-auto mb-16 px-4">
                <span className="block lg:whitespace-nowrap">Our Mission: Build AI Solutions</span>
                <span className="block lg:whitespace-nowrap text-gold italic font-light">That Earn Customer Trust.</span>
              </h2>
            </Reveal>
          </div>

          {/* Architectural Cross-Hair Grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-16 relative">
            {[
              {
                title: "We Prioritize Safety Over Speed",
                tag: "RELIABILITY FIRST",
                desc: "We never ship AI that hasn't been fully red-teamed and bias-audited. Performance is nothing without reliability."
              },
              {
                title: "We Believe in Transparency, Not Black Boxes",
                tag: "EXPLAINABLE AI",
                desc: "Every AI decision can be explained and audited. We give you full visibility into the 'why' behind the logic."
              },
              {
                title: "We Build for Humans, Not Hype",
                tag: "HUMAN AUGMENTATION",
                desc: "AI augments humans—it never replaces responsibility. Our goal is empowering your team to do more, better."
              }
            ].map((commitment, i) => (
              <Reveal key={i} delay={0.2 * i} y={40}>
                <div className="group relative pt-12 pb-20">
                  {/* Drafting Cross-Hair Marker (+) */}
                  <div className="absolute top-0 left-0 w-8 h-8 flex items-center justify-center">
                    <div className="w-full h-[1px] bg-navy/10 group-hover:bg-gold transition-colors duration-500 absolute" />
                    <div className="h-full w-[1px] bg-navy/10 group-hover:bg-gold transition-colors duration-500 absolute" />
                  </div>

                  <div className="space-y-6">
                    <span className="text-[9px] font-black text-gold tracking-[0.4em] uppercase block">{commitment.tag}</span>
                    <h3 className="text-4xl font-black text-navy tracking-tight leading-tight">{commitment.title}</h3>
                    <p className="text-xl text-navy/40 font-light leading-relaxed max-w-sm">
                      {commitment.desc}
                    </p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>

        </div>
      </section>

      {/* ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
          SECTION 9: CLOSING CTA (Conversion Driver)
      ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━ */}
      {/* ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
          SECTION 9: CLOSING CTA (THE TERMINAL IMPACT)
      ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━ */}
      <section className="relative pt-32 pb-44 px-6 bg-navy text-white overflow-hidden text-center border-t border-white/5">
        {/* Cinematic Backdrop: Pulsating Golden Core */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-gold/10 rounded-full blur-[150px] animate-pulse pointer-events-none" />

        <div className="max-w-6xl mx-auto relative z-10">
          <Reveal>
            <h2 className="text-5xl md:text-8xl lg:text-[7.5rem] font-black tracking-tighter mb-12 leading-[0.85] bg-clip-text text-transparent bg-gradient-to-r from-gold via-white to-gold/60">
              Ready to Deploy AI <br /> 
              <span className="italic font-light">Without the Risk?</span>
            </h2>
          </Reveal>

          <Reveal delay={0.2}>
            <p className="text-xl md:text-2xl text-white/40 mb-20 leading-relaxed max-w-3xl mx-auto font-light">
              Don&apos;t settle for pilot purgatory. Evontro brings <span className="text-white font-bold italic underline decoration-gold/30">enterprise-grade rigor</span> and safety-first engineering to every strategic engagement.
            </p>
          </Reveal>

          {/* Strategic Operations Pod (CTA Area) */}
          <div className="flex flex-col sm:flex-row justify-center items-center gap-10 mb-24">
            <Reveal delay={0.3} y={30}>
              <MagneticButton 
                className="border border-[#EF9F27] text-[#EF9F27] bg-transparent h-18 px-16 rounded-full font-black uppercase tracking-[0.25em] text-[13px] shadow-[0_0_30px_rgba(239,159,39,0.1)] hover:bg-[#EF9F27] hover:text-navy transition-all duration-500 flex items-center gap-4"
              >
                Launch Readiness Assessment
              </MagneticButton>
            </Reveal>
          </div>

          {/* Compliance Ledger (Trust-Seal Row) */}
          <Reveal delay={0.5}>
            <div className="flex flex-wrap justify-center items-center gap-10 md:gap-16">
              {[
                { icon: "🔒", label: "SOC 2 Compliant" },
                { icon: "🇪🇺", label: "EU AI Act Aligned" },
                { icon: "🤝", label: "Model-Agnostic" },
                { icon: "⚡", label: "Real-Time Governance" }
              ].map((seal, i) => (
                <div key={i} className="flex items-center gap-4 group opacity-40 hover:opacity-100 transition-opacity duration-700">
                  <span className="text-lg grayscale group-hover:grayscale-0 transition-all">{seal.icon}</span>
                  <span className="text-[10px] font-black tracking-[0.3em] uppercase text-white/80">{seal.label}</span>
                  {i < 3 && <div className="hidden md:block h-3 w-[1px] bg-white/10 ml-8" />}
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

    </main>
  );
}