"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";
import MagneticButton from "@/components/MagneticButton";
import Reveal from "@/components/Reveal";

export default function HowWeWork() {
  const [activeTab, setActiveTab] = useState("orchestration");
  const [activePhase, setActivePhase] = useState(0);
  const [activeTeam, setActiveTeam] = useState(0);

  const phases = [
    {
      title: "Discovery & Risk Assessment",
      phase: "Phase 1",
      h3: "Classify Before You Build",
      color: "#042C53",
      icon: (
        <svg fill="none" viewBox="0 0 24 24" stroke="currentColor" className="w-full h-full">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12.75L11.25 15 15 9.75m-3-7.036A11.959 11.959 0 013.598 6 11.99 11.99 0 003 9.744c0 5.592 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.31-.21-2.571-.598-3.751A11.959 11.959 0 0112 2.714z" />
        </svg>
      ),
      happens: [
        "AI Use Case Inventory creation",
        "Risk classification per regulatory requirements (High/Medium/Low)",
        "Model Strategy Selection: Open Source vs. Closed Source trade-off analysis"
      ],
      responsible: "We map every AI use case to regulatory frameworks (GDPR, HIPAA, NIST AI RMF, EU AI Act, DPDP Act) before writing a single line of code.",
      deliverable: ["AI Readiness Assessment Report", "Risk Heat Map"]
    },
    {
      title: "Design & Data Preparation",
      phase: "Phase 2",
      h3: "Sanitize Data, Architect Security",
      color: "#0C447C",
      icon: (
        <svg fill="none" viewBox="0 0 24 24" stroke="currentColor" className="w-full h-full">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M16.5 10.5V6.75a4.5 4.5 0 10-9 0v3.75m-.75 11.25h10.5a2.25 2.25 0 002.25-2.25v-6.75a2.25 2.25 0 00-2.25-2.25H6.75a2.25 2.25 0 00-2.25 2.25v6.75a2.25 2.25 0 00-2.25 2.25z" />
        </svg>
      ),
      happens: [
        "System architecture design",
        "PII Impact Assessment",
        "Dataset Datasheet documentation"
      ],
      responsible: "Data sanitization isn't optional. We mask PII, audit for bias, and create audit trails before any model sees your data.",
      deliverable: ["Technical Architecture Document", "Data Privacy Impact Assessment (DPIA)"]
    },
    {
      title: "Development & Implementation",
      phase: "Phase 3",
      h3: "Build with Boundaries",
      color: "#125899",
      icon: (
        <svg fill="none" viewBox="0 0 24 24" stroke="currentColor" className="w-full h-full">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17.25 6.75L22.5 12l-5.25 5.25m-10.5 0L1.5 12l5.25-5.25m7.5-3l-4.5 16.5" />
        </svg>
      ),
      happens: [
        "Agent/model development",
        "Guardrails implementation (preventing toxic/off-topic output)",
        "Unit testing for hallucination thresholds"
      ],
      responsible: "Every AI agent includes input/output guardrails that reject unsafe prompts and flag unverified responses before they reach users.",
      deliverable: ["Working Prototype (Alpha)", "Guardrail Configuration Report"]
    },
    {
      title: "Red Teaming (The \"Hacking\" Phase)",
      phase: "Phase 4",
      h3: "Attack It Before Adversaries Do",
      color: "#008080",
      icon: (
        <svg fill="none" viewBox="0 0 24 24" stroke="currentColor" className="w-full h-full">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 9v3.75m9-.75a9 9 0 11-18 0 9 9 0 0118 0zm-9 3.75h.008v.008H12v-.008z" />
        </svg>
      ),
      happens: [
        "Internal adversarial testing",
        "Automated vulnerability scanning",
        "Bias audit"
      ],
      responsible: "We simulate real-world attacks—from prompt injections to bias manipulation—to identify and patch vulnerabilities before deployment.",
      deliverable: ["Security Audit Report", "Bias & Fairness Certification"]
    },
    {
      title: "Deployment & Go-Live",
      phase: "Phase 5",
      h3: "Launch with Oversight",
      color: "#2D5A27",
      icon: (
        <svg fill="none" viewBox="0 0 24 24" stroke="currentColor" className="w-full h-full">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15.59 14.37a6 6 0 01-5.84 7.38v-4.8m5.84-2.58a14.98 14.98 0 006.16-12.12A14.98 14.98 0 008.79 8.61m12.76 10.34a14.96 14.96 0 002.76-4.91m-4.04 5.17l-3.32-3.32" />
        </svg>
      ),
      happens: [
        "Production deployment with 'Kill Switch' protocol (master disconnect for toxic output spikes)",
        "Human-in-the-Loop (HITL) protocols for high-stakes actions",
        "Real-time monitoring dashboards"
      ],
      responsible: "Our 'Kill Switch' protocol enables instant service suspension if anomalies are detected. Your brand is never at risk.",
      deliverable: ["Production System", "SLA & Incident Response Plan"]
    },
    {
      title: "Continuous Monitoring & Optimization",
      phase: "Phase 6",
      h3: "AI Doesn't Set-and-Forget",
      color: "#EF9F27",
      icon: (
        <svg fill="none" viewBox="0 0 24 24" stroke="currentColor" className="w-full h-full">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3.75 13.5l10.5-11.25L12 10.5h8.25L9.75 21.75 12 13.5H3.75z" />
        </svg>
      ),
      happens: [
        "Model drift detection (performance degradation over time)",
        "Quarterly Red Teaming exercises",
        "Retraining pipelines for evolving data"
      ],
      responsible: "We monitor for 'bias creep' and 'concept drift' post-deployment, ensuring long-term reliability and fairness.",
      deliverable: ["Monthly Performance Reports", "Managed Services Retainer"]
    }
  ];

  const team = [
    { role: "AI Solutions Architect", desc: "System design, model selection (Open vs. Closed Source), cost optimization" },
    { role: "AI Implementation Engineer", desc: "Agent orchestration, API integrations, frontend connections (LangChain, CrewAI)" },
    { role: "ML Platform Engineer", desc: "GPU management, MLOps, model quantization (LoRA/QLoRA), infrastructure" },
    { role: "AI Ethicist / Compliance Lead", desc: "Red Teaming, bias testing, EU AI Act compliance, policy governance" },
    { role: "AI Transformation Lead", desc: "Workflow re-engineering, change management, user training, adoption strategy" }
  ];

  const tabs = {
    orchestration: {
      title: "Orchestration",
      content: "LangChain, LlamaIndex, Flowise—building the logical pathways that connect models to your business data."
    },
    guardrails: {
      title: "Guardrails & Safety",
      items: [
        { name: "NVIDIA NeMo Guardrails", desc: "Prevents toxic/off-topic outputs" },
        { name: "Guardrails AI", desc: "Policy enforcement layer" },
        { name: "Microsoft Presidio", desc: "PII detection/redaction" },
        { name: "Garak", desc: "LLM vulnerability scanning" }
      ]
    },
    privacy: {
      title: "Privacy",
      content: "Confidential computing, differential privacy, and PII masking to ensure data is never exposed during inference."
    },
    explainability: {
      title: "Explainability",
      content: "SHAP/LIME analysis and automated citation logging to identify exactly why an AI made a specific decision."
    }
  };

  return (
    <main className="relative min-h-screen text-navy font-sans overflow-x-hidden">

      {/* ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
          ULTRA-PREMIUM ENTERPRISE SAAS HERO
      ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━ */}
      <section className="relative w-full min-h-screen flex items-center justify-center pt-[120px] pb-24 px-6 lg:px-12 xl:px-24 overflow-hidden bg-navy selection:bg-gold/20">
        
        {/* ATMOSPHERIC PREMIUM BACKGROUND */}
        <div className="absolute inset-0 z-0 pointer-events-none">
          {/* Main Ambient Radial Glows */}
          <div className="absolute top-[-10%] right-[0%] w-[600px] h-[600px] bg-gold/10 blur-[150px] rounded-full" />
          <div className="absolute bottom-[-10%] left-[-5%] w-[800px] h-[800px] bg-sky/10 blur-[150px] rounded-full" />
          
          {/* Subtle Central Glow for Visual Depth */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-gold/5 via-transparent to-transparent opacity-100" />
        </div>

        <div className="max-w-[1400px] mx-auto w-full grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center relative z-20 pt-20 lg:pt-0">
          
          {/* LEFT CONTENT: THE PROPOSITION */}
          <div className="flex flex-col items-start z-20">
            {/* Minimal High-End Tag */}
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
              className="px-4 py-1.5 rounded-full bg-gold/10 backdrop-blur-xl border border-gold/20 text-[11px] font-bold text-gold tracking-[0.2em] uppercase mb-8 shadow-sm flex items-center gap-2"
            >
              How We Work
            </motion.div>

            {/* Precision Headline */}
            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, ease: [0.16, 1, 0.3, 1], delay: 0.1 }}
              className="text-5xl md:text-6xl lg:text-[4.25rem] font-medium text-white tracking-tight leading-[1.1] mb-6"
            >
              From Strategy to <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-white via-gold/80 to-gold">Intelligent Execution</span>
            </motion.h1>

            {/* High-Contrast Description */}
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
              className="max-w-[500px] text-white/70 text-lg lg:text-[1.1rem] font-light leading-relaxed mb-10"
            >
              We design, build, and deploy AI systems with clarity, structure, and control—ensuring every step is transparent, scalable, and aligned with your business goals.
            </motion.p>

            {/* Enterprise CTA Suite */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
            >
              <button className="group relative px-8 py-4 bg-gold text-navy font-bold text-[15px] rounded-full hover:scale-105 transition-all duration-300 shadow-[0_0_20px_rgba(239,159,39,0.2)] hover:shadow-[0_0_30px_rgba(239,159,39,0.4)]">
                <span className="relative z-10">Explore Our Process</span>
              </button>
            </motion.div>
          </div>

          {/* RIGHT VISUAL: THE SHOWCASE */}
          <div className="relative flex justify-center lg:justify-end h-[450px] sm:h-[550px] lg:h-[700px] items-center pointer-events-none mt-10 lg:mt-0">
            
            {/* Soft Glow Pulse on Brain */}
            <motion.div 
              animate={{ opacity: [0.2, 0.4, 0.2], scale: [1, 1.05, 1] }}
              transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
              className="absolute top-[30%] right-[10%] w-[350px] h-[350px] bg-sky/20 blur-[100px] rounded-full pointer-events-none z-0" 
            />

            {/* AI Brain / Hand Visualization */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 1.5, ease: [0.16, 1, 0.3, 1] }}
              className="relative w-full h-full flex items-center justify-center lg:justify-end z-10"
            >
              <motion.div 
                animate={{ y: [-8, 8, -8] }}
                transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
                className="relative w-[130%] sm:w-[120%] lg:w-[150%] h-[130%] lg:h-[150%] -mr-10 lg:-mr-32"
              >
                <Image 
                  src="/ai-hand-brain.png"
                  alt="AI Hand interacting with a Neural Brain"
                  fill
                  className="object-contain object-center lg:object-right"
                  priority
                />
              </motion.div>
            </motion.div>
          </div>

        </div>
        
        {/* Soft blend to next section */}
        <div className="absolute bottom-0 left-0 w-full h-[150px] bg-gradient-to-t from-white to-transparent pointer-events-none z-30" />
      </section>

      {/* ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
          SECTION 2: METHODOLOGY — FLUID EXPANDING ARCHITECTURE
      ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━ */}
      <section className="relative w-full py-24 md:py-32 px-6 overflow-hidden bg-white text-navy selection:bg-gold/20">

        {/* HIGH-FIDELITY BACKGROUND ENGINE */}
        <div className="absolute inset-0 z-0 pointer-events-none overflow-hidden">
          {/* Layer 1: Subtle Technical Grid */}
          <div className="absolute inset-0 opacity-[0.03]"
            style={{ backgroundImage: 'radial-gradient(var(--navy) 0.5px, transparent 0.5px)', backgroundSize: '30px 30px' }} />

          {/* Layer 2: Massive Architecture Watermark */}
          <div className="absolute top-[10%] left-0 w-full flex justify-center opacity-[0.015] select-none">
            <span className="text-[25vw] font-black tracking-tighter text-navy whitespace-nowrap">PROCESS</span>
          </div>

          {/* Layer 3: Strategic Glow Points */}
          <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-gold/5 blur-[120px] rounded-full translate-x-1/2 -translate-y-1/2" />
          <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-navy/5 blur-[120px] rounded-full -translate-x-1/2 translate-y-1/2" />
        </div>

        <div className="max-w-[1400px] mx-auto relative z-10">

          {/* SECTION HEADER — CENTERED & STRUCTURED */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
            className="mb-24 text-center max-w-4xl mx-auto"
          >
            {/* Vian Pill Tag */}
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-navy/5 border border-navy/5 mb-8 backdrop-blur-md">
              <div className="w-1.5 h-1.5 rounded-full bg-gold animate-pulse" />
              <span className="text-[10px] font-black uppercase tracking-[0.3em] text-navy/40">Working Steps</span>
            </div>

            <h2 className="text-5xl md:text-7xl lg:text-8xl font-black text-navy leading-[0.95] tracking-tighter mb-8 drop-shadow-sm">
              STRATEGIC <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-b from-gold via-gold/80 to-gold-dark italic pr-4">METHODOLOGY.</span>
            </h2>

            <p className="text-navy/50 text-lg md:text-xl font-medium leading-relaxed max-w-2xl mx-auto">
              A high-fidelity framework designed for absolute reliability, transparency, and enterprise-grade safety.
            </p>
          </motion.div>

          {/* STRUCTURED GRID — VIAN INSPIRED */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
            {phases.map((phase, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 1, delay: idx * 0.1, ease: [0.16, 1, 0.3, 1] }}
                className="group relative bg-white/40 backdrop-blur-sm border border-navy/[0.04] p-10 md:p-12 rounded-[3.5rem] transition-all duration-700 hover:bg-white hover:shadow-[0_40px_100px_-20px_rgba(3,30,56,0.1)] hover:-translate-y-2"
              >
                {/* Large Background Ghost Number */}
                <div className="absolute top-8 right-12 text-8xl md:text-9xl font-black text-navy/[0.02] select-none group-hover:text-gold/[0.05] transition-colors duration-700">
                  0{idx + 1}
                </div>

                {/* Card Identity */}
                <div className="relative z-10 flex flex-col h-full">
                  <div className="flex items-center gap-5 mb-10">
                    <div className="w-14 h-14 rounded-2xl bg-navy/5 flex items-center justify-center text-navy/40 group-hover:bg-gold group-hover:text-white transition-all duration-700 shadow-sm group-hover:shadow-gold/20">
                      <div className="w-7 h-7">{phase.icon}</div>
                    </div>
                    <div className="flex flex-col">
                      <span className="text-[10px] font-black uppercase tracking-[0.3em] text-gold">Phase 0{idx + 1}</span>
                      <h3 className="text-2xl font-black text-navy tracking-tight">{phase.title}</h3>
                    </div>
                  </div>

                  {/* Body Content */}
                  <div className="space-y-6 flex-1">
                    <div className="space-y-4">
                      <p className="text-navy/60 text-[15px] leading-relaxed font-medium">
                        {phase.happens[0]}
                      </p>
                    </div>

                    <div className="pt-6 border-t border-navy/[0.05]">
                      <p className="text-navy/40 text-[10px] font-black uppercase tracking-[0.2em] mb-4">Strategic Responsibility</p>
                      <p className="text-navy text-sm font-semibold italic leading-relaxed">
                        "{phase.responsible}"
                      </p>
                    </div>
                  </div>

                  {/* Deliverables Footer */}
                  <div className="mt-10 pt-8 border-t border-navy/[0.05]">
                    <div className="flex flex-wrap gap-2">
                      {phase.deliverable.slice(0, 3).map((d, i) => (
                        <span key={i} className="px-3 py-1.5 bg-navy/[0.03] border border-navy/[0.02] rounded-full text-[10px] font-bold text-navy/50 transition-all group-hover:border-gold/20 group-hover:text-gold">
                          {d}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Vian Style Circular Arrow Accent (Lower Right) */}
                  <div className="absolute bottom-10 right-10 w-12 h-12 rounded-full border border-navy/[0.05] flex items-center justify-center text-navy/20 opacity-0 transform translate-y-4 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-700 group-hover:border-gold/30 group-hover:text-gold">
                    <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                    </svg>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

        </div>

        {/* SECTION FOOTER — REFINED ARCHITECTURAL LINE */}
        <div className="max-w-[1400px] mx-auto mt-24 flex items-center gap-8 relative z-10 opacity-30">
          <div className="h-[1px] flex-1 bg-gradient-to-r from-transparent via-navy/20 to-navy/20" />
          <div className="flex items-center gap-4">
            <div className="w-1.5 h-1.5 rounded-full bg-gold" />
            <p className="text-[10px] font-black uppercase tracking-[0.5em]">Averit Deployment Architecture 2.0</p>
            <div className="w-1.5 h-1.5 rounded-full bg-gold" />
          </div>
          <div className="h-[1px] flex-1 bg-gradient-to-l from-transparent via-navy/20 to-navy/20" />
        </div>
      </section>


      {/* ──────────────────────────────────────────────────────────────────
          TEAM SECTION REMOVED
      ────────────────────────────────────────────────────────────────── */}






      {/* ──────────────────────────────────────────────────────────────────
          TECH SECTION REMOVED
      ────────────────────────────────────────────────────────────────── */}


      {/* ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
          SECTION 5: THE STRATEGIC FINALE (WELL-STRUCTURED & KINETIC)
      ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━ */}
      <section className="relative w-full py-20 md:py-28 px-6 bg-navy overflow-hidden">

        {/* THEMATIC BACKGROUND ENGINE — STRUCTURED DEPTH */}
        <div className="absolute inset-0 z-0 pointer-events-none overflow-hidden">
          {/* Subtle Floating Cube — Strategic Presence */}
          <motion.div
            animate={{
              y: [0, -20, 0],
              rotate: [0, 5, 0]
            }}
            transition={{
              duration: 6,
              repeat: Infinity,
              ease: "easeInOut"
            }}
            className="absolute right-[10%] top-1/4 w-[500px] h-[500px] opacity-15"
          >
            <Image src="/cube.png" alt="3D Architecture" fill className="object-contain" />
          </motion.div>

          {/* Subtle Floor Glow */}
          <div className="absolute inset-x-0 bottom-0 h-full bg-radial-gradient(circle at 50% 100%, rgba(239,159,39,0.08) 0%, transparent 60%)" />
        </div>

        <div className="max-w-[1200px] mx-auto text-center relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
          >
            {/* Tagline Indicator */}
            <div className="flex items-center justify-center gap-4 mb-10">
              <div className="w-10 h-[1px] bg-gold/30" />
              <span className="text-gold font-bold tracking-[0.4em] text-[10px] uppercase">Averit Intelligence Core</span>
              <div className="w-10 h-[1px] bg-gold/30" />
            </div>

            {/* RESTORED & STRUCTURED HEADING */}
            <h2 className="text-4xl md:text-6xl lg:text-[5rem] font-black leading-[1.05] tracking-tighter text-white mb-16 font-[family-name:var(--font-display)]">
              Ready to Build AI That&apos;s <br />
              <span className="text-gold italic pr-4">Transparent, Compliant, & Trustworthy?</span>
            </h2>

            {/* FOCUSED ACTION AREA */}
            <div className="flex flex-col items-center gap-10">
              <MagneticButton
                showIcon={true}
                className="px-14 h-16 bg-transparent border border-gold/40 text-gold font-bold tracking-[0.3em] text-[12px] uppercase rounded-full shadow-[0_20px_50px_rgba(239,159,39,0.1)] hover:bg-gold hover:text-navy transition-all duration-500"
              >
                Start Your AI Readiness Audit
              </MagneticButton>
            </div>
          </motion.div>
        </div>

        {/* Framing Borders (Adds to well-structured design) */}
        <div className="absolute inset-10 border border-white/5 pointer-events-none" />
      </section>


    </main>
  );
}
