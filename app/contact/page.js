"use client";

import React, { useRef, useState, useEffect } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import MagneticButton from "@/components/MagneticButton";
import Reveal from "@/components/Reveal";
import Link from "next/link";


// ─── FLOATING PARTICLES ──────────────────────────────────────────────────────
const FloatingParticles = ({ count = 30, color = "#EF9F27" }) => {
  const [particles, setParticles] = useState([]);
  useEffect(() => {
    setParticles(
      Array.from({ length: count }).map((_, i) => ({
        id: i,
        x: Math.random() * 100,
        y: Math.random() * 100,
        size: Math.random() * 2 + 1,
        duration: Math.random() * 15 + 15,
        delay: Math.random() * -15,
      }))
    );
  }, [count]);
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none z-0">
      {particles.map((p) => (
        <motion.div
          key={p.id}
          initial={{ x: `${p.x}%`, y: `${p.y}%`, opacity: 0 }}
          animate={{ y: [`${p.y}%`, `${p.y - 20}%`, `${p.y}%`], opacity: [0, 0.4, 0] }}
          transition={{ duration: p.duration, repeat: Infinity, delay: p.delay, ease: "easeInOut" }}
          style={{ width: p.size, height: p.size, backgroundColor: color, borderRadius: "50%", position: "absolute" }}
        />
      ))}
    </div>
  );
};

export default function ContactPage() {
  const heroRef = useRef(null);

  const { scrollYProgress } = useScroll({ target: heroRef, offset: ["start start", "end start"] });
  const tickerItems = [
    "The Gold Standard for Accountable AI",
    "Engineered for Unmatched Scalability",
    "Empowering Leaders to Execute with Certainty",
    "Your Strategic Advantage in the AI Revolution"
  ];
  const heroOpacity = useTransform(scrollYProgress, [0, 0.4], [1, 0]);
  const heroScale = useTransform(scrollYProgress, [0, 0.4], [1, 0.95]);


  return (
    <main 
      className="relative bg-navy-dark min-h-screen text-white font-sans overflow-x-hidden"
    >
      {/* ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
          SECTION 1: THE LIQUID CONTACT HERO (INTERACTIVE & PARALLAX)
      ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━ */}
      <section ref={heroRef} className="relative w-full min-h-[110vh] flex flex-col items-center justify-center pb-10 overflow-hidden">
        
        {/* Background */}
        <div className="absolute inset-0 z-0 bg-navy-dark" />

        <FloatingParticles count={60} />

        {/* Content Container (SYNCHRONIZED KINETIC TYPOGRAPHY) */}
        <motion.div 
          style={{ 
            opacity: heroOpacity, 
            scale: heroScale,
            y: useTransform(scrollYProgress, [0, 0.4], [0, 80])
          }}
          className="relative z-10 text-center flex flex-col items-center px-6 w-full"
        >
          {/* Hero Animated Heading */}
          <div className="mb-14 relative group cursor-default flex flex-col items-center justify-center pt-20">
            <h1 className="text-5xl sm:text-7xl lg:text-[7rem] font-black leading-[1.05] tracking-tighter text-center max-w-[90vw] md:max-w-[1300px] flex flex-wrap justify-center gap-x-4 sm:gap-x-6 lg:gap-x-8 gap-y-2 lg:gap-y-4 overflow-hidden py-4">
               {["Ready", "to", "Stop"].map((word, i) => (
                 <motion.span
                   key={`w1-${i}`}
                   initial={{ opacity: 0, y: 60, letterSpacing: "0.2em" }}
                   animate={{ opacity: 1, y: 0, letterSpacing: "-0.05em" }}
                   transition={{ duration: 1.2, delay: 0.2 + (i * 0.1), ease: [0.16, 1, 0.3, 1] }}
                   className="inline-block text-white drop-shadow-[0_0_30px_rgba(255,255,255,0.05)]"
                 >
                   {word}
                 </motion.span>
               ))}
               <motion.span
                 initial={{ opacity: 0, y: 60, letterSpacing: "0.2em" }}
                 animate={{ opacity: 1, y: 0, letterSpacing: "-0.05em" }}
                 transition={{ duration: 1.2, delay: 0.5, ease: [0.16, 1, 0.3, 1] }}
                 className="inline-block text-transparent bg-clip-text bg-gradient-to-b from-white via-white to-white/40"
               >
                 Planning
               </motion.span>
               
               {/* Force line break on desktop */}
               <div className="basis-full h-0 hidden xl:block" />

               {["and", "Start"].map((word, i) => (
                 <motion.span
                   key={`w2-${i}`}
                   initial={{ opacity: 0, y: 60, letterSpacing: "0.2em" }}
                   animate={{ opacity: 1, y: 0, letterSpacing: "-0.05em" }}
                   transition={{ duration: 1.2, delay: 0.6 + (i * 0.1), ease: [0.16, 1, 0.3, 1] }}
                   className="inline-block text-white drop-shadow-[0_0_30px_rgba(255,255,255,0.05)]"
                 >
                   {word}
                 </motion.span>
               ))}
               <motion.span
                 initial={{ opacity: 0, y: 60, letterSpacing: "0.2em", scale: 0.9, rotate: -2 }}
                 animate={{ opacity: 1, y: 0, letterSpacing: "-0.05em", scale: 1, rotate: 0 }}
                 transition={{ duration: 1.4, delay: 0.8, ease: [0.16, 1, 0.3, 1] }}
                 className="inline-block text-gold drop-shadow-[0_0_40px_rgba(239,159,39,0.4)] italic pr-4"
               >
                 Building.
               </motion.span>
            </h1>
          </div>

          {/* Hero CTAs / Subtext */}
          <motion.div 
            style={{ 
               opacity: useTransform(scrollYProgress, [0, 0.2], [1, 0]),
               y: useTransform(scrollYProgress, [0, 0.2], [0, 20])
            }}
            className="flex flex-col items-center z-20"
          >
            <Reveal delay={1.1}>
              <p className="text-white/50 text-xl md:text-2xl max-w-4xl leading-relaxed font-light mb-16 px-4 text-center">
                Traditional consultants hand you a roadmap. We give you a compass, a map of the terrain, and guides who&apos;ve already charted what&apos;s next. <br className="hidden md:block" />
                <span className="text-white font-medium mt-4 block">Let&apos;s solve something impossible together.</span>
              </p>
            </Reveal>
          </motion.div>
        </motion.div>
      </section>

      {/* ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
          SECTION 2: PRE-FORM TRUST BUILDER (WHAT HAPPENS NEXT)
      ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━ */}
      <section className="relative w-full pt-32 pb-10 px-6 bg-white text-navy rounded-t-[5rem] -mt-10 z-20 overflow-hidden">
        {/* Subtle Decorative Lines merging down into Section 3 */}
        <div className="absolute top-0 right-0 w-full h-[200%] bg-[radial-gradient(#042C53_1px,transparent_1px)] [background-size:40px_40px] opacity-[0.03] pointer-events-none" />
        
        <div className="max-w-[1300px] mx-auto relative z-10 border-b border-navy/10 pb-20 mt-10">
          <Reveal>
             <div className="mb-24 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 px-4 items-center max-w-6xl mx-auto">
               <div className="lg:col-span-6 flex justify-start lg:justify-end pr-0 lg:pr-8">
                 <h2 className="text-5xl md:text-7xl lg:text-[6rem] leading-[0.9] font-bold tracking-tighter font-[family-name:var(--font-display)]">
                   The Path <br /><span className="text-navy/30 italic font-light">Forward.</span>
                 </h2>
               </div>
               
               <div className="lg:col-span-6 lg:border-l lg:border-navy/10 lg:pl-12 flex items-center h-fit pt-4 lg:pt-0">
                 <p className="max-w-md text-navy/50 leading-relaxed text-lg font-light">
                   We don&apos;t believe in generic roadmaps. Our engagement process is designed to diagnose, architect, and solve your specific AI challenges with absolute precision.
                 </p>
               </div>
             </div>
          </Reveal>

          <div className="grid grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-navy/10">
            {/* Step 1 */}
            <Reveal delay={0.1}>
              <div className="flex flex-col px-4 md:px-0 md:pr-12 lg:pr-16 group h-full py-12 md:py-0 transition-all duration-500">
                 <div className="flex justify-between items-start mb-16">
                    <span className="text-xs font-bold text-gold tracking-widest uppercase">Phase I</span>
                    <svg className="w-5 h-5 text-navy/20 group-hover:text-gold transition-colors duration-500" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                      <rect x="3" y="4" width="18" height="18" rx="2" ry="2" />
                      <line x1="16" y1="2" x2="16" y2="6" />
                      <line x1="8" y1="2" x2="8" y2="6" />
                      <line x1="3" y1="10" x2="21" y2="10" />
                    </svg>
                 </div>
                 <h3 className="text-2xl font-bold text-navy mb-4 tracking-tight group-hover:text-gold transition-colors duration-300">Qualifier Call</h3>
                 <p className="text-navy/50 leading-relaxed text-sm">We confirm fit and understand your current pain points. No generic advice, just focused problem-solving.</p>
              </div>
            </Reveal>

            {/* Step 2 */}
            <Reveal delay={0.2}>
              <div className="flex flex-col px-4 md:px-12 lg:px-16 group h-full py-12 md:py-0 transition-all duration-500">
                 <div className="flex justify-between items-start mb-16">
                    <span className="text-xs font-bold text-navy/30 group-hover:text-gold transition-colors tracking-widest uppercase">Phase II</span>
                    <svg className="w-5 h-5 text-navy/20 group-hover:text-gold transition-colors duration-500" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round">
                      <path d="M22 12h-4l-3 9L9 3l-3 9H2" />
                    </svg>
                 </div>
                 <h3 className="text-2xl font-bold text-navy mb-4 tracking-tight group-hover:text-gold transition-colors duration-300">AI Diagnostic</h3>
                 <p className="text-navy/50 leading-relaxed text-sm">We assess your data infrastructure, security posture, and risk profile to build a solid foundation.</p>
              </div>
            </Reveal>

            {/* Step 3 */}
            <Reveal delay={0.3}>
              <div className="flex flex-col px-4 md:px-0 md:pl-12 lg:pl-16 group h-full py-12 md:py-0 transition-all duration-500">
                 <div className="flex justify-between items-start mb-16">
                    <span className="text-xs font-bold text-navy/30 group-hover:text-gold transition-colors tracking-widest uppercase">Phase III</span>
                    <svg className="w-5 h-5 text-navy/20 group-hover:text-gold transition-colors duration-500" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round">
                      <polygon points="12 2 2 7 12 12 22 7 12 2" />
                      <polyline points="2 12 12 17 22 12" />
                      <polyline points="2 17 12 22 22 17" />
                    </svg>
                 </div>
                 <h3 className="text-2xl font-bold text-navy mb-4 tracking-tight group-hover:text-gold transition-colors duration-300">Implementation</h3>
                 <p className="text-navy/50 leading-relaxed text-sm">You receive a preliminary architecture proposal—no strings attached. A clear map to production.</p>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
          SECTION 3: THE FORM (PRIMARY CONVERSION ELEMENT)
      ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━ */}
      <section id="contact-interface" className="relative w-full pt-20 pb-40 px-4 md:px-6 bg-[#FAF9F6] overflow-hidden">
        {/* Subtle Decorative Background */}
        <div className="absolute inset-0 bg-[radial-gradient(#042C53_1px,transparent_1px)] [background-size:32px_32px] opacity-[0.03]" />
        
        <div className="max-w-[1300px] mx-auto relative z-10 flex flex-col items-center text-center mb-12 pt-6">
          <Reveal>
            <h2 className="text-navy text-5xl md:text-7xl lg:text-[6rem] leading-[0.9] font-bold tracking-tighter mb-6 font-[family-name:var(--font-display)]">
              Let&apos;s build <span className="text-gold italic font-light">what&apos;s next.</span>
            </h2>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="text-navy/60 text-lg md:text-xl max-w-3xl leading-relaxed">
              We engineer bespoke solutions for complex problems. Share your goals, <br />
              and our technical team will review your requirements within one business day.
            </p>
          </Reveal>
        </div>

        <div className="max-w-[950px] mx-auto relative z-10 bg-white p-14 rounded-[3.5rem] border border-navy/5 shadow-[0_20px_80px_rgba(0,0,0,0.04)]">
          <form className="space-y-12">
            
            {/* TIER 1: IDENTITY */}
            <Reveal delay={0.1}>
              <div className="space-y-6">
                <div className="flex items-center gap-4 mb-1">
                   <h3 className="text-2xl font-bold text-navy tracking-tight">Identity Details</h3>
                </div>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="flex flex-col gap-4 group">
                    <label className="text-[10px] font-black uppercase tracking-[0.2em] text-navy/70 group-focus-within:text-gold transition-colors">Full Name <span className="text-[#EF9F27]">*</span></label>
                    <input 
                      type="text" 
                      required
                      placeholder="Jane Doe"
                      className="w-full bg-navy/[0.03] border border-transparent rounded-2xl px-8 py-4 text-navy md:text-lg placeholder:text-navy/40 focus:outline-none focus:border-gold/30 focus:bg-white focus:shadow-sm transition-all font-medium" 
                    />
                  </div>
                  <div className="flex flex-col gap-4 group">
                    <label className="text-[10px] font-black uppercase tracking-[0.2em] text-navy/70 group-focus-within:text-gold transition-colors">Email Address <span className="text-[#EF9F27]">*</span></label>
                    <input 
                      type="email" 
                      required
                      placeholder="jane@company.com"
                      className="w-full bg-navy/[0.03] border border-transparent rounded-2xl px-8 py-4 text-navy md:text-lg placeholder:text-navy/40 focus:outline-none focus:border-gold/30 focus:bg-white focus:shadow-sm transition-all font-medium" 
                    />
                  </div>
                  <div className="flex flex-col gap-4 group md:col-span-2">
                    <label className="text-[10px] font-black uppercase tracking-[0.2em] text-navy/70 group-focus-within:text-gold transition-colors">Company Website</label>
                    <input 
                      type="url" 
                      placeholder="https://company.com"
                      className="w-full bg-navy/[0.03] border border-transparent rounded-2xl px-8 py-4 text-navy md:text-lg placeholder:text-navy/40 focus:outline-none focus:border-gold/30 focus:bg-white focus:shadow-sm transition-all font-medium" 
                    />
                  </div>
                </div>
              </div>
            </Reveal>

            {/* TIER 2: SOLUTION ALIGNMENT */}
            <Reveal delay={0.2}>
              <div className="space-y-6 pt-0">
                <div className="flex flex-col mb-4 gap-1">
                   <div className="flex items-center gap-4 mb-0">
                      <h3 className="text-2xl font-bold text-navy tracking-tight">Solution Alignment</h3>
                   </div>
                   <p className="text-[11px] font-semibold text-navy/60">Select relevant areas requiring strategic intervention.</p>
                </div>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {/* Option 1 */}
                  <label className="relative cursor-pointer group">
                    <input type="checkbox" name="services" value="generative-ai" className="peer sr-only" />
                    <div className="p-6 md:p-8 rounded-3xl border border-navy/10 bg-[#fafafa] peer-checked:bg-gold-[0.03] peer-checked:border-gold/60 hover:border-navy/20 transition-all duration-300 h-full flex flex-col justify-center shadow-sm hover:shadow-md peer-checked:shadow-[0_10px_30px_rgba(239,159,39,0.08)]">
                      <h4 className="font-bold text-navy text-xl group-hover:text-gold peer-checked:text-gold mb-2 transition-colors">Generative AI (Multimodal)</h4>
                      <p className="text-sm text-navy/70 leading-relaxed font-medium">Voice/Video AI, Creative Automation</p>
                    </div>
                    <div className="absolute top-8 right-8 opacity-0 peer-checked:opacity-100 text-gold transition-all duration-300 scale-50 peer-checked:scale-100 bg-white rounded-full shadow-sm">
                       <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                         <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                       </svg>
                    </div>
                  </label>

                  {/* Option 2 */}
                  <label className="relative cursor-pointer group">
                    <input type="checkbox" name="services" value="rag-systems" className="peer sr-only" />
                    <div className="p-6 md:p-8 rounded-3xl border border-navy/10 bg-[#fafafa] peer-checked:bg-gold-[0.03] peer-checked:border-gold/60 hover:border-navy/20 transition-all duration-300 h-full flex flex-col justify-center shadow-sm hover:shadow-md peer-checked:shadow-[0_10px_30px_rgba(239,159,39,0.08)]">
                      <h4 className="font-bold text-navy text-xl group-hover:text-gold peer-checked:text-gold mb-2 transition-colors">Enterprise RAG Systems</h4>
                      <p className="text-sm text-navy/70 leading-relaxed font-medium">Secure Knowledge Search, Citation-Backed Answers</p>
                    </div>
                    <div className="absolute top-8 right-8 opacity-0 peer-checked:opacity-100 text-gold transition-all duration-300 scale-50 peer-checked:scale-100 bg-white rounded-full shadow-sm">
                       <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                         <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                       </svg>
                    </div>
                  </label>

                  {/* Option 3 */}
                  <label className="relative cursor-pointer group">
                    <input type="checkbox" name="services" value="agentic-workflows" className="peer sr-only" />
                    <div className="p-6 md:p-8 rounded-3xl border border-navy/10 bg-[#fafafa] peer-checked:bg-gold-[0.03] peer-checked:border-gold/60 hover:border-navy/20 transition-all duration-300 h-full flex flex-col justify-center shadow-sm hover:shadow-md peer-checked:shadow-[0_10px_30px_rgba(239,159,39,0.08)]">
                      <h4 className="font-bold text-navy text-xl group-hover:text-gold peer-checked:text-gold mb-2 transition-colors">Agentic Workflows</h4>
                      <p className="text-sm text-navy/70 leading-relaxed font-medium">Multi-Agent Systems, Autonomous Action-Oriented Bots</p>
                    </div>
                    <div className="absolute top-8 right-8 opacity-0 peer-checked:opacity-100 text-gold transition-all duration-300 scale-50 peer-checked:scale-100 bg-white rounded-full shadow-sm">
                       <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                         <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                       </svg>
                    </div>
                  </label>

                  {/* Option 4 */}
                  <label className="relative cursor-pointer group">
                    <input type="checkbox" name="services" value="ai-strategy" className="peer sr-only" />
                    <div className="p-6 md:p-8 rounded-3xl border border-navy/10 bg-[#fafafa] peer-checked:bg-gold-[0.03] peer-checked:border-gold/60 hover:border-navy/20 transition-all duration-300 h-full flex flex-col justify-center shadow-sm hover:shadow-md peer-checked:shadow-[0_10px_30px_rgba(239,159,39,0.08)]">
                      <h4 className="font-bold text-navy text-xl group-hover:text-gold peer-checked:text-gold mb-2 transition-colors">AI Strategy</h4>
                      <p className="text-sm text-navy/70 leading-relaxed font-medium">Readiness Assessment, Governance Frameworks, Compliance Auditing</p>
                    </div>
                    <div className="absolute top-8 right-8 opacity-0 peer-checked:opacity-100 text-gold transition-all duration-300 scale-50 peer-checked:scale-100 bg-white rounded-full shadow-sm">
                       <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                         <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                       </svg>
                    </div>
                  </label>
                </div>
              </div>
            </Reveal>

            {/* TIER 3: SCOPE */}
            <Reveal delay={0.3}>
              <div className="space-y-6 pt-0">
                <div className="flex items-center gap-4 mb-4">
                   <h3 className="text-2xl font-bold text-navy tracking-tight">Scope & Context</h3>
                </div>
                
                <div className="grid grid-cols-1 gap-12">
                  <div className="flex flex-col gap-4 group">
                    <label className="text-[10px] font-black uppercase tracking-[0.2em] text-navy/70 group-focus-within:text-gold transition-colors">Target Project Scope <span className="text-[#EF9F27]">*</span></label>
                    <div className="relative">
                      <select required defaultValue="" className="w-full bg-navy/[0.03] border border-transparent rounded-2xl px-8 py-4 text-navy md:text-lg focus:outline-none focus:border-gold/30 focus:bg-white focus:shadow-sm transition-all font-medium appearance-none cursor-pointer">
                        <option value="" disabled hidden>Select project scope...</option>
                        <option value="poc">Proof of Concept / Pilot (&lt; $50K)</option>
                        <option value="dept">Department-Level Implementation ($50K - $250K)</option>
                        <option value="enterprise">Enterprise-Wide Transformation ($250K+)</option>
                        <option value="retainer">Ongoing Retainer / Managed Services</option>
                      </select>
                      <div className="absolute right-8 top-1/2 -translate-y-1/2 pointer-events-none text-navy/30 group-hover:text-gold transition-colors">
                        <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                           <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
                        </svg>
                      </div>
                    </div>
                  </div>

                  <div className="flex flex-col gap-6 group relative pt-4">
                    <div className="flex justify-between items-end">
                       <label className="text-[10px] font-black uppercase tracking-[0.2em] text-navy/70 group-focus-within:text-gold transition-colors">Project Context</label>
                       <span className="text-[10px] font-bold text-navy/40">Max 500 characters</span>
                    </div>
                    <textarea 
                      required
                      maxLength={500}
                      rows={2}
                      placeholder="Share goals, challenges, or timeline."
                      className="w-full bg-navy/[0.03] border border-transparent rounded-2xl p-5 md:p-6 text-navy placeholder:text-navy/40 focus:outline-none focus:border-gold/30 focus:bg-white focus:shadow-sm transition-all font-medium resize-none leading-relaxed" 
                    />
                  </div>
                </div>
              </div>
            </Reveal>

            {/* Submit Button Area */}
            <Reveal delay={0.4}>
              <div className="pt-12 flex flex-col items-center">
                <div className="w-full md:w-auto">
                  <MagneticButton 
                    type="submit" 
                    variant="minimal" 
                    showIcon={false}
                    className="px-16 py-6 rounded-full border border-navy/20 text-navy font-bold tracking-[0.4em] text-[11px] uppercase hover:bg-navy hover:text-white transition-all duration-500 overflow-hidden group relative"
                  >
                    Submit Inquiry 
                  </MagneticButton>
                </div>
              </div>
            </Reveal>
          </form>
        </div>
      </section>

      {/* ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
          SECTION 4: RISK REVERSAL & SOCIAL PROOF (EDITORIAL NARRATIVE)
      ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━ */}
      <section className="relative w-full pt-0 pb-24 px-6 bg-white overflow-hidden border-t border-navy/5">
        <div className="max-w-[1300px] mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            
            {/* Top Row Part 1: Heading */}
            <div className="lg:col-span-12 xl:col-span-5 sticky top-20 mb-20 lg:mb-0">
              <motion.div
                initial={{ opacity: 0, filter: 'blur(20px)', scale: 0.95, y: 40 }}
                whileInView={{ opacity: 1, filter: 'blur(0px)', scale: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
              >
                <h2 className="text-5xl md:text-6xl lg:text-[5.5rem] font-black tracking-tighter font-[family-name:var(--font-display)] mb-12 leading-[1.05] text-navy">
                  Built for <br />
                  <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#D9A14E] via-[#BA7517] to-[#8f6828] drop-shadow-md italic pr-10 inline-block">Technical Oversight.</span>
                </h2>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, filter: 'blur(15px)', y: 30 }}
                whileInView={{ opacity: 1, filter: 'blur(0px)', y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.2, duration: 1 }}
              >
                <p className="text-navy text-xl md:text-2xl font-semibold leading-relaxed mb-12 max-w-xl">
                  Our consultancy isn&apos;t just about implementation—it&apos;s about rigorous engineering accountability across high-stakes industries.
                </p>
              </motion.div>
            </div>

            {/* Top Row Part 2: Testimonials */}
            <div className="lg:col-span-12 xl:col-span-7 space-y-32 pt-32">
              {[
                { 
                  quote: "Unlike other agencies, Averit team understood that our healthcare data couldn't leave our VPC. Their on-premise RAG solution was compliant from day one.",
                  role: "CTO",
                  company: "Series B Health-Tech Startup"
                },
                { 
                  quote: "Our core concern was traceability. Averit modified their agent architecture to include audit trails that satisfied our internal compliance boards.",
                  role: "Director of AI",
                  company: "Global Fintech Institution"
                }
              ].map((item, i) => (
                <motion.div 
                   key={i} 
                   initial={{ opacity: 0, filter: 'blur(15px)', y: 40, scale: 0.98 }}
                   whileInView={{ opacity: 1, filter: 'blur(0px)', y: 0, scale: 1 }}
                   viewport={{ once: true, margin: "-50px" }}
                   transition={{ delay: 0.5 + (i * 0.25), duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
                   className="group"
                >
                  <div className="space-y-8">
                    <p className="text-xl md:text-3xl font-medium text-navy/70 leading-[1.3] tracking-tight italic">
                      &quot;{item.quote}&quot;
                    </p>
                    <div className="flex items-center gap-6">
                       <div className="w-12 h-[1px] bg-gold/30 group-hover:w-20 group-hover:bg-gold transition-all duration-1000" />
                       <div>
                          <h4 className="text-navy font-bold text-sm uppercase tracking-widest">{item.role}</h4>
                          <p className="text-navy/40 text-[11px] font-bold uppercase tracking-[0.3em] mt-1.5">{item.company}</p>
                       </div>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>

            <div className="lg:col-span-12 mt-4 opacity-0 h-0 overflow-hidden" />
          </div>
        </div>
      </section>

      {/* ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
          SECTION 5: FINAL CALL-TO-ACTION (AVERIT CORE THEME)
      ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━ */}
      <section className="relative w-full pt-20 pb-0 px-6 bg-navy-dark text-white">
        {/* Abstract Technical Background Mesh (Gold Accent) */}
        <div className="absolute inset-0 opacity-[0.03] select-none pointer-events-none bg-[url('https://grainy-gradients.vercel.app/noise.svg')] invert" />
        <motion.div 
          animate={{ 
            scale: [1, 1.1, 1],
            opacity: [0.05, 0.1, 0.05] 
          }}
          transition={{ 
            duration: 8, 
            repeat: Infinity, 
            ease: "easeInOut" 
          }}
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[80%] h-[60%] bg-gold/5 blur-[120px] rounded-full" 
        />

        <div className="max-w-[1300px] mx-auto text-center relative z-10">
          <div className="mb-14 overflow-hidden">
             <h2 className="text-4xl md:text-6xl lg:text-[7.5rem] font-black tracking-tighter font-[family-name:var(--font-display)] mx-auto leading-tight flex flex-col items-center">
               <motion.span 
                 initial={{ opacity: 0, y: 40 }}
                 whileInView={{ opacity: 1, y: 0 }}
                 viewport={{ once: true }}
                 transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
                 className="text-white block mb-2"
               >
                 Built for teams that
               </motion.span>
               <motion.span 
                 initial={{ opacity: 0, scale: 0.9, y: 20 }}
                 whileInView={{ opacity: 1, scale: 1, y: 0 }}
                 viewport={{ once: true }}
                 transition={{ delay: 0.3, duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
                 className="text-transparent bg-clip-text bg-gradient-to-r from-[#D9A14E] via-[#EF9F27] to-[#BA7517] italic px-10 block"
               >
                 Execute.
               </motion.span>
             </h2>
          </div>

          <div className="flex flex-col items-center gap-14 pb-20">
            {/* Primary CTA (Branded Button) */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.6, duration: 1, ease: [0.16, 1, 0.3, 1] }}
              className="w-full flex justify-center"
            >
              <motion.button
                whileHover={{ y: -8, boxShadow: "0 25px 50px rgba(239, 159, 39, 0.2)" }}
                whileTap={{ scale: 0.98 }}
                className="w-full sm:w-[50%] lg:max-w-xl h-20 bg-[#EF9F27] text-navy font-bold tracking-[0.5em] text-[14px] uppercase rounded-full shadow-[0_15px_30px_rgba(0,0,0,0.3)] transition-all duration-700 hover:bg-white hover:text-navy group overflow-hidden relative"
              >
                <span className="relative z-10">Get in Touch</span>
                <div className="absolute inset-0 bg-white translate-y-full group-hover:translate-y-0 transition-transform duration-500" />
              </motion.button>
            </motion.div>
          </div>
        </div>
      </section>

    </main>
  );
}
