"use client";
import React from "react";
import { motion } from "framer-motion";

const Reveal = ({ children, delay = 0, y = 40, duration = 1.2, className = "" }) => {
  return (
    <div className={`relative ${className}`}>
      <motion.div
        initial={{ y, opacity: 0 }}
        whileInView={{ y: 0, opacity: 1 }}
        viewport={{ once: true, margin: "-80px" }}
        transition={{ duration, delay, ease: [0.16, 1, 0.3, 1] }}
        className="h-full"
      >
        {children}
      </motion.div>
    </div>
  );
};

export default Reveal;
