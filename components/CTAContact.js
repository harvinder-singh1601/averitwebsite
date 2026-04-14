"use client";

import { motion, useScroll, useTransform, useSpring } from "framer-motion";
import { useRef } from "react";
import MagneticButton from "./MagneticButton";
import PremiumHeading from "./PremiumHeading";

const Reveal = ({ children, delay = 0, y = 40 }) => {
  return (
    <div className="relative overflow-hidden pb-10 -mb-10">
      <motion.div
        initial={{ y, opacity: 0 }}
        whileInView={{ y: 0, opacity: 1 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 1.2, delay, ease: [0.16, 1, 0.3, 1] }}
      >
        {children}
      </motion.div>
    </div>
  );
};

export default function CTAContact() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] },
    },
  };

  const softShadow = "shadow-[10px_10px_40px_rgba(0,0,0,0.03),-10px_-10px_40px_rgba(255,255,255,0.7)]";

  const locations = [
    {
      country: "Bangladesh",
      email: "hello@averit.ai",
      phone: "+880 1785 0871 48",
      address: "Oriental Gofur Tower, 88/KA, Mohammadpur, Dhaka, Bangladesh."
    },
    {
      country: "Indonesia",
      email: "hello@averit.ai",
      phone: "+62 8211 6925 169",
      address: "Podomoro Park, Padmagriya 15/6 Bandung, Indonesia."
    },
    {
      country: "USA",
      email: "hello@averit.ai",
      phone: "+1 628 265 7462",
      address: "75 E 3rd St Sheridan, WY 82801, USA."
    }
  ];

  const processSteps = [
    {
      id: "01",
      title: "Discovery & Risk Assessment",
      desc: "Classify your AI risk level"
    },
    {
      id: "02",
      title: "Design & Data Prep",
      desc: "Perform impact assessment and sanitize input"
    },
    {
      id: "03",
      title: "Development with Guardrails",
      desc: "Build guardrails for testing and managing risks"
    },
    {
      id: "04",
      title: "Red Teaming",
      desc: "Stress test system before deployment"
    },
    {
      id: "05",
      title: "Deployment & Monitoring",
      desc: "Real-time monitoring after deployment"
    }
  ];

  const FloatingElements = () => {
    const { scrollYProgress } = useScroll();
    const y1 = useTransform(scrollYProgress, [0, 1], [0, -200]);
    const y2 = useTransform(scrollYProgress, [0, 1], [0, 200]);
    const rotate = useTransform(scrollYProgress, [0, 1], [0, 45]);
    
    return (
      <div className="absolute inset-0 pointer-events-none overflow-hidden z-0">
        {/* Floating Rings */}
        <motion.div 
          style={{ y: y1, rotate }}
          className="absolute top-[10%] -left-20 w-[400px] h-[400px] rounded-full border border-navy/5 border-dashed"
        />
        <motion.div 
          style={{ y: y2, rotate: -rotate }}
          className="absolute bottom-[20%] -right-20 w-[500px] h-[500px] rounded-full border border-gold/10 border-dashed"
        />
        
        {/* Abstract Shapes */}
        <motion.div 
          animate={{ 
            y: [0, -30, 0],
            rotate: [0, 15, 0],
            scale: [1, 1.1, 1]
          }}
          transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
          className="absolute top-1/4 right-1/4 w-32 h-32 bg-gold/5 blur-3xl rounded-full"
        />
        <motion.div 
          animate={{ 
            y: [0, 40, 0],
            x: [0, 20, 0],
            scale: [1, 1.2, 1]
          }}
          transition={{ duration: 10, repeat: Infinity, ease: "easeInOut", delay: 1 }}
          className="absolute bottom-1/3 left-1/3 w-40 h-40 bg-navy/5 blur-3xl rounded-full"
        />

      </div>
    );
  };

  const sectionRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"]
  });

  const bgY = useTransform(scrollYProgress, [0, 1], ["0%", "20%"]);
  const opacity = useTransform(scrollYProgress, [0, 0.2, 0.8, 1], [0, 1, 1, 0]);

  return (
    <section 
      ref={sectionRef}
      className="relative w-full py-40 px-6 bg-[#F9FBFE] overflow-hidden font-sans"
    >
      <FloatingElements />
      
      {/* Background architectural elements */}
      <motion.div 
        style={{ 
          y: bgY,
          backgroundImage: `radial-gradient(circle at 2px 2px, rgba(4, 44, 83, 0.08) 1px, transparent 0)`, 
          backgroundSize: '60px 60px' 
        }}
        className="absolute inset-0 z-0 opacity-40 pointer-events-none" 
      />
      
      <div className="absolute top-0 left-1/4 w-[600px] h-[600px] bg-sky-100/40 rounded-full blur-[120px] -z-10" />
      <div className="absolute bottom-1/4 right-1/4 w-[500px] h-[500px] bg-gold-light/20 rounded-full blur-[120px] -z-10" />

      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-100px" }}
        variants={containerVariants}
        className="max-w-[1400px] mx-auto"
      >
        {/* Top Header Section */}
        <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center mb-16 gap-12">
          <div className="max-w-4xl">
            <PremiumHeading 
              navyBefore="Safety Isn't a Feature." 
              goldText="It's Our Process" 
              align="left"
              className="mb-8"
              goldClassName="italic pr-4"
            />
          </div>
          
          <motion.div variants={itemVariants} className="flex-shrink-0">
            <MagneticButton 
              variant="gold"
              className="px-10 py-5 text-sm"
            >
              See the Full Methodology
            </MagneticButton>
          </motion.div>
        </div>


        {/* Uniform 5-Column Grid with Connecting Line */}
        <div className="relative">
          {/* Connecting Line (Desktop) */}
          <div className="hidden md:block absolute top-6 left-12 right-12 h-[2px] bg-gradient-to-r from-navy/5 via-gold/30 to-navy/5 z-0" />
          
          <div className="grid grid-cols-1 md:grid-cols-5 gap-8 lg:gap-12 relative z-10">
            {processSteps.map((step, idx) => (
              <motion.div 
                key={idx} 
                variants={itemVariants} 
                whileHover={{ y: -8 }}
                className="group cursor-default"
              >
                <div className="flex flex-col items-center md:items-start text-center md:text-left">
                  {/* Step Number Box (Matched with Icon Effect + Rotation) */}
                  <div className="w-16 h-16 rounded-[1.4rem] bg-[#FCF6EC] flex items-center justify-center mb-8 border border-[#C89B53]/10 transition-all duration-700 relative group-hover:bg-[#C89B53] group-hover:shadow-[0_15px_40px_rgba(200,155,83,0.35)] group-hover:-translate-y-1 group-hover:rotate-[360deg]">
                    <span className="text-[#C89B53] font-black text-xl group-hover:text-white transition-colors duration-300 transform group-hover:scale-110">
                      {step.id}
                    </span>
                    {/* Shadow Layer */}
                    <div className="absolute inset-0 rounded-[1.4rem] shadow-inner opacity-40" />
                  </div>

                  <h4 className="text-xl lg:text-2xl font-black text-navy mb-4 leading-tight group-hover:text-gold transition-colors duration-300">
                    {step.title}
                  </h4>
                  <div className="w-8 h-1 bg-navy/10 group-hover:w-16 group-hover:bg-gold transition-all duration-500 mb-4" />
                  <p className="text-navy/50 text-base leading-relaxed font-semibold max-w-[220px]">
                    {step.desc}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

      </motion.div>
    </section>
  );
}
