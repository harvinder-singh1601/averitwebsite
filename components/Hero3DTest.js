"use client";

import { motion, useScroll, useTransform, useMotionValue, useSpring } from "framer-motion";
import { useRef, useEffect, useState } from "react";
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

export default function Hero3DTest() {
  const containerRef = useRef(null);
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  // Smooth springs for 3D tilt
  const springConfig = { damping: 20, stiffness: 150 };
  const rotateX = useSpring(useTransform(mouseY, [-0.5, 0.5], [10, -10]), springConfig);
  const rotateY = useSpring(useTransform(mouseX, [-0.5, 0.5], [-15, 15]), springConfig);

  const handleMouseMove = (e) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    mouseX.set(x);
    mouseY.set(y);
    setMousePos({ x: e.clientX, y: e.clientY });
  };

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"]
  });

  const brainY = useTransform(scrollYProgress, [0, 1], ["0%", "25%"]);
  const opacity = useTransform(scrollYProgress, [0, 0.5], [1, 0]);

  return (
    <section 
      ref={containerRef} 
      onMouseMove={handleMouseMove}
      className="relative w-full flex items-center justify-center pt-28 pb-12 px-2 sm:px-4 perspective-[2000px]"
    >
      {/* Cinematic Container */}
      <div className="w-full lg:w-[98.5%] max-w-[2560px] mx-auto h-[700px] rounded-[3rem] sm:rounded-[4rem] overflow-hidden bg-[#01060D] border border-white/5 shadow-[0_50px_100px_-20px_rgba(0,0,0,1)] relative">
        
        {/* Animated Background Mesh */}
        <div className="absolute inset-0 opacity-40">
          <div className="absolute top-[-10%] right-[-5%] w-[60%] h-[60%] bg-gold/10 blur-[150px] rounded-full animate-pulse-slow" />
          <div className="absolute bottom-[-10%] left-[-5%] w-[40%] h-[40%] bg-blue-900/20 blur-[120px] rounded-full" />
        </div>

        {/* Content Layer */}
        <div className="w-full max-w-[1300px] mx-auto h-full relative px-8 sm:px-16 lg:px-12 flex items-center">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            style={{ opacity }}
            className="relative z-20 flex flex-col items-start text-left w-full lg:w-[55%]"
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
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
              className="text-base sm:text-lg lg:text-xl text-white/70 leading-relaxed max-w-xl mb-10 font-medium"
            >
              We build safety-first, high-performance AI and ML solutions that 
              prioritize privacy, security, and reliability. Engineering excellence 
              into every solution from day one.
            </motion.p>

            {/* CTA Button */}
            <motion.div 
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2, duration: 1.2, ease: [0.16, 1, 0.3, 1] }} 
              className="flex justify-start w-full"
            >
              <MagneticButton href="#discovery" variant="gold">
                Explore Our Approach
              </MagneticButton>
            </motion.div>
          </motion.div>

          {/* RIGHT SIDE: THE 3D INTERACTIVE BRAIN */}
          <motion.div 
            style={{ 
              y: brainY,
              rotateX,
              rotateY,
              transformStyle: "preserve-3d"
            }}
            className="absolute right-[-5%] lg:right-[-10%] w-[120%] lg:w-[65%] h-full z-10 pointer-events-none flex items-center justify-center"
          >
            {/* 3D Brain Image Wrapper */}
            <div className="relative w-full h-full flex items-center justify-center">
              
              {/* Animated Inner Halo */}
              <motion.div 
                animate={{ 
                  scale: [1, 1.1, 1],
                  opacity: [0.3, 0.6, 0.3]
                }}
                transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[700px] bg-gold/15 blur-[120px] rounded-full z-0" 
              />

              {/* THE BRAIN IMAGE (WITH 3D DEPTH EFFECTS) */}
              <div className="relative group/brain">
                {/* 1. Base Brain (Floating) */}
                <motion.div
                  animate={{ y: [0, -20, 0] }}
                  transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
                  className="relative z-10"
                >
                  <img 
                    src="/hero-bg-v4-transparent.png" 
                    alt="AI Brain"
                    className="w-[800px] max-w-none opacity-100 filter drop-shadow-[0_0_80px_rgba(239,159,39,0.2)] saturate-[1.2] transition-transform duration-700"
                    style={{ 
                      transform: "translateZ(50px) rotate(-3deg)",
                    }}
                  />


                  
                  {/* 3. Golden Neural Glow (Overlay) */}
                  <motion.div 
                    animate={{ opacity: [0.2, 0.5, 0.2] }}
                    transition={{ duration: 3, repeat: Infinity }}
                    className="absolute inset-0 mix-blend-overlay bg-gold/10 rounded-full blur-[60px] pointer-events-none"
                  />
                </motion.div>

                {/* 4. Floating Data Nodes (Small Golden Particles) */}
                {[...Array(6)].map((_, i) => (
                  <motion.div
                    key={i}
                    animate={{ 
                      y: [0, -30, 0],
                      x: [0, (i % 2 ? 15 : -15), 0],
                      opacity: [0.2, 0.8, 0.2]
                    }}
                    transition={{ 
                      duration: 4 + i, 
                      repeat: Infinity, 
                      ease: "easeInOut",
                      delay: i * 0.5
                    }}
                    className="absolute w-1.5 h-1.5 bg-gold rounded-full blur-[1px] shadow-[0_0_10px_gold]"
                    style={{ 
                      top: `${20 + i * 15}%`, 
                      left: `${30 + i * 10}%`,
                      transform: "translateZ(80px)"
                    }}
                  />
                ))}
              </div>
            </div>
          </motion.div>
        </div>

      </div>

      <style jsx>{`
        .animate-pulse-slow {
          animation: pulse-slow 8s infinite ease-in-out;
        }
        @keyframes pulse-slow {
          0%, 100% { opacity: 0.3; transform: scale(1); }
          50% { opacity: 0.6; transform: scale(1.1); }
        }
      `}</style>
    </section>
  );
}
