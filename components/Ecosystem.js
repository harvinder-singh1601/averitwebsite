"use client";
import React, { useRef, useState, useEffect } from 'react';
import { motion, useMotionValue, useSpring, useTransform, AnimatePresence } from 'framer-motion';
import MagneticButton from './MagneticButton';

const ecosystemLogos = [
  // Top Row (Spread out)
  { name: 'IBM', icon: '/logos/ibm.png', top: '5%', left: '3%', rotate: 8 },
  { name: 'AWS', icon: '/logos/aws.png', top: '4%', left: '28%', rotate: -10 },
  { name: 'crewAI', icon: '/logos/crewai.png', top: '4%', left: '68%', rotate: 8 },
  { name: 'Anthropic', icon: 'https://cdn.simpleicons.org/anthropic', top: '5%', left: '90%', rotate: 5 },

  // Mid Top (Avoid center text)
  { name: 'Pydantic AI', icon: 'https://cdn.simpleicons.org/pydantic', top: '30%', left: '2%', rotate: 12 },
  { name: 'Agent Framework', icon: '/logos/microsoft.png', top: '28%', left: '15%', rotate: 10 },
  { name: 'LangChain', icon: '/logos/langchain.png', top: '28%', left: '80%', rotate: -12 },
  { name: 'Azure', icon: '/logos/azure.png', top: '30%', left: '94%', rotate: 12 },

  // Mid Bottom (Deeper into section)
  { name: 'OpenAI', icon: '/logos/openai.png', top: '60%', left: '5%', rotate: -8 },
  { name: 'Docker', icon: 'https://cdn.simpleicons.org/docker', top: '65%', left: '20%', rotate: -15 },
  { name: 'Gemini', icon: 'https://cdn.simpleicons.org/googlegemini', top: '68%', left: '75%', rotate: 15 },
  { name: 'DeepSeek', icon: '/logos/deepseek.png', top: '62%', left: '92%', rotate: 10 },

  // Bottom Row
  { name: 'NVIDIA', icon: 'https://cdn.simpleicons.org/nvidia', top: '88%', left: '8%', rotate: -12 },
  { name: 'Google Cloud', icon: 'https://cdn.simpleicons.org/googlecloud', top: '92%', left: '35%', rotate: -8 },
  { name: 'Kubernetes', icon: 'https://cdn.simpleicons.org/kubernetes', top: '92%', left: '62%', rotate: 15 },
  { name: 'Microsoft', icon: '/logos/microsoft.png', top: '88%', left: '88%', rotate: -5 },
];

const Reveal = ({ children, delay = 0, y = 30 }) => (
  <div className="relative overflow-hidden pb-10 -mb-10">
    <motion.div
      initial={{ y, opacity: 0 }}
      whileInView={{ y: 0, opacity: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 1, delay, ease: [0.16, 1, 0.3, 1] }}
    >
      {children}
    </motion.div>
  </div>
);

const MagneticBall = ({ logo, index, mouseX, mouseY }) => {
  const ballRef = useRef(null);
  
  // Magnetic springs
  const springConfig = { damping: 20, stiffness: 200 };
  const attractX = useSpring(0, springConfig);
  const attractY = useSpring(0, springConfig);
  const attractScale = useSpring(1, springConfig);

  useEffect(() => {
    const updateAttraction = () => {
      if (!ballRef.current) return;
      
      const section = ballRef.current.closest('section');
      if (!section) return;

      const sRect = section.getBoundingClientRect();
      const bRect = ballRef.current.getBoundingClientRect();
      
      const bx = (bRect.left + bRect.width / 2 - sRect.left) - attractX.get();
      const by = (bRect.top + bRect.height / 2 - sRect.top) - attractY.get();
      
      const mx = mouseX.get();
      const my = mouseY.get();
      
      const dx = mx - bx;
      const dy = my - by;
      const distance = Math.sqrt(dx * dx + dy * dy);
      
      const threshold = 500;
      if (distance < threshold) {
        const power = Math.pow((threshold - distance) / threshold, 1.5);
        attractX.set(dx * power * 0.4);
        attractY.set(dy * power * 0.4);
        attractScale.set(1 + power * 0.15);
      } else {
        attractX.set(0);
        attractY.set(0);
        attractScale.set(1);
      }
    };

    const unsubX = mouseX.on("change", updateAttraction);
    const unsubY = mouseY.on("change", updateAttraction);
    
    return () => {
      unsubX();
      unsubY();
    };
  }, [mouseX, mouseY, attractX, attractY, attractScale]);

  return (
    <motion.div
      ref={ballRef}
      initial={{ opacity: 0, scale: 0, y: 100 }}
      whileInView={{ opacity: 1, scale: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ 
        delay: index * 0.03, 
        duration: 1.2, 
        type: "spring",
        damping: 25,
        stiffness: 100
      }}
      style={{
        position: 'absolute',
        top: logo.top,
        left: logo.left,
        zIndex: 30,
        x: attractX,
        y: attractY,
        scale: attractScale,
      }}
    >
      <motion.div
        animate={{
          y: [0, -15, 0],
          x: [0, 10, 0],
          rotate: [logo.rotate - 3, logo.rotate + 3, logo.rotate - 3],
        }}
        transition={{
          duration: 4 + (index % 3),
          repeat: Infinity,
          ease: "easeInOut"
        }}
        className="w-24 h-24 sm:w-28 sm:h-28 lg:w-32 lg:h-32 rounded-full bg-white shadow-[0_15px_40px_rgba(0,0,0,0.06),inset_0_0_20px_rgba(255,255,255,0.8)] border border-white/50 flex items-center justify-center p-7 lg:p-8 group cursor-pointer hover:shadow-[0_25px_50px_rgba(239,179,39,0.25)] hover:border-gold/30 transition-all duration-500"
      >
        <img 
          src={logo.icon} 
          alt={logo.name} 
          className="w-full h-full object-contain filter group-hover:scale-110 transition-transform duration-500" 
        />
      </motion.div>
    </motion.div>
  );
};

const CustomCursor = ({ mouseX, mouseY, isInside }) => {
  const springConfig = { damping: 25, stiffness: 250 };
  const springX = useSpring(mouseX, springConfig);
  const springY = useSpring(mouseY, springConfig);

  return (
    <motion.div
      style={{
        position: 'fixed',
        left: 0,
        top: 0,
        x: springX,
        y: springY,
        translateX: '-50%',
        translateY: '-50%',
        pointerEvents: 'none',
        zIndex: 100,
      }}
      animate={{ 
        scale: isInside ? 1 : 0,
        opacity: isInside ? 1 : 0 
      }}
      className="hidden lg:flex items-center justify-center"
    >
      {[0, 1, 2].map((i) => (
        <motion.div
          key={i}
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ 
            scale: [1, 2.2], 
            opacity: [0.2, 0] 
          }}
          transition={{
            duration: 2,
            repeat: Infinity,
            delay: i * 0.6,
            ease: "easeOut"
          }}
          style={{ position: 'absolute' }}
          className="w-20 h-20 rounded-full border border-gold/30"
        />
      ))}

      <div className="w-20 h-20 rounded-full bg-white/20 border border-gold/40 shadow-[0_0_30px_rgba(234,179,8,0.1)] backdrop-blur-[8px] flex flex-col items-center justify-center text-center">
        <span className="text-[9px] font-bold text-navy tracking-[0.2em] uppercase leading-none mb-1">
          DRAG
        </span>
        <div className="w-1 h-1 bg-gold rounded-full animate-pulse" />
      </div>
    </motion.div>
  );
};

const Ecosystem = () => {
  const sectionRef = useRef(null);
  const [isInside, setIsInside] = useState(false);
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const handleMouseMove = (e) => {
    mouseX.set(e.clientX);
    mouseY.set(e.clientY);
  };

  const logoMouseX = useTransform(mouseX, (latest) => {
    if (!sectionRef.current) return 0;
    return latest - sectionRef.current.getBoundingClientRect().left;
  });
  const logoMouseY = useTransform(mouseY, (latest) => {
    if (!sectionRef.current) return 0;
    return latest - sectionRef.current.getBoundingClientRect().top;
  });

  return (
    <section 
      ref={sectionRef}
      onMouseEnter={() => setIsInside(true)}
      onMouseLeave={() => setIsInside(false)}
      onMouseMove={handleMouseMove}
      className="relative w-full pt-12 pb-24 bg-[#fcfdfe] overflow-hidden group/section cursor-none lg:cursor-none"
    >
      <CustomCursor mouseX={mouseX} mouseY={mouseY} isInside={isInside} />
      
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[1200px] h-[1200px] bg-sky-100/30 rounded-full blur-[150px] -z-0" />

      <div className="max-w-[1400px] mx-auto px-6 relative z-10 min-h-[500px] flex items-start justify-center pt-8">
        {/* Central Content Box */}
        <div className="flex flex-col items-center text-center relative z-40 max-w-4xl mx-auto py-10">
          
          <div className="flex flex-col items-center mb-10">
            <Reveal>
              <h2 className="text-5xl md:text-6xl lg:text-[75px] font-black text-navy tracking-tighter leading-[1]">
                Powered by the Tools
              </h2>
            </Reveal>
            <Reveal delay={0.1}>
              <h2 className="text-5xl md:text-6xl lg:text-[75px] font-bold text-transparent bg-clip-text bg-gradient-to-b from-[#EF9F27] via-[#C89B53] to-[#8f6828] font-[family-name:var(--font-display)] tracking-tighter leading-[1] drop-shadow-sm italic pr-4">
                Enterprises Trust
              </h2>
            </Reveal>
          </div>

          <Reveal delay={0.3} y={20}>
            <p className="text-navy/50 text-xl md:text-2xl font-medium max-w-[700px] leading-relaxed mb-16">
              We design, build, and evaluate with a modern AI stack—LLMs, vector search, orchestration, and observability.
            </p>
          </Reveal>

          <MagneticButton
            variant="gold"
            motionProps={{
              initial: { opacity: 0, y: 20 },
              whileInView: { opacity: 1, y: 0 },
              transition: { delay: 0.5 },
              viewport: { once: true }
            }}
          >
            View Full Tech Stack
          </MagneticButton>
        </div>

        {/* Logo Aura Ring */}
        <div className="absolute inset-x-0 inset-y-0 pointer-events-none w-full h-full lg:block hidden overflow-visible">
          {ecosystemLogos.map((logo, index) => (
            <MagneticBall 
              key={index} 
              logo={logo} 
              index={index} 
              mouseX={logoMouseX} 
              mouseY={logoMouseY} 
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Ecosystem;
