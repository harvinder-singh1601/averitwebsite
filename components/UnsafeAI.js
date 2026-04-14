"use client";

import { motion } from "framer-motion";
import Reveal from "./Reveal";
import PremiumHeading from "./PremiumHeading";

export default function UnsafeAI() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.25,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 1.2, ease: [0.16, 1, 0.3, 1] },
    },
  };

  const lineVariants = {
    hidden: { height: 0, opacity: 0 },
    visible: {
      height: "100%",
      opacity: 1,
      transition: { duration: 1.5, ease: "easeInOut", delay: 0.5 },
    },
  };

  const risks = [
    {
      label: "FINES",
      detail: "Legal and regulatory fines for non-compliant AI systems",
    },
    {
      label: <>FAILED<br/>POC{"'"}S</>,
      detail: "Many AI projects fail to scale beyond pilot stage",
    },
    {
      label: <>HIGH<br/>RISK</>,
      detail: "AI hallucinations, biased outputs, and PII exposure",
    },
  ];

  return (
    <section className="relative w-full pt-20 pb-16 px-6 bg-white overflow-hidden border-t border-navy/5 font-sans">
      <motion.div 
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-100px" }}
        variants={containerVariants}
        className="max-w-[1250px] mx-auto"
      >
        {/* Header Area Area Area Area */}
        <PremiumHeading 
          navyBefore="The Real Cost of" 
          goldText="Unsafe AI"
          goldClassName="italic pr-2 lg:pr-4"
          className="mb-24"
        />

        {/* Layout Layout Layout */}
        <div className="relative flex flex-col md:flex-row items-stretch justify-between gap-12 md:gap-0">
          {risks.map((risk, idx) => (
            <div key={idx} className="flex-1 flex flex-col items-center text-center px-4 relative group">
              {/* Vertical Divider Line Divider Line Divider Line */}
              {idx !== 0 && (
                <motion.div 
                  variants={lineVariants}
                  className="hidden md:block absolute left-0 top-0 bottom-0 w-[1px] bg-navy/10"
                />
              )}

              <motion.div variants={itemVariants} className="space-y-6 flex flex-col items-center">
                <div className="flex items-center justify-center lg:h-[12rem]">
                  <h3 className="text-5xl sm:text-6xl lg:text-[5.5rem] font-extralight text-navy tracking-tighter leading-[0.8] uppercase max-w-[340px] transition-transform duration-700 group-hover:scale-105">
                    {risk.label}
                  </h3>
                </div>
                <div className="max-w-[280px] mx-auto">
                  <p className="text-navy/50 text-base sm:text-lg leading-relaxed font-semibold">
                    {risk.detail}
                  </p>
                </div>
              </motion.div>
            </div>
          ))}
        </div>

        {/* Bottom Tagline Bottom Tagline */}
        <div className="mt-25 pt-8 border-t border-navy/5 overflow-hidden">
          <motion.div 
            initial={{ y: 50, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.8, duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-col items-center gap-4"
          >
            <span className="text-navy/40 text-[10px] sm:text-xs font-bold tracking-[0.4em] uppercase text-center max-w-2xl bg-white px-8">
              Your Competitors Are Deploying AI. But Are They Doing it Safely?
            </span>
            <div className="w-1 h-12 bg-gradient-to-b from-gold to-transparent opacity-50" />
          </motion.div>
        </div>
      </motion.div>
    </section>
  );
}
