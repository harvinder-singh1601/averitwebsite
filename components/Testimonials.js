"use client";

import { useState, useEffect, useCallback } from "react";

const testimonials = [
  {
    quote:
      "Their AI strategy transformed our operations. We saw a 40% reduction in processing time within the first quarter. Truly exceptional team.",
    name: "Sarah Mitchell",
    role: "CTO, TechVentures Inc.",
    initials: "SM",
    gradient: "from-primary-500 to-accent-500",
    rating: 5,
  },
  {
    quote:
      "The machine learning models they built increased our revenue predictions accuracy by 92%. Their expertise in data science is unmatched.",
    name: "James Parker",
    role: "VP of Data, FinanceHub",
    initials: "JP",
    gradient: "from-accent-500 to-cyan-500",
    rating: 5,
  },
  {
    quote:
      "From chatbot development to full NLP pipelines — they delivered everything on time and beyond expectations. Highly recommended.",
    name: "Priya Sharma",
    role: "Head of Innovation, RetailMax",
    initials: "PS",
    gradient: "from-purple-500 to-pink-500",
    rating: 5,
  },
  {
    quote:
      "Their computer vision solution automated our quality control process, saving us $2M annually. A game-changing partnership.",
    name: "Michael Chen",
    role: "COO, ManufacturePro",
    initials: "MC",
    gradient: "from-orange-500 to-red-500",
    rating: 5,
  },
  {
    quote:
      "The data engineering team built a robust pipeline that handles 10TB daily. Reliable, scalable, and brilliantly architected.",
    name: "Elena Rodriguez",
    role: "Data Director, HealthTech Global",
    initials: "ER",
    gradient: "from-cyan-500 to-blue-500",
    rating: 5,
  },
  {
    quote:
      "Best AI consultancy we have ever worked with. They don't just deliver code — they deliver business transformation.",
    name: "David Kim",
    role: "CEO, StartupForge",
    initials: "DK",
    gradient: "from-pink-500 to-primary-500",
    rating: 5,
  },
];

const StarIcon = () => (
  <svg className="w-5 h-5 text-yellow-400 fill-current" viewBox="0 0 20 20">
    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
  </svg>
);

export default function Testimonials() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [cardsPerView, setCardsPerView] = useState(3);

  const getCardsPerView = useCallback(() => {
    if (typeof window === "undefined") return 3;
    if (window.innerWidth >= 1024) return 3;
    if (window.innerWidth >= 768) return 2;
    return 1;
  }, []);

  useEffect(() => {
    const handleResize = () => {
      setCardsPerView(getCardsPerView());
    };
    handleResize();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, [getCardsPerView]);

  // Auto-play
  useEffect(() => {
    const maxIndex = testimonials.length - cardsPerView;
    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev >= maxIndex ? 0 : prev + 1));
    }, 5000);
    return () => clearInterval(interval);
  }, [cardsPerView]);

  const maxIndex = testimonials.length - cardsPerView;

  const goTo = (index) => {
    setCurrentIndex(Math.max(0, Math.min(index, maxIndex)));
  };

  return (
    <section
      id="testimonials"
      className="py-24 sm:py-32 relative overflow-hidden"
    >
      <div className="absolute inset-0 bg-gradient-to-b from-navy-dark via-navy/50 to-navy-dark" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div
          className="text-center max-w-3xl mx-auto mb-16"
          data-animate="fade-up"
        >
          <span className="inline-block px-4 py-1.5 text-xs font-semibold tracking-wider text-accent-400 uppercase bg-accent-500/10 rounded-full mb-4">
            Testimonials
          </span>
          <h2 className="font-[family-name:var(--font-display)] text-4xl sm:text-5xl font-bold text-white mb-6">
            Trusted by{" "}
            <span className="text-gradient">Industry Leaders</span>
          </h2>
        </div>

        {/* Slider */}
        <div className="relative overflow-hidden" data-animate="fade-up" data-delay="200">
          <div
            className="flex transition-transform duration-700 ease-in-out"
            style={{
              transform: `translateX(-${currentIndex * (100 / cardsPerView)}%)`,
            }}
          >
            {testimonials.map((t, index) => (
              <div
                key={index}
                className="flex-shrink-0 px-3"
                style={{ width: `${100 / cardsPerView}%` }}
              >
                <div className="glass rounded-2xl p-8 h-full flex flex-col hover:bg-white/10 transition-all duration-300">
                  {/* Stars */}
                  <div className="flex gap-1 mb-4">
                    {Array.from({ length: t.rating }).map((_, i) => (
                      <StarIcon key={i} />
                    ))}
                  </div>

                  {/* Quote */}
                  <p className="text-dark-300 leading-relaxed mb-6 flex-grow italic">
                    &ldquo;{t.quote}&rdquo;
                  </p>

                  {/* Author */}
                  <div className="flex items-center gap-4 pt-4 border-t border-white/10">
                    <div
                      className={`w-12 h-12 rounded-full bg-gradient-to-br ${t.gradient} flex items-center justify-center text-white font-bold text-sm`}
                    >
                      {t.initials}
                    </div>
                    <div>
                      <div className="font-semibold text-white">{t.name}</div>
                      <div className="text-sm text-dark-400">{t.role}</div>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Navigation */}
        <div className="flex justify-center items-center gap-3 mt-8">
          <button
            onClick={() => goTo(currentIndex - 1)}
            className="p-3 glass rounded-full hover:bg-white/10 transition-colors disabled:opacity-30"
            disabled={currentIndex === 0}
            aria-label="Previous testimonial"
          >
            <svg
              className="w-5 h-5 text-white"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M15 19l-7-7 7-7"
              />
            </svg>
          </button>

          <div className="flex items-center gap-2">
            {Array.from({ length: maxIndex + 1 }).map((_, i) => (
              <button
                key={i}
                onClick={() => goTo(i)}
                className={`w-2.5 h-2.5 rounded-full transition-all duration-300 ${
                  i === currentIndex
                    ? "bg-primary-500 w-8"
                    : "bg-dark-600 hover:bg-dark-500"
                }`}
                aria-label={`Go to slide ${i + 1}`}
              />
            ))}
          </div>

          <button
            onClick={() => goTo(currentIndex + 1)}
            className="p-3 glass rounded-full hover:bg-white/10 transition-colors disabled:opacity-30"
            disabled={currentIndex >= maxIndex}
            aria-label="Next testimonial"
          >
            <svg
              className="w-5 h-5 text-white"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M9 5l7 7-7 7"
              />
            </svg>
          </button>
        </div>
      </div>
    </section>
  );
}
