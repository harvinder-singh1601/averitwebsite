"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import MagneticButton from "./MagneticButton";

const Reveal = ({ children, delay = 0, y = 60 }) => {
  return (
    <div className="relative overflow-hidden pb-10 -mb-10">
      <motion.div
        initial={{ y, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 1.4, delay, ease: [0.16, 1, 0.3, 1] }}
      >
        {children}
      </motion.div>
    </div>
  );
};

export default function Hero() {
  const containerRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"]
  });

  const brainY = useTransform(scrollYProgress, [0, 1], ["0%", "20%"]);
  const opacity = useTransform(scrollYProgress, [0, 0.5], [1, 0]);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
        delayChildren: 0.2,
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

  return (
    <section ref={containerRef} className="relative w-full flex items-center justify-center pt-28 pb-12 px-2 sm:px-4">
      {/* Fixed Height Container with Deep Dark AI Theme */}
      <div className="w-full lg:w-[98.5%] max-w-[2560px] mx-auto h-[650px] rounded-[2.5rem] sm:rounded-[3.5rem] overflow-hidden bg-[#010B18] shadow-[inset_0_0_100px_rgba(0,0,0,0.8),0_30px_60px_rgba(0,0,0,0.8)] relative">
        
        {/* Content Container (Constrained width to align with header) */}
        <div className="w-full max-w-[1250px] mx-auto h-full relative px-8 sm:px-12 lg:px-6">
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            style={{ opacity }}
            className="relative z-10 flex flex-col items-start justify-center text-left w-full lg:w-[60%] h-full"
          >
            {/* Main Heading */}
            <div className="mb-8 sm:mb-12">
              <Reveal>
                <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-[6.5rem] leading-[1] font-black text-white tracking-tighter">
                  Build Future-Ready
                </h1>
              </Reveal>
              <Reveal delay={0.15}>
                <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-[6.5rem] leading-[1] font-bold tracking-tighter font-[family-name:var(--font-display)]">
                  <span className="text-transparent bg-clip-text bg-gradient-to-b from-[#EF9F27] via-[#C89B53] to-[#8f6828] drop-shadow-2xl">
                    AI Systems
                  </span>
                </h1>
              </Reveal>
            </div>

            {/* Paragraph */}
            <motion.p 
              variants={itemVariants} 
              className="text-base sm:text-lg lg:text-xl text-white/70 leading-relaxed max-w-xl mb-10 font-medium"
            >
              We build safety-first, high-performance AI and ML solutions that 
              prioritize privacy, security, and reliability. Engineering excellence 
              into every solution from day one.
            </motion.p>

            {/* CTA Button */}
            <motion.div variants={itemVariants} className="flex justify-start w-full">
              <MagneticButton href="#discovery" variant="gold">
                Explore Our Approach
              </MagneticButton>
            </motion.div>
          </motion.div>

          {/* Right Side: Brain Graphic with Parallax (Relative to inner container) */}
          <motion.div 
            style={{ y: brainY }}
            className="absolute right-[-10%] sm:right-[-5%] lg:right-[-12%] inset-y-0 w-full lg:w-[55%] pointer-events-none hidden lg:flex items-center justify-center overflow-visible"
          >
            <div
              className="w-[125%] h-[125%] bg-contain bg-center bg-no-repeat rotate-[-5deg] group-hover:rotate-0 transition-transform duration-1000"
              style={{ 
                backgroundImage: "url('/hero-bg-v4-transparent.png')",
                filter: "drop-shadow(0 0 60px rgba(239,159,39,0.4)) saturate(1.2)",
              }}
            />
            {/* Subtle Glow behind brain */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-gold/5 blur-[120px] rounded-full" />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
