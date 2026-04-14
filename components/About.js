"use client";

const stats = [
  { number: "10+", label: "Years Experience" },
  { number: "200+", label: "AI Models Deployed" },
  { number: "35+", label: "Industries Served" },
  { number: "99.5%", label: "Uptime Guaranteed" },
];

const reasons = [
  {
    title: "Industry Expertise",
    description:
      "Deep domain knowledge across healthcare, finance, retail, manufacturing, and more.",
    icon: "🏆",
  },
  {
    title: "End-to-End Delivery",
    description:
      "From data strategy to production deployment — we handle the complete AI lifecycle.",
    icon: "🔄",
  },
  {
    title: "Cutting-Edge Research",
    description:
      "Our team stays at the forefront of AI research, bringing you the latest innovations.",
    icon: "🧪",
  },
  {
    title: "Measurable Results",
    description:
      "Every project is designed with clear KPIs and measurable business outcomes.",
    icon: "📊",
  },
];

export default function About() {
  return (
    <section id="about" className="py-24 sm:py-32 relative">
      <div className="absolute inset-0 bg-gradient-to-b from-navy-dark via-navy/50 to-navy-dark" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-20" data-animate="fade-up">
          <span className="inline-block px-4 py-1.5 text-xs font-semibold tracking-wider text-accent-400 uppercase bg-accent-500/10 rounded-full mb-4">
            Why Choose Us
          </span>
          <h2 className="font-[family-name:var(--font-display)] text-4xl sm:text-5xl font-bold text-white mb-6">
            Built for{" "}
            <span className="text-gradient">Enterprise Scale</span>
          </h2>
          <p className="text-lg text-dark-400">
            We combine deep technical expertise with strategic business acumen to
            deliver AI solutions that truly matter.
          </p>
        </div>

        {/* Stats Row */}
        <div
          className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-20"
          data-animate="fade-up"
          data-stagger="100"
        >
          {stats.map((stat, index) => (
            <div
              key={index}
              className="text-center p-6 rounded-2xl glass hover:bg-white/10 transition-all duration-300"
            >
              <div className="text-3xl sm:text-4xl font-bold text-gradient mb-2">
                {stat.number}
              </div>
              <div className="text-sm text-dark-400">{stat.label}</div>
            </div>
          ))}
        </div>

        {/* Why Us Grid */}
        <div
          className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8"
          data-animate="fade-up"
          data-stagger="150"
        >
          {reasons.map((reason, index) => (
            <div
              key={index}
              className="group flex gap-5 p-8 rounded-2xl glass hover:bg-white/10 transition-all duration-500 hover:-translate-y-1"
            >
              <div className="flex-shrink-0 w-14 h-14 rounded-2xl bg-gradient-to-br from-primary-500/20 to-accent-500/20 flex items-center justify-center text-2xl group-hover:scale-110 transition-transform duration-300">
                {reason.icon}
              </div>
              <div>
                <h3 className="font-[family-name:var(--font-display)] text-xl font-bold text-white mb-2 group-hover:text-primary-300 transition-colors">
                  {reason.title}
                </h3>
                <p className="text-dark-400 leading-relaxed">
                  {reason.description}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Process Timeline */}
        <div className="mt-20" data-animate="fade-up" data-delay="200">
          <h3 className="font-[family-name:var(--font-display)] text-2xl sm:text-3xl font-bold text-white text-center mb-12">
            Our <span className="text-gradient">Process</span>
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            {["Discovery & Audit", "Strategy & Design", "Development & Testing", "Deploy & Scale"].map(
              (step, i) => (
                <div key={i} className="relative text-center group">
                  {/* Step Number */}
                  <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-gradient-to-br from-primary-500 to-accent-500 flex items-center justify-center text-white text-xl font-bold group-hover:scale-110 transition-transform duration-300">
                    {i + 1}
                  </div>
                  {/* Connector Line */}
                  {i < 3 && (
                    <div className="hidden md:block absolute top-8 left-[60%] w-[80%] h-px bg-gradient-to-r from-primary-500/50 to-transparent" />
                  )}
                  <h4 className="font-[family-name:var(--font-display)] text-lg font-semibold text-white mb-2">
                    {step}
                  </h4>
                </div>
              )
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
