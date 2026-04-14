"use client";

import React from "react";
import { motion, useScroll, useTransform } from "framer-motion";

const pillars = [
  {
    id: "01",
    title: "Strategic Blueprint",
    desc: "Mapping AI use cases to business ROI and regulatory compliance frameworks.",
    color: "#EF9F27", // Gold
    bgLight: "#FFF9F0"
  },
  {
    id: "02",
    title: "Safety Architecture",
    desc: "Implementing multi-layer guardrails and adversarial testing protocols.",
    color: "#378ADD", // Sky
    bgLight: "#F0F7FF"
  },
  {
    id: "03",
    title: "Data Integrity",
    desc: "PII masking, differential privacy, and secure RAG infrastructure.",
    color: "#85B7EB", // Muted Blue
    bgLight: "#F4F9FF"
  },
  {
    id: "04",
    title: "Lifecycle Ops",
    desc: "Human-in-the-loop oversight and continuous model drift monitoring.",
    color: "#042C53", // Navy
    bgLight: "#F5F7F9"
  }
];

export default function PeeledPillars() {
  return (
    <section className="relative w-full py-32 bg-white overflow-hidden font-sans">
      <div className="max-w-[1400px] mx-auto px-6">
        
        {/* Header matching the image "the art of display data" vibe */}
        <div className="text-center mb-32">
          <motion.span 
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-[12px] font-black uppercase tracking-[0.6em] text-navy/20 block mb-6 px-4"
          >
            Averit Execution
          </motion.span>
          <motion.h2 
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="text-4xl md:text-6xl font-black text-navy tracking-tighter"
          >
            Project <span className="text-gold italic">Implementation</span> Pillars
          </motion.h2>
        </div>

        {/* Pillars Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-2 items-start justify-center min-h-[500px]">
          {pillars.map((pillar, idx) => (
            <motion.div
              key={pillar.id}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.15, duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
              className="relative flex flex-col items-center group cursor-default"
            >
              {/* The "Peeled" Visual Effect */}
              <div className="relative w-full flex justify-center mb-16 h-[300px]">
                
                {/* Vertical Decorative Background Line */}
                <div className="absolute left-1/2 -translate-x-1/2 top-4 bottom-4 w-px bg-slate-100/60 -z-10" />

                {/* The "Peeled" Visual Structure */}
                <div className="relative w-48 h-80 flex items-center justify-center">
                  
                  {/* Revealed Circle with Number (Matches the reference image) */}
                  <motion.div 
                    initial={{ opacity: 0, scale: 0.5 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: idx * 0.2 + 0.6, duration: 0.8, type: 'spring' }}
                    className="absolute w-28 h-28 rounded-full flex items-center justify-center text-4xl font-black text-white shadow-2xl z-0"
                    style={{ backgroundColor: pillar.color }}
                  >
                    {pillar.id}
                  </motion.div>

                  {/* The Flap SVG for the Peeling Effect */}
                  <svg 
                    viewBox="0 0 100 200" 
                    className="w-full h-full drop-shadow-[20px_20px_45px_rgba(3,30,56,0.18)] z-10"
                  >
                    {/* The Flap (Top side) */}
                    <motion.path 
                      initial={{ d: "M 50 0 L 50 100 L 50 200" }}
                      whileInView={{ d: "M 50 0 L 50 60 Q 5 100 50 140 L 50 200" }}
                      viewport={{ once: true }}
                      transition={{ duration: 1.5, delay: idx * 0.2, ease: [0.16, 1, 0.3, 1] }}
                      fill="white"
                      stroke="rgba(0,0,0,0.05)"
                      strokeWidth="0.5"
                    />
                    
                    {/* The Inner Reflection/Shade of the Peel */}
                    <motion.path 
                      initial={{ opacity: 0 }}
                      whileInView={{ opacity: 1, d: "M 50 60 Q 15 100 50 140 Z" }}
                      viewport={{ once: true }}
                      transition={{ duration: 1.5, delay: idx * 0.2, ease: [0.16, 1, 0.3, 1] }}
                      fill="rgba(0,0,0,0.02)"
                    />
                  </svg>
                </div>
              </div>

              {/* Pillar Text Content */}
              <div className="text-center px-6">
                <motion.h3 
                  initial={{ opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: idx * 0.2 + 1.2 }}
                  className="text-2xl font-black text-navy mb-4 tracking-tighter"
                >
                  {pillar.title}
                </motion.h3>
                <motion.p 
                  initial={{ opacity: 0 }}
                  whileInView={{ opacity: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: idx * 0.2 + 1.4 }}
                  className="text-navy/50 text-[15px] leading-relaxed font-bold italic"
                >
                  {pillar.desc}
                </motion.p>
              </div>

              {/* Interactive Dot */}
              <motion.div 
                initial={{ scale: 0 }}
                whileInView={{ scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.2 + 1.6, type: 'spring' }}
                className="w-3 h-3 rounded-full mt-10 shadow-[0_0_15px_rgba(0,0,0,0.1)]"
                style={{ backgroundColor: pillar.color }}
              />
            </motion.div>
          ))}
        </div>

      </div>

      {/* Cinematic Background Elements */}
      <div className="absolute top-[20%] left-[-5%] w-[400px] h-[400px] bg-gold/5 blur-[120px] rounded-full pointer-events-none" />
      <div className="absolute bottom-[20%] right-[-5%] w-[400px] h-[400px] bg-navy/5 blur-[120px] rounded-full pointer-events-none" />
    </section>
  );
}
