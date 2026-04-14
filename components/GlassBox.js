"use client";

import { motion } from "framer-motion";
import Image from "next/image";

const features = [
  {
    id: "transparency",
    title: "Transparency & Explainability",
    description: "We show exactly why and how the AI arrived at its decision, ensuring full auditability.",
    icon: (
      <svg fill="none" viewBox="0 0 24 24" stroke="currentColor" className="w-5 h-5">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
      </svg>
    ),
    color: "#EF9F27",
    position: "left",
  },
  {
    id: "safety",
    title: "Safety & Reliability",
    description: "Built-in guardrails to eliminate hallucinations in high-stakes environments.",
    icon: (
      <svg fill="none" viewBox="0 0 24 24" stroke="currentColor" className="w-5 h-5">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
      </svg>
    ),
    color: "#042C53",
    position: "right",
  },
  {
    id: "security",
    title: "Security & Privacy",
    description: "Enterprise-grade encryption ensures your data never leaves your controlled environment.",
    icon: (
      <svg fill="none" viewBox="0 0 24 24" stroke="currentColor" className="w-5 h-5">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
      </svg>
    ),
    color: "#6366f1",
    position: "left",
  },
  {
    id: "fairness",
    title: "Fairness & Inclusiveness",
    description: "Mathematically audited models to detect and mitigate bias before deployment.",
    icon: (
      <svg fill="none" viewBox="0 0 24 24" stroke="currentColor" className="w-5 h-5">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 6l3 1m0 0l-3 9a5.002 5.002 0 006.001 0M6 7l3 9M6 7l6-2m6 2l3-1m-3 1l-3 9a5.002 5.002 0 006.001 0M18 7l3 9m-3-9l-6-2m0-2v2m0 16V5m0 16H9m3 0h3" />
      </svg>
    ),
    color: "#10b981",
    position: "right",
  },
];

const FeatureItem = ({ feature, index }) => {
  const isLeft = feature.position === "left";
  
  return (
    <motion.div
      initial={{ opacity: 0, x: isLeft ? -50 : 50 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true }}
      transition={{ 
        duration: 1, 
        delay: index * 0.1, 
        ease: [0.16, 1, 0.3, 1] 
      }}
      className={`flex items-center gap-6 ${isLeft ? "flex-row-reverse text-right" : "flex-row text-left"}`}
    >
      {/* Icon with Circle & Glow */}
      <div className="relative group shrink-0">
        <motion.div
          animate={{
            y: [0, -6, 0],
          }}
          transition={{
            duration: 4 + index,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="w-14 h-14 rounded-full bg-white shadow-[0_8px_30px_rgba(0,0,0,0.06),0_2px_8px_rgba(0,0,0,0.04)] border border-gray-50 flex items-center justify-center p-3 relative z-10 overflow-hidden"
        >
          <div className="absolute inset-0 bg-gradient-to-br from-transparent to-black/[0.02]" />
          <div 
            className="relative z-10" 
            style={{ color: feature.color }}
          >
            {feature.icon}
          </div>
        </motion.div>
        
        {/* Soft Glow Effect behind icon */}
        <div 
          className="absolute -inset-2 blur-[15px] opacity-20 pointer-events-none rounded-full"
          style={{ backgroundColor: feature.color }}
        />
      </div>

      {/* Text Content */}
      <div className="max-w-[220px]">
        <h3 
          className="text-lg font-bold mb-2 tracking-tight transition-colors duration-500"
          style={{ color: feature.color }}
        >
          {feature.title}
        </h3>
        <p className="text-navy/55 text-sm leading-relaxed font-medium">
          {feature.description}
        </p>
      </div>
    </motion.div>
  );
};

export default function GlassBox() {
  return (
    <section className="relative w-full pt-12 pb-12 bg-white overflow-hidden font-sans">
      {/* Subtle Background Elements */}
      <div className="absolute top-[20%] left-[-10%] w-[600px] h-[600px] bg-gold/5 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-[20%] right-[-5%] w-[500px] h-[500px] bg-navy/5 rounded-full blur-[100px] pointer-events-none" />

      <div className="max-w-[1400px] mx-auto px-6 relative z-10 text-center">
        {/* Section Header */}
        <div className="mb-8 flex flex-col items-center">
          <h2 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-black text-navy leading-[1.1] tracking-tighter">
            The <span className="italic pr-2 text-transparent bg-clip-text bg-gradient-to-b from-[#EF9F27] via-[#C89B53] to-[#8f6828] drop-shadow-sm">Glass Box</span> Approach
          </h2>
        </div>

        <div className="flex flex-col lg:flex-row items-center justify-between gap-12 lg:gap-0 min-h-[600px] mb-24">
          
          {/* Left Side Pillars */}
          <div className="flex flex-col gap-32 lg:w-1/4">
            <FeatureItem feature={features[0]} index={0} />
            <FeatureItem feature={features[2]} index={2} />
          </div>

          {/* Center Visual (The Brain in Glass Box) */}
          <div className="relative lg:w-1/2 flex items-center justify-center py-10 lg:py-0">
            {/* Background Glow Ring */}
            <motion.div
              animate={{
                scale: [1, 1.05, 1],
                opacity: [0.2, 0.4, 0.2]
              }}
              transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
              className="absolute w-[120%] h-[120%] bg-gold/10 rounded-full blur-[80px]"
            />
            
            <motion.div
              animate={{
                y: [0, -20, 0],
              }}
              transition={{
                duration: 6,
                repeat: Infinity,
                ease: "easeInOut",
              }}
              className="relative w-full aspect-square max-w-[550px] drop-shadow-[0_40px_100px_rgba(0,0,0,0.1)]"
            >
              <Image
                src="/glassbox.png"
                alt="Glass Box AI Framework"
                fill
                className="object-contain"
                priority
              />
            </motion.div>
          </div>

          {/* Right Side Pillars */}
          <div className="flex flex-col gap-32 lg:w-1/4">
            <FeatureItem feature={features[1]} index={1} />
            <FeatureItem feature={features[3]} index={3} />
          </div>

        </div>

        {/* Section Bottom Subheading */}
        <div className="mt-[-50px] flex flex-col items-center overflow-hidden relative z-20">
          <motion.div 
            initial={{ y: 50, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.8, duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-col items-center gap-4"
          >
            <span className="text-navy/40 text-[11px] sm:text-[13px] font-bold tracking-[0.5em] uppercase text-center max-w-4xl leading-loose pb-2">
              Engineering trust, safety, and accountability into <br className="hidden sm:block" /> every AI system we build.
            </span>
            <div className="w-1 h-12 bg-gradient-to-b from-gold to-transparent opacity-50" />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
