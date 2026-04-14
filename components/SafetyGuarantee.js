"use client";

import React from "react";
import { motion, useMotionValue, useMotionTemplate } from "framer-motion";
import Link from "next/link";
import MagneticButton from "./MagneticButton";

import PremiumHeading from "./PremiumHeading";

const guarantees = [
  {
    title: '"Kill Switch"\nProtocol',
    description: "Every agent or system includes emergency shutoff controls to ensure human-in-the-loop oversight at all times.",
    icon: (
      <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 4v16m8-8H4m15 0a9 9 0 11-18 0 9 9 0 0118 0z" />
      </svg>
    ),
  },
  {
    title: "IP Ownership\nGuarantee",
    description: "You own your model weights and fine-tuned parameters. We provide the infrastructure; you keep the intellectual property.",
    icon: (
      <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
        <path strokeLinecap="round" strokeLinejoin="round" d="M9 16l2 2 4-4" />
      </svg>
    ),
  },
  {
    title: "Enterprise\nCompliance",
    description: "Built to DPDP Act, EU AI Act, GDPR, HIPAA and other region specific regulatory standards from day one.",
    icon: (
      <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
      </svg>
    ),
  },
];

function GuaranteeItem({ item, idx }) {
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  function handleMouseMove({ currentTarget, clientX, clientY }) {
    const { left, top } = currentTarget.getBoundingClientRect();
    mouseX.set(clientX - left);
    mouseY.set(clientY - top);
  }

  return (
    <motion.div
      onMouseMove={handleMouseMove}
      className="group relative flex flex-col items-start px-8 pt-8 pb-6 lg:px-12 lg:pt-12 lg:pb-10 border-white/5 md:border-r last:border-r-0 transition-all duration-700 hover:bg-white/[0.01]"
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: idx * 0.15, duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
    >
      {/* Dynamic Cursor Spotlight Cursor Spotlight Cursor Spotlight */}
      <motion.div
        className="pointer-events-none absolute -inset-px opacity-0 transition duration-1000 group-hover:opacity-100 z-0"
        style={{
          background: useMotionTemplate`
            radial-gradient(
              600px circle at ${mouseX}px ${mouseY}px,
              rgba(200, 155, 83, 0.05),
              transparent 70%
            )
          `,
        }}
      />

      {/* Structured Floating Component System Floating Component System */}
      <div className="relative z-10 w-full">
        {/* Top Indicators Top Indicators */}
        <div className="flex items-center justify-between w-full mb-12">
          
          <div className="w-14 h-14 rounded-full border border-white/10 flex items-center justify-center bg-white/5 shadow-inner transition-all duration-1000 group-hover:border-[#C89B53]/50 group-hover:bg-[#C89B53]/10 group-hover:rotate-[360deg]">
            <div className="text-[#C89B53] transform group-hover:scale-110 transition-all duration-1000">
              {item.icon}
            </div>
          </div>
          
          {/* Animated Line Indicator Animated Line Indicator */}
          <div className="flex-1 ml-6 h-[1px] bg-white/10 relative overflow-hidden">
             <motion.div 
               className="absolute top-0 bottom-0 w-full bg-gold shadow-[0_0_20px_rgba(200,155,83,0.7)]"
               initial={{ left: "-100%" }}
               animate={{ left: "100%" }}
               transition={{ duration: 4.5, repeat: Infinity, ease: "linear", delay: idx * 0.8 }}
             />
          </div>
        </div>

        {/* Textual Identity Textual Identity */}
        <div className="space-y-6 mt-8">
          <div className="space-y-2">
            <h3 className="text-3xl lg:text-[2.8rem] font-bold text-white tracking-tighter leading-[0.9] font-[family-name:var(--font-display)] whitespace-pre-line group-hover:text-gold transition-colors duration-500">
              {item.title}
            </h3>
          </div>
          <p className="text-[#8492a6] text-[15px] lg:text-[17px] leading-relaxed max-w-[300px] font-light group-hover:text-white/80 transition-all duration-700">
            {item.description}
          </p>
        </div>


      </div>
    </motion.div>
  );
}

export default function SafetyGuarantee() {
  return (
    <section className="relative w-full pt-20 pb-24 bg-navy-dark overflow-hidden font-sans border-t border-white/5">
      {/* Background Architectural Grid Background Architectural Grid Grid */}
      <div className="absolute inset-0 z-0">
        <div className="absolute top-0 left-0 w-full h-full opacity-20 pointer-events-none" 
             style={{ backgroundImage: `radial-gradient(circle at 2px 2px, rgba(200, 155, 83, 0.15) 1px, transparent 0)`, backgroundSize: '40px 40px' }} />
        <div className="absolute top-[-20%] left-[-10%] w-[1000px] h-[1000px] bg-[radial-gradient(circle_at_center,rgba(4,44,83,0.1),transparent_70%)] blur-[120px]" />
        <div className="absolute bottom-[-20%] right-[-10%] w-[1000px] h-[1000px] bg-[radial-gradient(circle_at_center,rgba(200,155,83,0.05),transparent_70%)] blur-[120px]" />
      </div>

      <div className="max-w-[1400px] mx-auto px-6 relative z-10">
        {/* Corporate Header Section Header Section */}
        <div className="flex flex-col items-center text-center justify-center mb-16 gap-4 max-w-4xl mx-auto">
          <PremiumHeading 
            navyBefore="The Safety" 
            goldText="Guarantee" 
            color="text-white"
            align="center"
            goldClassName="italic pr-4"
          />
        </div>

        {/* The Three Pillars Pillar Display Display Display Pillar Display Display */}
        <div className="grid grid-cols-1 md:grid-cols-3 relative border-b border-white/5">
           {/* Top Grid Border Highlight Grid Border Highlight */}
          {guarantees.map((item, idx) => (
            <GuaranteeItem key={idx} item={item} idx={idx} />
          ))}
        </div>

        {/* CTA Bottom Section */}
        <div className="mt-24 flex flex-col items-center justify-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3 }}
          >
            <MagneticButton href="/ai-ethics-commitment">
              Read Our Safety Commitments
            </MagneticButton>
          </motion.div>
        </div>

        <div className="mt-24 flex flex-col items-center overflow-hidden">
          <motion.div 
            initial={{ y: 50, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.4, duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-col items-center gap-4"
          >
            <span className="text-white/30 text-[10px] sm:text-xs font-bold tracking-[0.42em] uppercase text-center max-w-3xl pb-2 px-8">
              Your IP, your security, our priority. Every system is built to fail-safe by design, not by chance.
            </span>
            <div className="w-1 h-12 bg-gradient-to-b from-gold to-transparent opacity-50" />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
