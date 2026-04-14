---
name: Hero Section Design
description: How to design and build premium, animated hero sections for the AI consultancy website with cinematic effects, gradient text, floating particles, and magnetic CTA buttons.
---

# Hero Section Design

## Overview
The hero section is the first thing visitors see. It must immediately communicate credibility, innovation, and expertise. For an AI consultancy, the hero should feel futuristic, intelligent, and premium.

## Structure

```html
<section id="hero" class="relative min-h-screen flex items-center justify-center overflow-hidden">
  <!-- Background Effects Layer -->
  <div class="absolute inset-0 bg-hero-pattern"></div>
  <div class="absolute inset-0" id="particle-canvas"></div>
  <div class="absolute inset-0 bg-gradient-to-b from-transparent via-dark-950/50 to-dark-950"></div>

  <!-- Floating Orbs (decorative) -->
  <div class="absolute top-1/4 left-1/4 w-72 h-72 bg-primary-500/20 rounded-full blur-3xl animate-float"></div>
  <div class="absolute bottom-1/4 right-1/4 w-96 h-96 bg-accent-500/15 rounded-full blur-3xl animate-float" style="animation-delay: -3s;"></div>

  <!-- Content -->
  <div class="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
    <!-- Badge / Tagline -->
    <div class="inline-flex items-center gap-2 px-4 py-2 rounded-full glass mb-8 animate-fade-in">
      <span class="w-2 h-2 bg-accent-400 rounded-full animate-pulse"></span>
      <span class="text-sm font-medium text-dark-300">AI-Powered Business Transformation</span>
    </div>

    <!-- Main Heading -->
    <h1 class="font-display text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-bold leading-tight mb-8 animate-slide-up">
      <span class="text-white">Transform Your</span><br>
      <span class="text-gradient">Business with AI</span>
    </h1>

    <!-- Subheading -->
    <p class="text-lg sm:text-xl md:text-2xl text-dark-400 max-w-3xl mx-auto mb-12 animate-slide-up" style="animation-delay: 0.2s;">
      We help enterprises leverage artificial intelligence to drive growth, optimize operations, and unlock unprecedented competitive advantages.
    </p>

    <!-- CTA Buttons -->
    <div class="flex flex-col sm:flex-row items-center justify-center gap-4 animate-slide-up" style="animation-delay: 0.4s;">
      <a href="#contact" class="group relative px-8 py-4 bg-primary-600 hover:bg-primary-500 text-white font-semibold rounded-xl transition-all duration-300 glow-primary hover:scale-105">
        <span>Get Free Consultation</span>
        <svg class="inline-block ml-2 w-5 h-5 transition-transform group-hover:translate-x-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 8l4 4m0 0l-4 4m4-4H3"/>
        </svg>
      </a>
      <a href="#case-studies" class="px-8 py-4 glass hover:bg-white/10 text-white font-semibold rounded-xl transition-all duration-300 hover:scale-105">
        View Case Studies
      </a>
    </div>

    <!-- Trust Indicators -->
    <div class="mt-16 flex flex-wrap items-center justify-center gap-8 animate-fade-in" style="animation-delay: 0.6s;">
      <div class="text-center">
        <div class="text-3xl font-bold text-white" data-counter="150">0+</div>
        <div class="text-sm text-dark-400">Projects Delivered</div>
      </div>
      <div class="w-px h-10 bg-dark-700"></div>
      <div class="text-center">
        <div class="text-3xl font-bold text-white" data-counter="50">0+</div>
        <div class="text-sm text-dark-400">Global Clients</div>
      </div>
      <div class="w-px h-10 bg-dark-700"></div>
      <div class="text-center">
        <div class="text-3xl font-bold text-white" data-counter="98">0%</div>
        <div class="text-sm text-dark-400">Client Satisfaction</div>
      </div>
    </div>
  </div>

  <!-- Scroll Indicator -->
  <div class="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
    <div class="w-6 h-10 rounded-full border-2 border-dark-500 flex justify-center pt-2">
      <div class="w-1.5 h-3 bg-dark-400 rounded-full animate-slide-down"></div>
    </div>
  </div>
</section>
```

## Key Design Principles

1. **Full viewport height**: `min-h-screen` ensures the hero dominates the first view.
2. **Layered backgrounds**: Multiple layers — gradient base, particle canvas, overlay gradient — create depth.
3. **Gradient text**: Use `.text-gradient` on the most impactful word/phrase.
4. **Staggered animations**: Use `animation-delay` to create a cascading reveal (0s → 0.2s → 0.4s → 0.6s).
5. **Trust indicators**: Immediately show social proof with counter animations.
6. **Dual CTAs**: A primary (filled) and secondary (glassmorphism) button for different intents.
7. **Floating blurred orbs**: Large blurred circles add ambient lighting effects — very premium.

## Particle Background (JavaScript)

```javascript
class ParticleSystem {
  constructor(canvasId) {
    this.canvas = document.getElementById(canvasId);
    if (!this.canvas) return;
    this.ctx = this.canvas.getContext('2d');
    this.particles = [];
    this.connectionDistance = 120;
    this.init();
    window.addEventListener('resize', () => this.resize());
    this.animate();
  }

  init() {
    this.resize();
    const count = Math.floor((this.canvas.width * this.canvas.height) / 15000);
    for (let i = 0; i < count; i++) {
      this.particles.push({
        x: Math.random() * this.canvas.width,
        y: Math.random() * this.canvas.height,
        vx: (Math.random() - 0.5) * 0.5,
        vy: (Math.random() - 0.5) * 0.5,
        size: Math.random() * 2 + 0.5,
        opacity: Math.random() * 0.5 + 0.2,
      });
    }
  }

  resize() {
    this.canvas.width = window.innerWidth;
    this.canvas.height = window.innerHeight;
  }

  animate() {
    this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);
    this.particles.forEach((p, i) => {
      p.x += p.vx;
      p.y += p.vy;
      if (p.x < 0 || p.x > this.canvas.width) p.vx *= -1;
      if (p.y < 0 || p.y > this.canvas.height) p.vy *= -1;

      this.ctx.beginPath();
      this.ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
      this.ctx.fillStyle = `rgba(99, 102, 241, ${p.opacity})`;
      this.ctx.fill();

      // Draw connections
      for (let j = i + 1; j < this.particles.length; j++) {
        const p2 = this.particles[j];
        const dist = Math.hypot(p.x - p2.x, p.y - p2.y);
        if (dist < this.connectionDistance) {
          this.ctx.beginPath();
          this.ctx.moveTo(p.x, p.y);
          this.ctx.lineTo(p2.x, p2.y);
          this.ctx.strokeStyle = `rgba(99, 102, 241, ${0.15 * (1 - dist / this.connectionDistance)})`;
          this.ctx.stroke();
        }
      }
    });
    requestAnimationFrame(() => this.animate());
  }
}

// Initialize
document.addEventListener('DOMContentLoaded', () => {
  new ParticleSystem('particle-canvas');
});
```

## Counter Animation (JavaScript)

```javascript
function animateCounters() {
  const counters = document.querySelectorAll('[data-counter]');
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const el = entry.target;
        const target = parseInt(el.getAttribute('data-counter'));
        const suffix = el.textContent.replace(/[0-9]/g, '');
        let current = 0;
        const increment = target / 60;
        const timer = setInterval(() => {
          current += increment;
          if (current >= target) {
            current = target;
            clearInterval(timer);
          }
          el.textContent = Math.floor(current) + suffix;
        }, 30);
        observer.unobserve(el);
      }
    });
  }, { threshold: 0.5 });

  counters.forEach(counter => observer.observe(counter));
}

document.addEventListener('DOMContentLoaded', animateCounters);
```

## Best Practices
- **Keep the heading under 8-10 words** — concise = powerful.
- **Use only 1-2 CTA buttons** — too many choices paralyze visitors.
- **Optimize images** — use WebP and lazy loading for any hero images.
- **Test on mobile** — the hero must look equally stunning on all devices.
- **Performance** — use `will-change: transform` on animated elements, and `requestAnimationFrame` for canvas animations.
