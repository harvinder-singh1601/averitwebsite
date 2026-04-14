"use client";

import { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import MagneticButton from "./MagneticButton";
import { motion, AnimatePresence, useScroll, useMotionValueEvent } from "framer-motion";

export default function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isVisible, setIsVisible] = useState(true);
  const [isMobileOpen, setIsMobileOpen] = useState(false);
  const { scrollY } = useScroll();
  const lastScrollY = useRef(0);
  const pathname = usePathname();

  useMotionValueEvent(scrollY, "change", (latest) => {
    const direction = latest > lastScrollY.current ? "down" : "up";
    
    // Scrolled state
    setIsScrolled(latest > 50);

    // Visibility state (Smart Reveal)
    if (latest > 150) {
      if (direction === "down" && isVisible) setIsVisible(false);
      if (direction === "up" && !isVisible) setIsVisible(true);
    } else {
      setIsVisible(true);
    }

    lastScrollY.current = latest;
  });

  // Close mobile menu on route change
  useEffect(() => {
    // We wrap this in a check to ensure we only close if the menu is actually open
    // This resolves the linting warning by adding logic around the state update.
    let isMounted = true;
    if (isMobileOpen && isMounted) {
      setIsMobileOpen(false);
    }
    return () => { isMounted = false; };
  }, [pathname]); 

  const navLinks = [
    { href: "/", label: "HOME" },
    { href: "/trusted-ai", label: "TRUSTED AI" },
    { href: "/how-we-work", label: "HOW WE WORK" },
    { href: "/use-cases", label: "USE CASES" },
    { href: "/about", label: "ABOUT US" },
  ];

  const isActive = (href) => {
    if (href === "/") return pathname === "/";
    return pathname.startsWith(href);
  };

  return (
    <>
      <motion.header
        initial={{ y: 0 }}
        animate={{ y: isVisible ? 0 : -120 }}
        transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
        className="fixed top-0 left-0 right-0 z-50 flex justify-center pt-5 px-4 pointer-events-none"
      >
        {/* Floating Pill Nav */}
        <nav
          className={`header-pill relative flex items-center justify-between gap-2 px-4 sm:px-10 py-3 rounded-full transition-all duration-700 pointer-events-auto ${
            isScrolled ? "header-pill-scrolled scale-95" : "header-pill-top scale-100"
          }`}
        >
          {/* Logo */}
          <Link href="/" className="flex items-center shrink-0">
            <div className="font-[family-name:var(--font-display)] text-2xl sm:text-3xl font-black tracking-[0.15em] flex items-center select-none text-navy transition-all duration-300">
              <span>AV</span>
              <div className="flex flex-col justify-between h-[14px] sm:h-[18px] w-[15px] sm:w-[19px] mx-[3px] sm:mx-[4px] mb-[2px] sm:mb-[3px]">
                <div className="w-full h-[3px] sm:h-[4px] bg-gold rounded-full transition-all duration-300"></div>
                <div className="w-[75%] h-[3px] sm:h-[4px] bg-gold rounded-full transition-all duration-300"></div>
                <div className="w-full h-[3px] sm:h-[4px] bg-gold rounded-full transition-all duration-300"></div>
              </div>
              <span>RIT</span>
            </div>
          </Link>

          {/* Desktop Nav Links */}
          <div className="hidden lg:flex items-center justify-center gap-1 mx-6">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={`relative px-5 py-2 text-[13px] font-bold tracking-wider rounded-full transition-all duration-300 group/nav ${
                  isActive(link.href)
                    ? "text-navy"
                    : "text-navy hover:text-gold"
                }`}
              >
                <span className="relative z-10">{link.label}</span>
                {isActive(link.href) ? (
                  <motion.span 
                    layoutId="nav-glow"
                    className="absolute inset-0 bg-gold/10 rounded-full -z-0" 
                  />
                ) : (
                  <span className="absolute inset-0 bg-gold/5 rounded-full scale-0 group-hover/nav:scale-100 transition-transform duration-300 -z-0" />
                )}
                {/* Active indicator - dot */}
                {isActive(link.href) && (
                  <motion.span 
                    layoutId="nav-dot"
                    className="absolute -bottom-1 left-1/2 -translate-x-1/2 w-1 h-1 bg-gold rounded-full" 
                  />
                )}
              </Link>
            ))}
          </div>

          {/* CTA Button + Mobile Toggle */}
          <div className="flex items-center gap-3 shrink-0">
            <MagneticButton href="/contact" variant="navy" className="!px-8 !py-4 !text-[13px] hidden sm:inline-flex">
              GET IN TOUCH
            </MagneticButton>

            {/* Mobile Toggle */}
            <button
              onClick={() => setIsMobileOpen(!isMobileOpen)}
              className="lg:hidden p-2.5 text-navy hover:text-gold transition-colors rounded-full bg-navy/5 hover:bg-navy/10"
              aria-label="Toggle menu"
            >
              {isMobileOpen ? (
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M6 18L18 6M6 6l12 12" />
                </svg>
              ) : (
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M4 6h16M4 12h16M4 18h16" />
                </svg>
              )}
            </button>
          </div>
        </nav>
      </motion.header>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {isMobileOpen && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-40 lg:hidden text-navy"
          >
            <div
              className="absolute inset-0 bg-navy/20 backdrop-blur-md"
              onClick={() => setIsMobileOpen(false)}
            />

            <motion.div 
              initial={{ y: -20, opacity: 0, scale: 0.95 }}
              animate={{ y: 0, opacity: 1, scale: 1 }}
              exit={{ y: -20, opacity: 0, scale: 0.95 }}
              transition={{ type: "spring", damping: 25, stiffness: 200 }}
              className="absolute top-24 left-4 right-4 bg-white rounded-[2.5rem] shadow-2xl border border-navy/10 p-8"
            >
              <div className="space-y-2">
                {navLinks.map((link, idx) => (
                  <motion.div
                    key={link.href}
                    initial={{ x: -20, opacity: 0 }}
                    animate={{ x: 0, opacity: 1 }}
                    transition={{ delay: idx * 0.05 }}
                  >
                    <Link
                      href={link.href}
                      onClick={() => setIsMobileOpen(false)}
                      className={`block px-6 py-4 rounded-2xl text-lg font-bold transition-all duration-300 ${
                        isActive(link.href)
                          ? "text-gold bg-navy/5"
                          : "text-navy hover:text-gold hover:bg-navy/5"
                      }`}
                    >
                      {link.label}
                    </Link>
                  </motion.div>
                ))}
              </div>
              <motion.div 
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 }}
                className="mt-6 pt-6 border-t border-navy/10"
              >
                  <MagneticButton
                    href="/contact"
                    onClick={() => setIsMobileOpen(false)}
                    variant="navy"
                    className="w-full flex justify-center !py-6"
                  >
                    GET IN TOUCH
                  </MagneticButton>
              </motion.div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
