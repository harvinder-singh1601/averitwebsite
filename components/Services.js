"use client";

import { motion } from "framer-motion";
import Reveal from "./Reveal";
import PremiumHeading from "./PremiumHeading";

export default function Services() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 50, scale: 0.98 },
    visible: {
      opacity: 1,
      y: 0,
      scale: 1,
      transition: { duration: 1.2, ease: [0.16, 1, 0.3, 1] },
    },
  };

  const softShadow = "shadow-[10px_10px_40px_rgba(0,0,0,0.03),-10px_-10px_40px_rgba(255,255,255,0.7)]";

  return (
    <section className="relative w-full pt-12 pb-12 px-6 bg-[#fcfdfe] overflow-hidden">
      {/* Decorative background gradient */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-[800px] bg-gradient-to-b from-sky-50/50 to-transparent -z-0" />
      
      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-100px" }}
        variants={containerVariants}
        className="max-w-7xl mx-auto relative z-10"
      >
        {/* Header Header Header Header */}
        <div className="text-center mb-24 space-y-6 flex flex-col items-center">
          <PremiumHeading 
            navyBefore="AI Solutions Engineered for" 
            size="text-5xl md:text-6xl lg:text-[80px]"
          />
          <PremiumHeading 
            goldText="Enterprise Scale" 
            size="text-5xl md:text-6xl lg:text-[80px]"
            delay={0.1}
            goldClassName="italic pr-4"
          />

        </div>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-8">
          
          {/* Card 1: Generative AI (Multimodal) */}
          <motion.div 
            variants={itemVariants}
            className={`md:col-span-7 bg-white rounded-[3rem] overflow-hidden flex flex-col min-h-[450px] ${softShadow} border border-white/80 group relative svc-card-line`}
          >
            <div className="absolute inset-0 z-0 overflow-hidden">
              <motion.img 
                whileHover={{ scale: 1.05 }}
                transition={{ duration: 0.8 }}
                src="/navy_gold_ai_cube.png" 
                alt="Generative AI Visualization" 
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-navy/95 via-navy/60 to-transparent group-hover:via-navy/70 transition-all duration-700" />
            </div>

            <div className="relative z-10 p-12 h-full flex flex-col justify-end">
              <div className="space-y-8">
                <div className="space-y-3">
                  <h3 className="text-4xl font-[900] text-white tracking-tight">Generative AI (Multimodal)</h3>
                  <p className="text-white/80 text-lg leading-relaxed max-w-xl font-medium">
                    Build agents that understand and create text, voice, and video at scale.
                  </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {[
                    "Automated research & content",
                    "Real-time voice & video agents",
                    "Personalized marketing engine",
                    "AI-driven creative assets"
                  ].map((feature, idx) => (
                    <motion.div
                      key={idx}
                      whileHover={{ x: 5 }}
                      className="flex items-center gap-3 py-1 group/feat"
                    >
                      <div className="w-1.5 h-1.5 rounded-full bg-gold shadow-[0_0_12px_rgba(234,179,8,0.8)] group-hover/feat:scale-125 transition-transform" />
                      <span className="text-white/70 text-[15px] font-semibold tracking-wide group-hover/feat:text-white transition-colors">
                        {feature}
                      </span>
                    </motion.div>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>

          {/* Card 2: Enterprise RAG Systems */}
          <motion.div 
            variants={itemVariants}
            className={`md:col-span-5 bg-white rounded-[3rem] overflow-hidden flex flex-col min-h-[450px] ${softShadow} border border-white/80 group relative svc-card-line`}
          >
            <div className="absolute inset-0 z-0 overflow-hidden">
              <motion.img 
                whileHover={{ scale: 1.05 }}
                transition={{ duration: 0.8 }}
                src="/navy_gold_rag_system.png" 
                alt="RAG System Visualization" 
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-navy/95 via-navy/60 to-transparent group-hover:via-navy/70 transition-all duration-700" />
            </div>

            <div className="relative z-10 p-12 h-full flex flex-col justify-end">
              <div className="space-y-6">
                <div className="space-y-2">
                  <h3 className="text-4xl font-[900] text-white tracking-tight">Enterprise RAG</h3>
                  <p className="text-white/80 text-lg leading-relaxed font-medium">
                    Secure, citation-backed answers from your knowledge.
                  </p>
                </div>

                <div className="space-y-3">
                  {[
                    "Knowledge search & Q&A",
                    "Regulatory compliance bots",
                    "Custom vector DB integration"
                  ].map((feature, idx) => (
                    <motion.div
                      key={idx}
                      whileHover={{ x: 5 }}
                      className="flex items-center gap-3 pb-1 group/feat"
                    >
                      <div className="w-1.5 h-1.5 rounded-full bg-gold shadow-[0_0_12px_rgba(234,179,8,0.8)]" />
                      <span className="text-white/70 text-[15px] font-semibold group-hover/feat:text-white transition-colors">
                        {feature}
                      </span>
                    </motion.div>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>

          {/* Card 3: Agentic Workflows */}
          <motion.div 
            variants={itemVariants}
            className={`md:col-span-5 bg-white rounded-[3rem] overflow-hidden flex flex-col min-h-[450px] ${softShadow} border border-white/80 group relative svc-card-line`}
          >
            <div className="absolute inset-0 z-0 overflow-hidden">
              <motion.img 
                whileHover={{ scale: 1.05 }}
                transition={{ duration: 0.8 }}
                src="/navy_gold_agentic_ai.png" 
                alt="Agentic AI Visualization" 
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-navy/95 via-navy/60 to-transparent group-hover:via-navy/70 transition-all duration-700" />
            </div>

            <div className="relative z-10 p-12 h-full flex flex-col justify-end">
              <div className="space-y-6">
                <div className="space-y-2">
                  <h3 className="text-4xl font-[900] text-white tracking-tight">Agentic AI</h3>
                  <p className="text-white/80 text-lg leading-relaxed font-medium">
                    Autonomous multi-step task execution and workflows.
                  </p>
                </div>

                <div className="space-y-3">
                  {[
                    "Multi-agent orchestration",
                    "Self-healing processes",
                    "API-driven business tools"
                  ].map((feature, idx) => (
                    <motion.div
                      key={idx}
                      whileHover={{ x: 5 }}
                      className="flex items-center gap-3 pb-1 group/feat"
                    >
                      <div className="w-1.5 h-1.5 rounded-full bg-gold shadow-[0_0_12px_rgba(234,179,8,0.8)]" />
                      <span className="text-white/70 text-[15px] font-semibold group-hover/feat:text-white transition-colors">
                        {feature}
                      </span>
                    </motion.div>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>

          {/* Card 4: AI Strategy */}
          <motion.div 
            variants={itemVariants}
            className={`md:col-span-7 bg-white rounded-[3rem] overflow-hidden flex flex-col min-h-[450px] ${softShadow} border border-white/80 group relative svc-card-line`}
          >
            <div className="absolute inset-0 z-0 overflow-hidden">
              <motion.img 
                whileHover={{ scale: 1.05 }}
                transition={{ duration: 0.8 }}
                src="/navy_gold_ai_strategy.png" 
                alt="AI Strategy Visualization" 
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-navy/95 via-navy/60 to-transparent group-hover:via-navy/70 transition-all duration-700" />
            </div>

            <div className="relative z-10 p-12 h-full flex flex-col justify-end">
              <div className="space-y-8">
                <div className="space-y-3">
                  <h3 className="text-4xl font-[900] text-white tracking-tight">Strategy & Governance</h3>
                  <p className="text-white/80 text-lg leading-relaxed max-w-xl font-medium">
                    Transformation roadmaps and enterprise readiness audits.
                  </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {[
                    "Maturity assessments",
                    "Compliance & AI policies",
                    "ROI tracking systems",
                    "Team training & adoption"
                  ].map((feature, idx) => (
                    <motion.div
                      key={idx}
                      whileHover={{ x: 5 }}
                      className="flex items-center gap-3 py-1 group/feat"
                    >
                      <div className="w-1.5 h-1.5 rounded-full bg-gold shadow-[0_0_12px_rgba(234,179,8,0.8)]" />
                      <span className="text-white/70 text-[15px] font-semibold tracking-wide group-hover/feat:text-white transition-colors">
                        {feature}
                      </span>
                    </motion.div>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Bottom Tagline (Aligned with Glass Box Style) */}
        <div className="mt-20 pt-8 border-t border-navy/5 overflow-hidden">
          <motion.div 
            initial={{ y: 30, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.4, duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-col items-center gap-6"
          >
            <span className="text-navy/40 text-[11px] sm:text-[13px] font-bold tracking-[0.5em] uppercase text-center max-w-4xl leading-loose px-8 pb-2">
              We build production-ready AI systems that move the needle. From multimodal agents to secure knowledge hubs.
            </span>
            <div className="w-1 h-12 bg-gradient-to-b from-gold to-transparent opacity-50" />
          </motion.div>
        </div>
      </motion.div>
    </section>
  );
}
