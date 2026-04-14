"use client";
import React, { useRef } from 'react';
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';
import MagneticButton from './MagneticButton';
import PremiumHeading from './PremiumHeading';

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

const industryCards = [
  {
    id: 'healthcare',
    icon: (
      <svg className="w-8 h-8 text-gold" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.7}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M21 8.25c0-2.485-2.099-4.5-4.688-4.5-1.935 0-3.597 1.126-4.312 2.733-.715-1.607-2.377-2.733-4.313-2.733C5.1 3.75 3 5.765 3 8.25c0 7.22 9 12 9 12s9-4.78 9-12z" />
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 11v-3m0 0H9m3 0h3m-3 6h.008v.008H12V14z" />
      </svg>
    ),
    title: 'Healthcare',
    description: 'HIPAA-compliant medical document RAG system',
    subtext: 'On-premise Llama 3 deployment with differential privacy to reduce PII exposure and accuracy.',
    badge: 'Kill Switch Enabled',
    badgeType: 'success',
    top: '2%',
    left: '5%'
  },
  {
    id: 'finance',
    icon: (
      <svg className="w-8 h-8 text-gold" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.7}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75m-3-7.036A11.959 11.959 0 013.598 6 11.99 11.99 0 003 9.744c0 5.592 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.31-.21-2.571-.598-3.751h-.152c-3.196 0-6.1-1.248-8.25-3.285z" />
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 6.75v0" />
      </svg>
    ),
    title: 'Finance',
    description: 'Explainable loan approval AI for regulatory compliance',
    subtext: 'XAI dashboards with SHAP for SEC auditing with reduced bias.',
    badge: 'Bias Audited',
    badgeType: 'success',
    top: '35%',
    left: '60%'
  },
  {
    id: 'retail',
    icon: (
      <svg className="w-8 h-8 text-gold" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.7}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M21 7.5l-9-5.25L3 7.5m18 0l-9 5.25m9-5.25v9l-9 5.25M3 7.5l9 5.25M3 7.5v9l9 5.25m0-5.25v9" />
        <path strokeLinecap="round" strokeLinejoin="round" d="M7.5 14.25L5.106 5.272M6 20.25a.75.75 0 11-1.5 0 .75.75 0 011.5 0z" />
      </svg>
    ),
    title: 'Retail',
    description: 'Multi-agent customer service automation',
    subtext: 'Agent orchestration with approval gates for refunds while maintaining human oversight.',
    badge: 'Observability Embedded',
    badgeType: 'info',
    top: '55%',
    left: '5%'
  }
];

const FloatingParticles = () => {
  const [particles, setParticles] = React.useState([]);
  
  React.useEffect(() => {
    const newParticles = [...Array(15)].map(() => ({
      yInitial: Math.random() * 800,
      xInitial: Math.random() * 1400,
      yAnimate: Math.random() * -500,
      duration: 10 + Math.random() * 20,
      delay: Math.random() * 10
    }));
    setParticles(newParticles);
  }, []);

  return (
    <div className="absolute inset-0 pointer-events-none overflow-hidden">
      {particles.map((p, i) => (
        <motion.div
          key={i}
          initial={{ 
            opacity: 0, 
            y: p.yInitial, 
            x: p.xInitial
          }}
          animate={{ 
            y: [null, p.yAnimate],
            opacity: [0, 0.4, 0],
            scale: [0, 1.5, 0]
          }}
          transition={{
            duration: p.duration,
            repeat: Infinity,
            ease: "linear",
            delay: p.delay
          }}
          className="absolute w-1 h-1 bg-gold/30 rounded-full"
        />
      ))}
    </div>
  );
};

const IndustryCard = ({ card, index }) => {
  const cardRef = useRef(null);
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  // Smooth springs for tilt and glow
  const springConfig = { damping: 25, stiffness: 150 };
  const rotateX = useSpring(useTransform(mouseY, [-150, 150], [15, -15]), springConfig);
  const rotateY = useSpring(useTransform(mouseX, [-200, 200], [-15, 15]), springConfig);
  
  // Parallax glow layer (Magnetic field effect)
  const glowX = useSpring(useTransform(mouseX, [-200, 200], [-30, 30]), springConfig);
  const glowY = useSpring(useTransform(mouseY, [-150, 150], [-30, 30]), springConfig);

  const handleMouseMove = (e) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left - rect.width / 2;
    const y = e.clientY - rect.top - rect.height / 2;
    mouseX.set(x);
    mouseY.set(y);
  };

  const handleMouseLeave = () => {
    mouseX.set(0);
    mouseY.set(0);
  };

  return (
    <motion.div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      initial={{ opacity: 0, scale: 0.9, y: 40 }}
      whileInView={{ opacity: 1, scale: 1, y: 0 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ 
        delay: index * 0.15, 
        duration: 0.8,
        ease: [0.16, 1, 0.3, 1] 
      }}
      style={{
        position: 'absolute',
        top: card.top,
        left: card.left,
        perspective: 1200,
        zIndex: 20,
      }}
      className="w-full max-w-[340px] group"
    >
      <motion.div
        style={{ rotateX, rotateY, transformStyle: 'preserve-3d' }}
        animate={{
          y: [0, -20, 0],
        }}
        transition={{
          y: {
            duration: 5 + index,
            repeat: Infinity,
            ease: "easeInOut"
          }
        }}
        className="relative bg-white/80 backdrop-blur-xl border border-white/40 p-8 rounded-[2.5rem] shadow-[0_20px_50px_rgba(0,0,0,0.05)] hover:shadow-[0_40px_80px_rgba(0,0,0,0.08)] transition-all duration-500 cursor-default overflow-hidden font-sans"
      >
        {/* Content with translateZ for depth */}
        <div className="relative z-10" style={{ transform: 'translateZ(50px)' }}>
          <div className="flex items-center gap-4 mb-6">
            <div className="w-14 h-14 rounded-2xl bg-slate-50 flex items-center justify-center shadow-inner group-hover:scale-110 transition-transform duration-500">
              {card.icon}
            </div>
            <h4 className="text-2xl font-black text-navy">{card.title}</h4>
          </div>
          
          <h5 className="text-navy font-black text-xl leading-tight mb-4 pr-4">
            {card.description}
          </h5>
          
          <p className="text-navy/60 text-base font-medium mb-8 leading-relaxed">
            {card.subtext}
          </p>
          
          <div className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-[12px] font-black uppercase tracking-wider shadow-sm bg-gold/5 text-gold border border-gold/20">
            <div className="w-2 h-2 rounded-full animate-pulse bg-gold" />
            {card.badge}
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
};

const Industries = () => {
  return (
    <section id="industries" className="relative w-full pt-12 pb-16 bg-[#fcfdfe] overflow-hidden">
      <FloatingParticles />
      
      {/* Drifting Background Orbs */}
      <motion.div 
        animate={{
          x: [0, 150, 0],
          y: [0, -100, 0],
          scale: [1, 1.4, 1]
        }}
        transition={{
          duration: 25,
          repeat: Infinity,
          ease: "easeInOut"
        }}
        className="absolute top-1/4 -right-20 w-[800px] h-[800px] bg-sky-100/40 rounded-full blur-[150px] -z-0" 
      />
      <motion.div 
        animate={{
          x: [0, -120, 0],
          y: [0, 150, 0],
          scale: [1, 1.5, 1]
        }}
        transition={{
          duration: 30,
          repeat: Infinity,
          ease: "easeInOut"
        }}
        className="absolute -bottom-1/4 -left-20 w-[700px] h-[700px] bg-gold/10 rounded-full blur-[130px] -z-0" 
      />

      <div className="max-w-[1450px] mx-auto px-6 relative z-10 flex flex-col lg:flex-row items-center gap-20">
        
        {/* Left Side: Interactive 3D Cards */}
        <div className="w-full lg:w-1/2 relative min-h-[800px] flex items-center justify-center">
          <div className="relative w-full max-w-[850px] h-[800px]">
            {industryCards.map((card, index) => (
              <IndustryCard key={card.id} card={card} index={index} />
            ))}
          </div>
        </div>

        {/* Right Side: Text Content */}
        <div className="w-full lg:w-1/2 flex flex-col items-start text-left pl-0 lg:pl-16">
          <motion.div 
            initial={{ opacity: 0, scaleX: 0 }}
            whileInView={{ opacity: 1, scaleX: 1 }}
            viewport={{ once: true }}
            className="w-24 h-2 bg-gradient-to-r from-navy to-gold mb-12 rounded-full origin-left"
          />
          
          <PremiumHeading 
            navyBefore="Trusted AI Across" 
            goldText="Industries" 
            align="left"
            className="mb-10"
            goldClassName="italic pr-4"
          />

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2, duration: 0.8 }}
            className="text-navy/60 text-2xl font-medium max-w-[600px] leading-relaxed mb-12"
          >
            Secure, compliant, enterprise-grade AI solutions designed for regulated environments.
          </motion.p>

          <div className="space-y-6 mb-16">
            {['Healthcare AI systems', 'Financial AI compliance tools', 'Retail automation platforms'].map((item, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.4 + (i * 0.1) }}
                className="flex items-center gap-5 group"
              >
                <div className="w-10 h-10 rounded-2xl bg-gold/10 flex items-center justify-center text-gold group-hover:bg-gold group-hover:text-white transition-all duration-500 group-hover:rotate-[360deg]">
                  <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                  </svg>
                </div>
                <span className="text-navy font-black text-2xl">{item}</span>
              </motion.div>
            ))}
          </div>

          <MagneticButton
            variant="gold"
            motionProps={{
              initial: { opacity: 0, y: 30 },
              whileInView: { opacity: 1, y: 0 },
              viewport: { once: true },
              transition: { delay: 0.6 }
            }}
          >
            Explore Industry Solutions
          </MagneticButton>
        </div>
      </div>
    </section>
  );
};

export default Industries;
