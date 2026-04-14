"use client";

import { useEffect } from "react";

export default function ScrollAnimator() {
  useEffect(() => {
    const elements = document.querySelectorAll("[data-animate]");

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const el = entry.target;
            const delay = el.dataset.delay || 0;
            const stagger = el.dataset.stagger;

            if (stagger) {
              Array.from(el.children).forEach((child, i) => {
                child.style.opacity = "0";
                child.style.transform = "translateY(30px)";
                child.style.transition =
                  "all 0.6s cubic-bezier(0.16, 1, 0.3, 1)";
                setTimeout(() => {
                  child.style.opacity = "1";
                  child.style.transform = "none";
                }, i * parseInt(stagger));
              });
            } else {
              setTimeout(() => {
                el.classList.add("is-visible");
              }, parseInt(delay));
            }

            observer.unobserve(el);
          }
        });
      },
      { threshold: 0.1, rootMargin: "0px 0px -50px 0px" }
    );

    elements.forEach((el) => observer.observe(el));

    return () => observer.disconnect();
  }, []);

  return null;
}
