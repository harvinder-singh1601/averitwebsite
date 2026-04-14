"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import Image from "next/image";
import Reveal from "./Reveal";
import MagneticButton from "./MagneticButton";

export default function Hero() {
  const containerRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"]
  });

  const scrollY = useTransform(scrollYProgress, [0, 1], ["0%", "20%"]);
  const opacity = useTransform(scrollYProgress, [0, 0.4], [1, 0]);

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
    <section ref={containerRef} className="relative w-full flex items-center justify-center pt-24 pb-8 px-4 sm:px-6">
      {/* Container with Dark Theme matching the image */}
      <div
        className="w-full max-w-[2560px] mx-auto h-[700px] sm:h-[800px] lg:h-[880px] rounded-[3rem] sm:rounded-[4rem] overflow-hidden bg-[#06080A] border border-white/5 relative group shadow-[0_30px_100px_rgba(0,0,0,1)]"
      >
        {/* Background Layers for Depth */}
        <div className="absolute inset-0 z-0 pointer-events-none">
          <div className="absolute top-[-10%] left-[-10%] w-[50%] h-[50%] bg-[#C89B53]/5 blur-[200px] rounded-full" />
          <div className="absolute bottom-[-10%] right-[-10%] w-[50%] h-[50%] bg-[#0070FF]/5 blur-[200px] rounded-full" />
        </div>

        {/* Layout Content */}
        <div className="w-full h-full relative px-8 sm:px-16 lg:px-24 flex flex-col lg:flex-row items-center justify-between">
          
          {/* LEFT SIDE: Typography and Actions */}
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            style={{ opacity }}
            className="relative z-20 flex flex-col items-start justify-center text-left w-full lg:w-[55%] h-full"
          >
            <div className="mb-6 lg:mb-10">
              <Reveal>
                <h1 className="text-4xl sm:text-6xl md:text-7xl lg:text-[7.5rem] leading-[0.95] font-black text-white tracking-tighter pb-2">
                  Build Future-
                </h1>
              </Reveal>
              <Reveal delay={0.12}>
                <h1 className="text-4xl sm:text-6xl md:text-7xl lg:text-[7.5rem] leading-[0.95] font-black text-white tracking-tighter pb-2">
                  Ready
                </h1>
              </Reveal>
              <Reveal delay={0.24}>
                <h1 className="text-4xl sm:text-6xl md:text-7xl lg:text-[7.5rem] leading-[0.95] font-black tracking-tighter">
                  <span className="italic pr-4 text-transparent bg-clip-text bg-gradient-to-b from-[#EF9F27] via-[#C89B53] to-[#8f6828] drop-shadow-2xl gold-text">
                    AI Systems
                  </span>
                </h1>
              </Reveal>
            </div>

            <motion.p
              variants={itemVariants}
              className="text-sm sm:text-base lg:text-lg text-white/60 leading-relaxed max-w-lg mb-10 lg:mb-14 font-medium"
            >
              We build safety–first, high–performance AI and ML solutions
              that prioritize privacy, security, and reliability. Engineering
              excellence into every solution from day one.
            </motion.p>

            <motion.div variants={itemVariants} className="flex flex-col sm:flex-row items-center gap-8 w-full">
              <MagneticButton 
                href="#discovery" 
                variant="gold"
              >
                Explore Our Approach
              </MagneticButton>
            </motion.div>
          </motion.div>

          {/* RIGHT SIDE: Visual Model (Brain + Processor) */}
          <motion.div
            style={{ y: scrollY }}
            className="relative lg:absolute lg:right-[-5%] xl:right-0 w-full lg:w-[60%] h-[400px] lg:h-full z-10 flex items-center justify-center pointer-events-none"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.9, x: 100 }}
              animate={{ opacity: 1, scale: 1, x: 0 }}
              transition={{ duration: 1.8, delay: 0.6, ease: [0.16, 1, 0.3, 1] }}
              className="relative w-full h-full flex items-center justify-center p-8 sm:p-20"
            >
              <div className="relative w-full h-full">
                <Image
                  src="/new brain.png"
                  alt="AI System Brain Architecture"
                  fill
                  priority
                  className="object-contain"
                  sizes="(max-width: 1024px) 100vw, 60vw"
                />
                {/* Subtle Glow beneath the brain */}
                <div className="absolute inset-0 bg-gold/10 blur-[120px] rounded-full scale-50 opacity-40 animate-pulse-slow" />
              </div>
            </motion.div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}



