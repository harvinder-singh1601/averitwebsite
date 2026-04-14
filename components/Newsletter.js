"use client";
import React, { useState } from "react";
import { motion } from "framer-motion";
import Reveal from "./Reveal";
import MagneticButton from "./MagneticButton";
import PremiumHeading from "./PremiumHeading";

const Newsletter = () => {
  const [email, setEmail] = useState("");
  const [isFocused, setIsFocused] = useState(false);

  return (
    <section className="relative py-32 px-6 bg-[#fcfdfe] overflow-hidden border-t border-navy/5">
      {/* Decorative architectural background architectural architectural */}
      <div className="absolute inset-0 z-0">
         <div className="absolute top-0 left-0 w-full h-full opacity-10 pointer-events-none" 
              style={{ backgroundImage: `radial-gradient(circle at 2px 2px, rgba(4, 44, 83, 0.1) 1px, transparent 0)`, backgroundSize: '40px 40px' }} />
         <div className="absolute top-[-20%] right-[-10%] w-[800px] h-[800px] bg-[radial-gradient(circle_at_center,rgba(200,155,83,0.05),transparent_70%)] blur-[100px]" />
         <div className="absolute bottom-[-20%] left-[-10%] w-[800px] h-[800px] bg-[radial-gradient(circle_at_center,rgba(4,44,83,0.03),transparent_70%)] blur-[100px]" />
      </div>

      <div className="max-w-4xl mx-auto relative z-10 text-center">
        <PremiumHeading 
          navyBefore="Stay Updated With" 
          goldText="Trusted AI Insights" 
          align="center"
          className="mb-8"
          goldClassName="italic pr-4"
        />

        <Reveal delay={0.4}>
          <div className="relative max-w-xl mx-auto mt-16">
            <div 
              className={`flex flex-col sm:flex-row items-center gap-3 p-2 bg-white rounded-3xl sm:rounded-full border transition-all duration-500 shadow-xl ${
                isFocused ? "border-gold ring-4 ring-gold/5 scale-[1.02]" : "border-navy/10 shadow-navy/[0.03]"
              }`}
            >
              <input
                type="email"
                placeholder="Enter your email"
                className="flex-1 bg-transparent px-8 py-4 text-navy text-lg font-medium placeholder:text-navy/30 focus:outline-none w-full"
                onFocus={() => setIsFocused(true)}
                onBlur={() => setIsFocused(false)}
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
              <div className="sm:pr-2 py-2 sm:py-0 w-full sm:w-auto">
                <MagneticButton 
                  variant="navy"
                  className="!rounded-full !px-8 !py-4 w-full sm:w-auto"
                >
                  Subscribe
                </MagneticButton>
              </div>
            </div>
          </div>
        </Reveal>

        {/* Standardized Bottom Tagline */}
        <div className="mt-24 flex flex-col items-center overflow-hidden">
          <motion.div 
            initial={{ y: 50, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.6, duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-col items-center gap-4"
          >
            <span className="text-navy/40 text-[11px] sm:text-[13px] font-bold tracking-[0.4em] uppercase text-center max-w-4xl leading-loose pb-2 px-6">
              Get monthly updates on safe AI practices, new frameworks, and compliance-ready innovations.
            </span>
            <div className="w-1 h-12 bg-gradient-to-b from-gold to-transparent opacity-50" />
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Newsletter;
