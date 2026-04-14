import Link from "next/link";
import { motion } from "framer-motion";

export default function MagneticButton({ children, href, onClick, className = "", variant = "gold", iconColor = null, showIcon = true, motionProps = {}, ...props }) {
  const isNavy = variant === "navy";
  const isNavyGold = variant === "navy-gold";
  const isNavyWhite = variant === "navy-white";
  const isSolidGold = variant === "solid-gold";
  const isGoldOutline = variant === "gold-outline";
  const isGhost = variant === "ghost";
  const isMinimal = variant === "minimal";

  const borderColor = iconColor
    ? `border-${iconColor}/40`
    : isGhost
      ? "border-white/50"
      : isGoldOutline
        ? "border-gold/60"
        : isNavyWhite
          ? "border-white/40"
          : isNavy || isNavyGold || isMinimal
            ? "border-navy/40"
            : "border-[#C89B53]/40";

  const hoverBorderColor = isGhost
    ? "hover:border-white"
    : isGoldOutline
      ? "hover:border-gold"
      : isNavyWhite || isNavy || isMinimal
        ? "hover:border-navy"
        : "hover:border-[#C89B53]";

  const baseTextColor = iconColor
    ? `text-${iconColor}`
    : isSolidGold
      ? "text-navy"
      : isGhost
        ? "text-white"
        : isGoldOutline
          ? "text-gold"
          : isNavyWhite
            ? "text-white"
            : isNavy || isNavyGold || isMinimal
              ? "text-navy"
              : "text-[#C89B53]";

  const shadowColor = isGhost ? "255,255,255,0.05" : (isGoldOutline ? "239,159,39,0.15" : (isNavy || isNavyGold || isNavyWhite || isMinimal ? "4,44,83,0.15" : "200,155,83,0.15"));

  const sweepGradient = isGhost
    ? "" // no fill sweep for ghost
    : isGoldOutline
      ? "bg-gradient-to-r from-[#EF9F27] via-[#C89B53] to-[#8f6828]"
      : isNavy || isNavyWhite || isMinimal
        ? "bg-navy"
        : isSolidGold
          ? "bg-[#06080A]"
          : "bg-gradient-to-r from-[#EF9F27] via-[#C89B53] to-[#8f6828]";

  const hoverTextColor = isGhost
    ? "group-hover/btn:text-white"
    : isGoldOutline
      ? "group-hover/btn:text-navy-dark"
      : isNavy || isNavyWhite
        ? "group-hover/btn:text-gold"
      : isMinimal
        ? "group-hover/btn:text-white"
        : isSolidGold
          ? "group-hover/btn:text-gold"
          : "group-hover/btn:text-[#06080A]";

  // Icon circle border and arrow — use raw style override if iconColor is a hex/rgb
  const iconBorderStyle = iconColor === "white" ? "border-white/40" : (isSolidGold ? "border-navy/40" : borderColor);
  const iconTextStyle  = iconColor === "white" ? "text-white" : baseTextColor;

  const content = (
    <>
      <div className={`absolute inset-0 ${isSolidGold ? "bg-gold" : ""} -z-10`} />
      <div className={`absolute inset-0 ${sweepGradient} transform ${isSolidGold ? "translate-x-full group-hover/btn:translate-x-0" : "-translate-x-full group-hover/btn:translate-x-0"} transition-transform duration-700 ease-[cubic-bezier(0.19,1,0.22,1)] -z-0`} />
      
      <span className={`relative z-10 ${hoverTextColor} transition-colors duration-500`}>
        {children}
      </span>
      
      {showIcon && (
        <div className="relative z-10 w-4 h-4 flex items-center justify-center transition-all duration-500 overflow-hidden shrink-0">
          <svg
            className={`w-4 h-4 ${iconTextStyle} ${hoverTextColor} transform transition-transform duration-500 group-hover/btn:translate-x-[150%]`}
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            strokeWidth={2}
          >
            <path strokeLinecap="round" strokeLinejoin="round" d="M14 5l7 7m0 0l-7 7m7-7H3" />
          </svg>
          <svg
            className={`w-4 h-4 ${iconTextStyle} ${hoverTextColor} absolute inset-0 m-auto transform -translate-x-[150%] transition-transform duration-500 group-hover/btn:translate-x-0`}
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            strokeWidth={2}
          >
            <path strokeLinecap="round" strokeLinejoin="round" d="M14 5l7 7m0 0l-7 7m7-7H3" />
          </svg>
        </div>
      )}
    </>
  );

  const baseClasses = `group/btn relative inline-flex items-center gap-6 px-10 py-5 bg-transparent border ${iconColor === "white" ? "border-white/40" : borderColor} ${iconColor === "white" ? "text-white" : baseTextColor} ${hoverBorderColor} text-[12px] sm:text-[13px] font-extrabold tracking-[0.25em] uppercase rounded-full transition-all duration-500 overflow-hidden shadow-none hover:shadow-[0_0_40px_rgba(${shadowColor})] ${className}`;

  if (Object.keys(motionProps).length > 0) {
    const MotionComponent = href ? motion.create(Link) : motion.button;
    return (
      <MotionComponent 
        href={href} 
        onClick={onClick} 
        className={baseClasses} 
        {...motionProps}
        {...props}
      >
        {content}
      </MotionComponent>
    );
  }

  if (href) {
    return (
      <Link href={href} onClick={onClick} className={baseClasses} {...props}>
        {content}
      </Link>
    );
  }

  return (
    <button onClick={onClick} className={baseClasses} {...props}>
      {content}
    </button>
  );
}
