"use client";
import React from 'react';
import { motion } from 'framer-motion';
import Reveal from './Reveal';
import PremiumHeading from './PremiumHeading';
import MagneticButton from './MagneticButton';

const Discovery = () => {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 40 },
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
      transition: { duration: 1.5, ease: "easeInOut", delay: 0.6 },
    },
  };

  const discoveryOptions = [
    {
      label: <>WHERE TO<br/>START</>,
      detail: "Best for Enterprises exploring AI",
      buttonText: "Get an AI Readiness Audit",
    },
    {
      label: <>SPECIFIC<br/>PROJECT</>,
      detail: "Best for funded startups with a roadmap",
      buttonText: "Book Discovery Call",
    },
    {
      label: <>DUE<br/>DILIGENCE</>,
      detail: "Best for VCs auditing portfolio companies",
      buttonText: "Request Security Review",
    },
  ];

  return (
    <section className="relative w-full pt-20 pb-40 px-6 bg-white overflow-hidden border-t border-navy/5 font-sans">
      <motion.div 
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-100px" }}
        variants={containerVariants}
        className="max-w-[1300px] mx-auto"
      >
        {/* Header Area */}
        <PremiumHeading 
          navyBefore="Ready to Build AI" 
          goldText="You Can Trust?" 
          className="mb-24"
          goldClassName="italic pr-4"
        />

        {/* Action Grid (Matched with UnsafeAI Image Style) */}
        <div className="relative flex flex-col md:flex-row items-stretch justify-center gap-16 md:gap-0">
          {discoveryOptions.map((option, idx) => (
            <div key={idx} className="flex-1 flex flex-col items-center text-center px-10 relative group">
              {/* Central Vertical Divider Line (Matches Image) */}
              {idx !== 0 && (
                <motion.div 
                  variants={lineVariants}
                  className="hidden md:block absolute left-0 top-0 bottom-0 w-[1px] bg-navy/10"
                />
              )}

              <motion.div variants={itemVariants} className="space-y-8 flex flex-col items-center w-full">
                {/* Fixed Height Title Container for Alignment */}
                <div className="flex items-center justify-center lg:h-[13rem]">
                  <h3 className="text-4xl sm:text-5xl lg:text-[5.5rem] font-extralight text-navy tracking-tighter leading-[0.8] uppercase transition-transform duration-700 group-hover:scale-105">
                    {option.label}
                  </h3>
                </div>
                
                <div className="max-w-[280px] mx-auto text-center lg:h-[6rem] flex items-center justify-center mb-10">
                  <p className="text-navy/50 text-base sm:text-lg leading-relaxed font-semibold">
                    {option.detail}
                  </p>
                </div>

                <MagneticButton 
                  variant="gold"
                  motionProps={{ 
                    whileTap: { scale: 0.95 }
                  }}
                  className="whitespace-nowrap min-w-max px-6 sm:px-10"
                >
                  {option.buttonText}
                </MagneticButton>
              </motion.div>
            </div>
          ))}
        </div>
      </motion.div>
    </section>
  );
};

export default Discovery;
