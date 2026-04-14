"use client";

import Marquee from "react-fast-marquee";

const trustItems = [
  "ISO Certified",
  "100% Confidential",
  "PAN India Service",
  "48hr Response",
  "Free First Session",
  "Result Guaranteed",
  "Senior Consultants",
];

export default function TrustBar() {
  return (
    <section className="relative bg-navy py-4 border-y border-white/5 overflow-hidden">
      <Marquee
        gradient={true}
        gradientColor={[4, 44, 83]}
        gradientWidth={100}
        speed={40}
        pauseOnHover={true}
      >
        <div className="flex items-center gap-0">
          {[...trustItems, ...trustItems].map((item, i) => (
            <div
              key={i}
              className="flex items-center gap-2 px-10 border-r border-white/10"
            >
              <div className="w-1.5 h-1.5 rounded-full bg-gold" />
              <span className="text-sm font-semibold text-white/90 whitespace-nowrap">
                {item}
              </span>
            </div>
          ))}
        </div>
      </Marquee>
    </section>
  );
}
