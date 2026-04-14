"use client";
import React from "react";
import Reveal from "./Reveal";

const PremiumHeading = ({ 
  navyBefore, 
  goldText, 
  navyAfter, 
  className = "",
  size = "text-4xl sm:text-6xl md:text-[5.5rem]",
  align = "center",
  delay = 0,
  color = "text-navy",
  goldClassName = ""
}) => {
  const alignClass = align === "center" ? "text-center" : align === "left" ? "text-left" : "text-right";
  
  return (
    <div className={`${alignClass} ${className}`}>
      <Reveal delay={delay}>
        <h2 className={`${size} font-bold ${color} tracking-tight leading-[1.05] font-[family-name:var(--font-display)] drop-shadow-sm`}>
          {navyBefore} {goldText && (
            <span className={`text-transparent bg-clip-text bg-gradient-to-b from-[#EF9F27] via-[#C89B53] to-[#8f6828] drop-shadow-md ${goldClassName}`}>
              {goldText}
            </span>
          )} {navyAfter}
        </h2>
      </Reveal>
    </div>
  );
};

export default PremiumHeading;
