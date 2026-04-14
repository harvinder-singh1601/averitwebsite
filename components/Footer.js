"use client";
import Link from "next/link";
import { motion } from "framer-motion";

const sitemapLinks = [
  { label: "Careers", href: "#" },
  { label: "Trusted AI", href: "/trusted-ai" },
  { label: "Use Cases", href: "#" },
  { label: "About Us", href: "/about" },
];

const socialLinks = [
  {
    label: "LinkedIn",
    href: "#",
    icon: (
      <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
    ),
  },
  {
    label: "Twitter",
    href: "#",
    icon: (
      <path d="M24 4.557a9.83 9.83 0 01-2.828.775 4.932 4.932 0 002.165-2.724 9.864 9.864 0 01-3.127 1.195 4.916 4.916 0 00-8.38 4.482A13.944 13.944 0 011.671 3.149a4.916 4.916 0 001.523 6.574 4.897 4.897 0 01-2.229-.616v.061a4.923 4.923 0 003.946 4.827 4.996 4.996 0 01-2.212.085 4.937 4.937 0 004.604 3.417 9.868 9.868 0 01-6.102 2.105c-.39 0-.779-.023-1.17-.067a13.995 13.995 0 007.557 2.209c9.054 0 14.002-7.496 14.002-13.986 0-.21 0-.423-.015-.634A9.935 9.935 0 0024 4.557z" />
    ),
  },
  {
    label: "GitHub",
    href: "#",
    icon: (
      <path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12" />
    ),
  },
];

const badges = [
  { label: "GDPR Ready" },
  { label: "HIPAA Safe" },
  { label: "EU AI Act Aligned" },
  { label: "ISO-Compliant" },
  { label: "DPDP" },
];

export default function Footer() {
  return (
    <footer className="relative bg-navy-dark overflow-hidden pt-20">
      {/* Background large text watermark */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full flex justify-center pointer-events-none opacity-[0.03] text-white">
        <span className="text-[20vw] font-black tracking-tighter leading-none select-none">
          AVERIT
        </span>
      </div>

      {/* Marquee Banner */}
      <div className="relative w-full overflow-hidden border-y border-white/5 py-6 bg-navy/30 flex">
        <motion.div 
          animate={{ x: ["0%", "-50%"] }}
          transition={{ duration: 40, repeat: Infinity, ease: "linear" }}
          className="flex whitespace-nowrap items-center w-max"
        >
          {/* Main Marquee Module (Repeated twice for seamless loop) */}
          {[1, 2].map((set) => (
            <div key={set} className="flex items-center">
               {[
                 { text: "The Gold Standard for Accountable AI", variant: "gold" },
                 { text: "Engineered for Unmatched Scalability", variant: "white" },
                 { text: "Empowering Leaders to Execute with Certainty", variant: "gold" },
                 { text: "Your Strategic Advantage in the AI Revolution", variant: "white" }
               ].map((item, idx) => (
                 <div key={idx} className="flex items-center gap-10 mx-10">
                   <span className={`text-2xl md:text-3xl font-black tracking-tight ${item.variant === 'gold' ? 'text-transparent bg-clip-text bg-gradient-to-r from-gold via-white to-gold' : 'text-white/90'}`}>
                     {item.text}
                   </span>
                   <span className="text-gold text-2xl">✦</span>
                 </div>
               ))}
            </div>
          ))}
        </motion.div>
      </div>

      {/* Main Footer Container */}
      <div className="relative w-full rounded-t-[40px] md:rounded-t-[60px] bg-navy backdrop-blur-md border-t border-white/10 -mt-[2px]">
        <div className="max-w-7xl mx-auto px-6 lg:px-8 pt-24 pb-12">
          
          <div className="grid grid-cols-1 md:grid-cols-12 gap-16 md:gap-8 lg:gap-12 mb-20">
            {/* Column 1: Brand & Intro */}
            <div className="md:col-span-12 lg:col-span-5">
              <Link href="/" className="inline-block mb-8">
                <span className="font-[family-name:var(--font-display)] text-2xl font-bold text-white tracking-widest">
                  AVERIT
                </span>
              </Link>
              <p className="text-white/70 leading-relaxed text-base max-w-md font-medium">
                AVERIT is an enterprise-grade AI/ML software development agency that
                bridges the gap between AI capability and enterprise responsibility. 
                We serve as a model-agnostic implementation partner, delivering 
                safety-first solutions that prioritize Responsible AI principles.
              </p>
            </div>

            {/* Column 2: Sitemaps */}
            <div className="md:col-span-4 lg:col-span-3">
              <h4 className="text-sm font-bold tracking-widest text-gold uppercase mb-8">
                SITEMAPS
              </h4>
              <ul className="space-y-4">
                {sitemapLinks.map((link) => (
                  <li key={link.label}>
                    <Link
                      href={link.href}
                      className="text-white/70 hover:text-gold transition-colors duration-300 text-base font-medium flex items-center gap-2 group"
                    >
                      <span className="w-0 h-[2px] bg-gold transition-all duration-300 group-hover:w-4"></span>
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Column 3: Connect & Badges */}
            <div className="md:col-span-8 lg:col-span-4 flex flex-col items-start lg:items-end">
              <h4 className="text-sm font-bold tracking-widest text-gold uppercase mb-8 lg:w-full lg:text-left">
                CONNECT
              </h4>
              
              <div className="w-full">
                {/* Newsletter Input matching the image but in Navy/Gold Theme */}
                <form 
                  className="relative flex items-center mb-8 w-full max-w-sm rounded-[40px] border border-white/20 bg-white/5 p-[6px] focus-within:border-gold/60 focus-within:bg-white/10 transition-all duration-300"
                  onSubmit={(e) => e.preventDefault()}
                >
                  <input
                    type="email"
                    placeholder="Enter your email"
                    className="w-full bg-transparent pl-5 pr-4 py-2 text-[15px] text-white placeholder:text-white/50 focus:outline-none"
                    required
                  />
                  <button
                    type="submit"
                    className="flex-shrink-0 flex items-center justify-center w-20 h-10 rounded-full bg-gold text-navy-dark hover:scale-105 hover:bg-[#ffb03a] transition-all duration-300 shadow-[0_0_15px_rgba(239,159,39,0.3)] group"
                    aria-label="Subscribe"
                  >
                    <svg
                      className="w-5 h-5 group-hover:translate-x-1 transition-transform"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                    </svg>
                  </button>
                </form>

                <div className="flex items-center gap-2 text-white/80 mb-6">
                  <svg
                    className="w-5 h-5 text-gold"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"
                    />
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"
                    />
                  </svg>
                  <span className="text-sm font-medium tracking-wide">Remote & Global</span>
                </div>

                {/* Socials */}
                <div className="flex gap-4 mb-8">
                  {socialLinks.map((social) => (
                    <a
                      key={social.label}
                      href={social.href}
                      aria-label={social.label}
                      className="w-10 h-10 rounded-lg bg-white/5 border border-white/10 flex items-center justify-center hover:bg-gold/20 hover:border-gold/50 hover:-translate-y-1 transition-all duration-300"
                    >
                      <svg
                        className="w-4 h-4 text-white/80"
                        viewBox="0 0 24 24"
                        fill="currentColor"
                      >
                        {social.icon}
                      </svg>
                    </a>
                  ))}
                </div>

                {/* Badges */}
                <div className="flex flex-wrap gap-3">
                  {badges.map((badge) => (
                    <div
                      key={badge.label}
                      className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/5 border border-white/5 text-xs text-white/80 font-medium tracking-wide"
                    >
                      <div className="w-1.5 h-1.5 rounded-full bg-gold shadow-[0_0_8px_rgba(239,159,39,0.8)]"></div>
                      {badge.label}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Bottom Bar */}
          <div className="pt-8 border-t border-white/10 flex flex-col md:flex-row items-center justify-between gap-4 text-center md:text-left">
            <p className="text-sm text-white/50 font-medium">
              &copy; {new Date().getFullYear()} AVERIT. All rights reserved.
            </p>
            <div className="flex items-center justify-center gap-6">
              <Link href="#" className="text-sm text-white/50 hover:text-gold transition-colors">
                Privacy Policy
              </Link>
              <span className="w-1 h-1 rounded-full bg-white/20"></span>
              <Link href="#" className="text-sm text-white/50 hover:text-gold transition-colors">
                Terms of Service
              </Link>
            </div>
          </div>
          
        </div>
      </div>
    </footer>
  );
}
