"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";
import PremiumHeading from "./PremiumHeading";
import MagneticButton from "./MagneticButton";

const servicesData = [
  {
    id: 0,
    title: "Custom AI Model\nDevelopment",
    description: "Our company creates intelligent models of AI tech that utilize the power of advanced algorithms and strategic techniques.",
    icon: (
      <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z" />
      </svg>
    ),
  },
  {
    id: 1,
    title: "AI Integration And\nDeployment",
    description: "AI & Machine learning consulting, custom development, and support services with a true people centric approach.",
    icon: (
      <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M13 10V3L4 14h7v7l9-11h-7z" />
      </svg>
    ),
  },
  {
    id: 2,
    title: "AI Strategy And\nConsulting",
    description: "Whether you need to revolutionize your data infrastructure or create custom ML solutions, we are here to help.",
    icon: (
      <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
      </svg>
    ),
  },
];

export default function AdvancedAutomations() {
  const [activeCard, setActiveCard] = useState(1); // Default middle card is active

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: { 
      opacity: 1, 
      transition: { staggerChildren: 0.15, delayChildren: 0.2 } 
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 40 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] },
    },
  };

  return (
    <section className="relative w-full pt-28 pb-32 bg-[#fafbfd] overflow-hidden">
      {/* Background Decor */}
      <div className="absolute top-0 right-1/4 w-[800px] h-[800px] bg-gradient-to-b from-[#eef2f9] to-transparent rounded-full blur-[100px] -z-0 pointer-events-none opacity-60" />

      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-100px" }}
        variants={containerVariants}
        className="max-w-[1300px] mx-auto px-6 relative z-10"
      >
        {/* Header Area */}
        <div className="flex flex-col lg:flex-row justify-between items-start lg:items-end mb-20 gap-8">
          <div className="max-w-[700px]">
            <motion.div variants={itemVariants} className="mb-6">
              <span className="text-[13px] font-bold tracking-[0.2em] text-[#C89B53] uppercase flex items-center gap-4">
                <span className="w-10 h-[1px] bg-[#C89B53]" />
                Be ready to embrace the future of AI
              </span>
            </motion.div>
            <motion.h2 
              variants={itemVariants}
              className="text-4xl md:text-[3.5rem] lg:text-[4rem] font-bold tracking-tight text-[#042C53] leading-[1.05] font-[family-name:var(--font-display)]"
            >
              Advanced AI automations to <span className="text-transparent bg-clip-text bg-gradient-to-b from-[#EF9F27] via-[#C89B53] to-[#8f6828]">grow your business</span>, save time and get way more done!
            </motion.h2>
          </div>
          
          <motion.div variants={itemVariants}>
            <MagneticButton variant="navy" href="#services">
              Explore All Services
            </MagneticButton>
          </motion.div>
        </div>

        {/* Dynamic Interactive Cards Array */}
        <motion.div variants={itemVariants} className="relative w-full flex flex-col md:flex-row items-center justify-center gap-6 md:gap-4 lg:gap-8 mb-20 min-h-[550px]">
          {servicesData.map((service, index) => {
            const isActive = activeCard === index;
            
            return (
              <motion.div
                key={service.id}
                onMouseEnter={() => setActiveCard(index)}
                layout
                initial={false}
                animate={{
                  scale: isActive ? 1.05 : 0.95,
                  zIndex: isActive ? 20 : 10,
                  opacity: isActive ? 1 : 0.7,
                }}
                transition={{
                  duration: 0.6,
                  ease: [0.16, 1, 0.3, 1],
                  layout: { duration: 0.6, ease: [0.16, 1, 0.3, 1] }
                }}
                className={`relative flex flex-col justify-between overflow-hidden cursor-pointer w-full md:w-[32%] min-h-[480px] p-10 lg:p-12
                  ${isActive 
                    ? 'bg-[#042C53] text-white shadow-[0_30px_60px_rgba(4,44,83,0.3)] rounded-[2.5rem]' 
                    : 'bg-white text-[#042C53] shadow-[0_15px_30px_rgba(0,0,0,0.04)] rounded-[2rem]'
                  }
                `}
              >
                {/* Optional "Bite" Cutout Illusion for Active Card using pseudo elements (via complex masking or CSS) - Here we use pure CSS clip-path or absolute elements for the design flair */}
                {isActive && (
                  <div className="absolute -right-8 top-20 w-16 h-16 bg-[#fafbfd] rounded-full shadow-inner opacity-100 pointer-events-none drop-shadow-md" />
                )}
                
                {/* Abstract Icon Backdrop */}
                <div className={`absolute top-0 right-0 w-40 h-40 bg-gradient-to-bl blur-[40px] opacity-30 pointer-events-none rounded-full
                  ${isActive ? 'from-[#C89B53] to-transparent' : 'from-[#042C53] to-transparent'}
                `} />

                <div>
                  <div className={`w-16 h-16 rounded-2xl flex items-center justify-center mb-10 transition-colors duration-500
                    ${isActive 
                      ? 'bg-gradient-to-br from-[#E1BA77] to-[#C89B53] text-[#042C53] shadow-[0_10px_20px_rgba(200,155,83,0.3)]' 
                      : 'bg-[#f0f4f8] text-[#042C53] shadow-inner'
                    }
                  `}>
                    {service.icon}
                  </div>
                  
                  <h3 className={`text-[23px] lg:text-[26px] font-bold mb-5 leading-tight whitespace-pre-line
                    ${isActive ? 'text-white' : 'text-[#042C53]'}
                  `}>
                    {service.title}
                  </h3>
                  
                  <p className={`text-[15px] leading-relaxed
                    ${isActive ? 'text-white/70 font-light' : 'text-[#042C53]/60 font-medium'}
                  `}>
                    {service.description}
                  </p>
                </div>

                {/* Explore More Button for Active State Only */}
                <AnimatePresence>
                  {isActive && (
                    <motion.div
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: 10 }}
                      transition={{ delay: 0.1, duration: 0.4 }}
                      className="mt-10"
                    >
                      <MagneticButton variant="navy" href="#services" className="!px-6 !py-4 scale-90 origin-top-left">
                        Explore More
                      </MagneticButton>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            );
          })}
        </motion.div>

        {/* Bottom Small Text */}
        <motion.div variants={itemVariants} className="flex justify-center text-center">
          <p className="text-[#042C53]/60 font-medium text-[15px] max-w-2xl">
            Get custom solutions for your business that help you leverage AI and 
            Automation for the processes.{" "}
            <Link href="#contact" className="text-[#C89B53] font-bold hover:underline transition-all">
              Talk to an expert! <span className="inline-block">&rarr;</span>
            </Link>
          </p>
        </motion.div>
      </motion.div>
    </section>
  );
}
