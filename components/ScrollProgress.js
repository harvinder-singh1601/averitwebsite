"use client";

import { useEffect } from "react";

export default function ScrollProgress() {
  useEffect(() => {
    const progressBar = document.getElementById("scroll-progress");
    if (!progressBar) return;

    const handleScroll = () => {
      const scrollTop = window.scrollY;
      const docHeight =
        document.documentElement.scrollHeight - window.innerHeight;
      const progress = (scrollTop / docHeight) * 100;
      progressBar.style.width = `${progress}%`;
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <div
      id="scroll-progress"
      className="fixed top-0 left-0 h-1 z-[60] transition-all duration-100"
      style={{
        width: "0%",
        background:
          "linear-gradient(90deg, var(--color-primary-500), var(--color-accent-500))",
      }}
    />
  );
}
