"use client";

import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import MagneticButton from "@/components/MagneticButton";

// ─── STYLES & TOKENS (MATCHING MAIN SITE) ───────────────────────────────────
const THEME = {
  navy: "#042C53",
  navyDark: "#031e38",
  gold: "#EF9F27",
  goldLight: "#FAEEDA",
  bgSoft: "#fcfdfe",
  grayText: "rgba(4, 44, 83, 0.6)",
  borderSoft: "rgba(4, 44, 83, 0.1)",
  shadowSoft: "shadow-[10px_10px_40px_rgba(0,0,0,0.03),-10px_-10px_40px_rgba(255,255,255,0.7)]",
};

// ─── DATA ────────────────────────────────────────────────────────────────────
const USE_CASE_DATA = {
  genai: {
    label: "Generative AI",
    icon: (
      <div className="w-14 h-14 bg-sky-50 rounded-2xl flex items-center justify-center group-hover:bg-gold transition-colors duration-500 shadow-sm border border-navy/5">
        <svg className="w-7 h-7 text-navy group-hover:text-white transition-colors duration-500" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M13 10V3L4 14h7v7l9-11h-7z" />
        </svg>
      </div>
    ),
    bannerTitle: "Averit Generative AI — Multi-modal Intelligence at Scale",
    bannerSub: "Deploy secure foundation models (GPT-4, Claude, Llama 3) for content, voice, and media generation with built-in PII redaction and brand safety.",
    img: "/download.png",
    industries: [
      {
        id: "hc",
        name: "Healthcare",
        header: "Generative AI in Healthcare: Slashing Admin Overhead while Maintaining HIPAA Standards",
        challenge: "Clinicians spend nearly 40% of their workday on transcription and coding, leading to burnout and critical delays in patient case updates.",
        cases: [
          { title: "Voice-Enabled Medical Scribe", desc: "Real-time transcription using fine-tuned Whisper models directly integrated into your EHR of choice.", badges: ["✓ HIPAA Compliant", "✓ PII Redaction", "✓ On-Premise Llama 3"], outcome: "65% reduction in admin time · Audit-ready clinical notes · Reduced burnout" },
          { title: "Patient Education Synthesis", desc: "Convert complex medical reports into easy-to-understand patient discharge instructions automatically.", badges: ["✓ Multi-lingual Support", "✓ Safety Red-Teaming"], outcome: "50% improvement in patient compliance · 24/7 Digital Assistant" },
          { title: "Clinical Support Assistant", desc: "LLM-based assistant to help doctors cross-reference latest research with patient symptoms securely.", badges: ["✓ Citation Enforced", "✓ VPC Isolated"], outcome: "Faster diagnostic research · Reliable medical insights" }
        ]
      },
      {
        id: "fi",
        name: "Finance",
        header: "Generative AI in Finance: Trusted Reporting and Compliance Automation",
        challenge: "Financial analysts manually synthesize data from SEC filings and terminal feeds, a process prone to human error and regulatory risk.",
        cases: [
          { title: "Automated Regulatory Synthesis", desc: "Synthesize thousands of pages of global financial regulations into actionable compliance summaries.", badges: ["✓ Zero-Hallucination Guardrails", "✓ SHAP Explainability"], outcome: "80% faster report generation · 100% audit-trail transparency" },
          { title: "Personalized Wealth Narratives", desc: "Generate individualized portfolio reviews in your institutional brand voice for HNW clients.", badges: ["✓ Human-in-the-Loop Approval", "✓ Brand Guardrails"], outcome: "45% more client engagement · Significant advisor time-savings" },
          { title: "Fraud Pattern Narrative AI", desc: "Turn complex quantitative fraud detection signals into clear, plain-language investigative reports.", badges: ["✓ Bias Audited", "✓ Real-time Monitoring"], outcome: "Faster fraud investigations · Audit-ready evidence" }
        ]
      },
      {
        id: "sa",
        name: "SaaS & Sales",
        header: "Generative AI in SaaS: Transforming Customer Success and User Adoption",
        challenge: "Product teams struggle with documentation debt and low feature adoption due to high technical barriers.",
        cases: [
          { title: "Interactive Feature Onboarding", desc: "Generate personalized product tours and video-simulated tutorials on-the-fly for new users.", badges: ["✓ Multi-modal output", "✓ Dynamic UI Sync"], outcome: "55% better time-to-value · Reduced Churn" },
          { title: "Automated Codebase Docs", desc: "Auto-generate developer guides and API references from Git commits using Averit's specialized LLM stack.", badges: ["✓ Security Scanned", "✓ Git-Integrated"], outcome: "40% faster onboarding for developers" },
          { title: "Direct Lead Outreach AI", desc: "Generate intent-based, hyper-personalized outreach sequences that integrate with Salesforce/Hubspot.", badges: ["✓ CRM Integrated", "✓ Intent-Aware"], outcome: "34% higher reply rates · Automated sales sequences" }
        ]
      }
    ]
  },
  rag: {
    label: "Enterprise RAG",
    icon: (
      <div className="w-14 h-14 bg-sky-50 rounded-2xl flex items-center justify-center group-hover:bg-gold transition-colors duration-500 shadow-sm border border-navy/5">
        <svg className="w-7 h-7 text-navy group-hover:text-white transition-colors duration-500" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
        </svg>
      </div>
    ),
    bannerTitle: "Averit Enterprise RAG — Your Data, Your LLM, No Leaks.",
    bannerSub: "Unify SharePoint, Confluence, Slack, and local databases into a secure neural knowledge graph for instant, citation-backed answers.",
    img: "/transparent_glass_document_knowledge_cube_premium_1775211654713.png",
    industries: [
      {
        id: "ent",
        name: "Enterprise",
        header: "Enterprise RAG: Ending Knowledge Fragmentation and Internal Silos",
        challenge: "Institutional knowledge is buried in millions of Slack messages and buried PDFs, costing employees 10+ hours a week in manual searching.",
        cases: [
          { title: "Neural Knowledge Search", desc: "Search across every corporate silo with citation-linked answers that show you exactly where the facts came from.", badges: ["✓ VectorDB Powered", "✓ Role-Based Access"], outcome: "75% reduction in internal query resolution time · 90% accuracy" },
          { title: "Strategic Decision Hub", desc: "Enable executives to query project archives and market research for data-driven strategic planning.", badges: ["✓ Sensitive Info Guardrails", "✓ XAI Dashboards"], outcome: "50% faster analysis for leadership" },
          { title: "HR & Policy AI Assistant", desc: "A 24/7 internal bot that answers complex benefit and policy questions with 100% policy alignment.", badges: ["✓ PII Security", "✓ Compliance Verified"], outcome: "65% fewer HR support tickets" }
        ]
      }
    ]
  },
  agentic: {
    label: "Agentic AI",
    icon: (
      <div className="w-14 h-14 bg-sky-50 rounded-2xl flex items-center justify-center group-hover:bg-gold transition-colors duration-500 shadow-sm border border-navy/5">
        <svg className="w-7 h-7 text-navy group-hover:text-white transition-colors duration-500" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M9 3v2m6-2v2M9 19v2m6-2v2M5 9H3m2 6H3m18-6h-2m2 6h-2M7 19h10a2 2 0 002-2V7a2 2 0 00-2-2H7a2 2 0 00-2 2v10a2 2 0 002 2zM9 9h6v6H9V9z" />
        </svg>
      </div>
    ),
    bannerTitle: "Averit Agentic Workflows — AI That Doesn't Just Think, It Does.",
    bannerSub: "Orchestrate multi-step autonomous workflows across your tech stack with built-in human-in-the-loop approval gates.",
    img: "/transparent_neural_network_agent_sculpture_premium_1775211672896.png",
    industries: [
      {
        id: "hc",
        name: "Healthcare",
        header: "Agentic Workflows in Healthcare: Orchestrating the Patient Journey",
        challenge: "Manual scheduling and insurance verification processes cause massive operational bottlenecks and patient frustration.",
        cases: [
          { title: "Autonomous Scheduling Agent", desc: "Voice and chat agents that negotiate availability, verify insurance, and book appointments via API.", badges: ["✓ HITL Approval", "✓ Kill-Switch Enabled"], outcome: "50% less scheduling delay · 30% more capacity" },
          { title: "Managed Claim Processing", desc: "Agents that gather patient data, cross-check insurance codes, and submit initial claims autonomously.", badges: ["✓ Observability Embedded", "✓ Permission Scoped"], outcome: "40% reduction in claim denials" },
          { title: "Post-Care Monitoring", desc: "Autonomous follow-up agents that monitor patient recovery signals and escalate to human nurses only when needed.", badges: ["✓ Clinical Alert Safety", "✓ HIPAA Secure"], outcome: "22% better recovery outcomes" }
        ]
      },
      {
        id: "rt",
        name: "Retail/Commerce",
        header: "Agentic Workflows in Retail: Hyper-Scaling Customer Delight",
        challenge: "Handling complex customer requests like refunds, inventory swaps, and loyalty reconciliations requires massive human teams.",
        cases: [
          { title: "Refund Orchestration Agent", desc: "Agents that verify return logs, check customer loyalty tiers, and initiate refunds within set policy limits.", badges: ["✓ Approval Gates", "✓ API Orchestrated"], outcome: "First-contact resolution in seconds · High NPS" },
          { title: "Inventory Prediction & Logistics", desc: "Agents that detect low stock, compare supplier lead times, and draft restock orders for PM approval.", badges: ["✓ Multi-Agent Interaction", "✓ Cost-Aware"], outcome: "15% lower logistics overhead" },
          { title: "Dynamic Merchandising Bot", desc: "Autonomous system that adjusts homepage items and pricing based on real-time traffic and inventory data.", badges: ["✓ Guardrail Protected", "✓ Margin Optimized"], outcome: "20% margin improvement" }
        ]
      }
    ]
  }
};

export default function UseCasesPage() {
  const [activeTab, setActiveTab] = useState("genai");
  const [activeInd, setActiveInd] = useState("hc");

  useEffect(() => {
    if (USE_CASE_DATA[activeTab].industries.length > 0) {
      setActiveInd(USE_CASE_DATA[activeTab].industries[0].id);
    }
  }, [activeTab]);

  return (
    <main className="bg-[#fcfdfe] text-navy overflow-hidden selection:bg-gold/20 selection:text-navy">
      {/* ──────────────────────────────────────────────────────────────────
          HERO SECTION (Updated to Light Theme / Project Style)
      ────────────────────────────────────────────────────────────────── */}
      <section className="relative min-h-screen flex flex-col items-center justify-center pt-32 pb-20 px-6 sm:px-16 lg:px-20 overflow-hidden">
        {/* Background Decorative Gradients (Matching Services component) */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-[800px] bg-gradient-to-b from-sky-50/50 to-transparent -z-0" />
        <div className="absolute -top-[20%] -right-[10%] w-[1000px] h-[1000px] bg-sky-50/30 rounded-full blur-[200px] pointer-events-none" />

        <div className="max-w-[1400px] w-full mx-auto grid grid-cols-1 lg:grid-cols-2 gap-20 items-center relative z-10">
           {/* Hero Content */}
           <div className="order-2 lg:order-1">

              
              <motion.h1 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.15 }}
                className="text-5xl md:text-7xl lg:text-[5.4rem] font-black text-navy tracking-tight leading-[1.05] mb-10"
              >
                 Building AI <br /> 
                 Solutions You <br />
                 <span className="text-gold italic font-black">Can Trust</span>
              </motion.h1>
              
              <motion.p 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.3 }}
                className="text-lg md:text-2xl text-navy/60 max-w-xl mb-12 leading-relaxed font-medium"
              >
                 Secure, compliant, enterprise-grade AI engineered for high-stakes environments.
              </motion.p>
              
              <motion.div 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.45 }}
                className="flex flex-wrap gap-5"
              >
                 <MagneticButton 
                   href="#usecases" 
                   variant="navy" 
                   showIcon={true}
                   className="!px-12 !py-6"
                 >
                    Explore Industry Solutions
                 </MagneticButton>
                 
                 <MagneticButton 
                   href="/how-we-work" 
                   variant="gold-outline" 
                   showIcon={true}
                   className="!px-12 !py-6"
                 >
                    Our Trusted Framework
                 </MagneticButton>
              </motion.div>
           </div>

           {/* Hero Visual (Enhanced Brain with Glow & Parallax) */}
           <div className="order-1 lg:order-2 relative group">
              {/* Subtle Pulsing Glow behind the image */}
              <motion.div 
                animate={{ 
                  scale: [1, 1.15, 1],
                  opacity: [0.3, 0.5, 0.3]
                }}
                transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
                className="absolute inset-0 bg-gradient-to-tr from-gold/20 via-sky-100/40 to-navy/10 rounded-full blur-[100px] -z-10 group-hover:scale-125 transition-transform duration-1000"
              />

              <motion.div
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1.15, rotate: 0 }}
                whileHover={{ scale: 1.25, rotate: 2 }}
                transition={{ duration: 1.2, ease: "easeOut" }}
                className="relative z-10 w-full aspect-square max-w-[900px] mx-auto cursor-pointer -translate-x-5"
              >
                <motion.div 
                  className="relative w-full h-full drop-shadow-[0_40px_100px_rgba(4,44,83,0.2)]"
                  animate={{ 
                    y: [0, -20, 0],
                    rotateY: [0, 10, 0]
                  }}
                  transition={{ 
                    duration: 6, 
                    repeat: Infinity, 
                    ease: "easeInOut" 
                  }}
                >
                  <Image 
                    src="/download.png" 
                    alt="Averit AI Intelligence" 
                    layout="fill" 
                    objectFit="contain" 
                    priority 
                    className="brightness-110 contrast-110"
                  />
                </motion.div>
                
                {/* Floating Particles/Points for extra attraction */}
                <div className="absolute inset-0 pointer-events-none">
                   {[...Array(6)].map((_, i) => (
                     <motion.div
                       key={i}
                       animate={{ 
                         y: [0, -30, 0],
                         opacity: [0, 0.8, 0],
                         scale: [0.5, 1, 0.5]
                       }}
                       transition={{ 
                         duration: 3 + i, 
                         repeat: Infinity, 
                         delay: i * 0.5 
                       }}
                       className={`absolute w-1.5 h-1.5 rounded-full bg-gold/40 shadow-[0_0_10px_rgba(239,159,39,1)]`}
                       style={{ 
                         left: `${20 + (i * 15)}%`, 
                         top: `${30 + (i * 10)}%` 
                       }}
                     />
                   ))}
                </div>
              </motion.div>
           </div>   

        </div>
      </section>



      

      {/* ──────────────────────────────────────────────────────────────────
          THREE-PILLAR SOLUTIONS (Light Theme Grid)
      ────────────────────────────────────────────────────────────────── */}
      <section id="solutions" className="px-6 sm:px-16 lg:px-20 pt-20 pb-16 bg-[#fcfdfe]">
        <div className="max-w-[1400px] mx-auto">
          <motion.div 
            initial={{ opacity: 0, y: 100 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 1.2, ease: [0.19, 1, 0.22, 1] }}
            className="text-center mb-24"
          >
             <h2 className="text-4xl md:text-6xl font-black text-navy mb-10 leading-tight">Three AI Foundations <br /> <span className="text-gold italic font-black">Unlimited Scaling</span></h2>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            {[
              { 
                label: 'GENERATIVE AI', 
                sub: 'LLM Orchestration', 
                desc: 'Custom Large Language Model workflows designed to automate content, code, and communication logic.', 
                icon: (
                  <svg className="w-8 h-8 text-navy group-hover:text-gold transition-colors" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M13 10V3L4 14h7v7l9-11h-7z" />
                  </svg>
                )
              },
              { 
                label: 'ENTERPRISE RAG', 
                sub: 'Vector Search', 
                desc: 'Retrieval Augmented Generation that connects your private data to AI safely and reliably.', 
                icon: (
                  <svg className="w-8 h-8 text-navy group-hover:text-gold transition-colors" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M4 7v10c0 2.21 3.582 4 8 4s8-1.79 8-4V7M4 7c0 2.21 3.582 4 8 4s8-1.79 8-4M4 7c0-2.21 3.582-4 8-4s8 1.79 8 4m0 5c0 2.21-3.582 4-8 4s-8-1.79-8-4" />
                  </svg>
                )
              },
              { 
                label: 'AGENTIC AI', 
                sub: 'Decision Engines', 
                desc: 'Auto-executing agents that can perform multi-step tasks across your entire software stack.', 
                icon: (
                  <svg className="w-8 h-8 text-navy group-hover:text-gold transition-colors" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M9 3v2m6-2v2M9 19v2m6-2v2M5 9H3m2 6H3m18-6h-2m2 6h-2M7 19h10a2 2 0 002-2V7a2 2 0 00-2-2H7a2 2 0 00-2 2v10a2 2 0 002 2zM9 9h6v6H9V9z" />
                  </svg>
                )
              }
            ].map((data, i) => (
              <motion.div 
                 key={i}
                 initial={{ opacity: 0, y: 120 }}
                 whileInView={{ opacity: 1, y: 0 }}
                 viewport={{ once: true, amount: 0.2 }}
                 transition={{ duration: 1, delay: i * 0.15, ease: [0.19, 1, 0.22, 1] }}
                 className="group relative bg-white border border-navy/5 p-12 rounded-[3.5rem] shadow-[20px_20px_60px_rgba(4,44,83,0.02)] hover:shadow-[30px_30px_80px_rgba(4,44,83,0.06)] transition-all duration-700 hover:-translate-y-2 cursor-pointer overflow-hidden"
              >
                 <div className="absolute inset-0 bg-navy opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none" />
                 <div className="absolute left-0 top-0 bottom-0 w-[1px] bg-gold scale-y-0 group-hover:scale-y-100 transition-transform duration-700 origin-top" />
                 
                 <div className="mb-10 text-4xl relative z-10">
                    <div className="w-20 h-20 bg-sky-50 rounded-2xl flex items-center justify-center group-hover:bg-navy-mid transition-all duration-500 shadow-inner">
                       {data.icon}
                    </div>
                 </div>

                 <div className="mb-10 relative z-10">
                    <h3 className="text-2xl font-black text-navy mb-2 group-hover:text-white transition-colors duration-500">{data.label}</h3>
                    <div className="text-gold text-[10px] font-bold uppercase tracking-widest opacity-0 group-hover:opacity-100 transition-all duration-700 transform -translate-x-2 group-hover:translate-x-0">
                       {data.sub}
                    </div>
                 </div>
                 
                 <p className="text-navy/60 text-base leading-relaxed mb-6 font-medium group-hover:text-white/70 transition-colors duration-500 relative z-10">{data.desc}</p>
              </motion.div>
            ))}
          </div>

          {/* Standardized Bottom Tagline */}
          <div className="mt-16 flex flex-col items-center overflow-hidden">
            <motion.div 
              initial={{ y: 50, opacity: 0 }}
              whileInView={{ y: 0, opacity: 1 }}
              transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
              className="flex flex-col items-center gap-2 w-full"
            >
              <span className="text-navy/40 text-[11px] sm:text-[13px] font-bold tracking-[0.15em] uppercase text-center max-w-none px-6">
                We don't build generic chatbots.
              </span>
              <span className="text-navy/40 text-[11px] sm:text-[13px] font-bold tracking-[0.15em] uppercase text-center max-w-none px-6">
                We architect high-fidelity intelligence layers that integrate directly into your database, browser, and operational logic.
              </span>
              <div className="w-1 h-12 bg-gradient-to-b from-gold to-transparent opacity-50 mt-4" />
            </motion.div>
          </div>
        </div>
      </section>

      {/* ──────────────────────────────────────────────────────────────────
          INDUSTRY USE CASES (TABBED LIGHT THEME)
      ────────────────────────────────────────────────────────────────── */}
      <section id="usecases" className="px-6 sm:px-16 lg:px-20 pt-10 pb-32 bg-white relative">
        <div className="max-w-[1400px] mx-auto relative z-10">
          <motion.div 
            initial={{ opacity: 0, y: 80 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 1, ease: [0.19, 1, 0.22, 1] }}
            className="mb-20 text-center md:text-left"
          >
             <h2 className="text-4xl md:text-6xl font-black text-navy mb-4 leading-tight">
                Industry-Specific <span className="text-gold italic font-black">AI Architectures</span>
             </h2>
             <p className="text-navy/60 text-xl max-w-2xl leading-relaxed font-medium">Explore the exact workflows we deploy for regulated sectors.</p>
          </motion.div>

          {/* Solution Tabs */}
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 1 }}
            transition={{ duration: 1, delay: 0.2, ease: [0.19, 1, 0.22, 1] }}
            className="flex border-b border-navy/5 mb-12 overflow-x-auto scrollbar-hide"
          >
            {Object.entries(USE_CASE_DATA).map(([key, data]) => (
              <button 
                key={key} 
                onClick={() => setActiveTab(key)}
                className={`px-10 py-6 text-[13px] font-black tracking-widest uppercase transition-all relative flex items-center gap-3 ${activeTab === key ? 'text-navy' : 'text-navy/40 hover:text-navy/70'}`}
              >
                <div className={`transition-transform duration-500 ${activeTab === key ? 'scale-110' : 'scale-75 opacity-40'}`}>
                  {data.icon}
                </div>
                <span>{data.label}</span>
                {activeTab === key && <motion.div layoutId="tab-underline" className="absolute bottom-0 left-0 right-0 h-1 bg-gold" />}
              </button>
            ))}
          </motion.div>

          <AnimatePresence mode="wait">
            <motion.div
              key={activeTab}
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -50 }}
              transition={{ duration: 0.8, ease: [0.19, 1, 0.22, 1] }}
            >
              {USE_CASE_DATA[activeTab].industries.map(ind => ind.id === activeInd && (
                <div key={ind.id}>
                   <motion.div 
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.2 }}
                    className="mb-10 flex items-center gap-6"
                   >
                      <div className="w-12 h-[2px] bg-gold rounded-full" />
                      <h3 className="text-3xl font-black text-navy">{ind.header}</h3>
                   </motion.div>
                   
                   <motion.div 
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: 0.3 }}
                    className="bg-navy/5 border-l-4 border-gold p-10 rounded-r-3xl mb-12"
                   >
                      <p className="text-lg text-navy/80 italic leading-relaxed"><strong className="text-gold not-italic font-black uppercase tracking-widest text-[11px] mr-3">The Challenge:</strong> {ind.challenge}</p>
                   </motion.div>
                   
                   <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                     {ind.cases.map((c, ci) => (
                       <motion.div 
                         key={ci}
                         initial={{ opacity: 0, y: 50 }}
                         animate={{ opacity: 1, y: 0 }}
                         transition={{ delay: 0.4 + ci * 0.1, duration: 1, ease: [0.19, 1, 0.22, 1] }}
                         className="bg-white shadow-[10px_10px_40px_rgba(0,0,0,0.02)] border border-navy/5 p-10 rounded-[2.5rem] flex flex-col h-full hover:shadow-[30px_30px_70px_rgba(4,44,83,0.08)] transition-all duration-500"
                       >
                          <h4 className="text-2xl font-black text-navy mb-6 leading-tight min-h-[3.5rem]">{c.title}</h4>
                          <p className="text-navy/60 text-base leading-relaxed mb-10 font-medium flex-grow">{c.desc}</p>
                          <div className="flex flex-wrap gap-2 mb-10">
                             {c.badges.map((b, bi) => (
                               <span key={bi} className="text-[10px] font-bold tracking-wider text-gold bg-gold/5 border border-gold/10 px-3 py-1 rounded-full uppercase">{b}</span>
                             ))}
                          </div>
                          <div className="bg-green-500/5 border border-green-500/10 p-5 rounded-2xl text-[13px] font-bold text-green-600 flex items-center gap-3 mt-auto">
                             <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse" /> {c.outcome}
                          </div>
                       </motion.div>
                     ))}
                   </div>
                </div>
              ))}
            </motion.div>
          </AnimatePresence>
        </div>
      </section>

      {/* ──────────────────────────────────────────────────────────────────
          CTA SECTION (Light Theme Luxury)
      ────────────────────────────────────────────────────────────────── */}
      <section id="contact" className="pt-4 pb-60 relative overflow-hidden bg-white text-center">
        <div className="max-w-[1400px] mx-auto px-6 relative z-10">
           <motion.div
             initial={{ opacity: 0, y: 100 }}
             whileInView={{ opacity: 1, y: 0 }}
             viewport={{ once: true, amount: 0.5 }}
             transition={{ duration: 1.2, ease: [0.19, 1, 0.22, 1] }}
           >
              <h2 className="text-6xl md:text-[9rem] font-black text-navy mb-16 leading-[0.9] tracking-tighter">
                 SCALE YOUR <br />
                 <span className="text-gold italic">INTELLIGENCE</span>
              </h2>
              
              <p className="text-navy/50 text-xl md:text-2xl font-medium mb-24 max-w-2xl mx-auto leading-relaxed">
                 Architecting the next generation of enterprise agentic workflows and reliable RAG ecosystems.
              </p>
              
              <div className="flex flex-col items-center justify-center">
                 <div className="w-full max-w-sm h-[70px]">
                    <MagneticButton variant="primary" className="w-full shadow-[0_20px_50px_rgba(4,44,83,0.2)]">
                       Initiate Collaboration —
                    </MagneticButton>
                 </div>
              </div>
           </motion.div>
        </div>
      </section>

      <style jsx global>{`
        @keyframes float-brain {
          0%, 100% { transform: translateY(0) rotate(0deg); }
          50% { transform: translateY(-15px) rotate(1.5deg); }
        }
        .animate-float-brain { animation: float-brain 6s ease-in-out infinite; }
        .scrollbar-hide::-webkit-scrollbar { display: none; }
        .scrollbar-hide { -ms-overflow-style: none; scrollbar-width: none; }
      `}</style>
    </main>
  );
}








