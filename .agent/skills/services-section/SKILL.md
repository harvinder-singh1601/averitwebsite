---
name: Services Section Design
description: How to design the services/offerings section for the AI consultancy website with animated cards, icons, hover effects, and a professional grid layout.
---

# Services Section Design

## Overview
The services section showcases the AI consultancy's core offerings. Each service should be presented as a visually rich card with an icon, title, description, and a list of key features.

## Recommended Services for AI Consultancy

1. **AI Strategy & Consulting** — Roadmaps, AI readiness assessments, technology selection
2. **Machine Learning Solutions** — Custom ML models, predictive analytics, recommendation engines
3. **Natural Language Processing** — Chatbots, sentiment analysis, document processing
4. **Computer Vision** — Object detection, image recognition, video analytics
5. **Data Engineering & Analytics** — Data pipelines, ETL, business intelligence dashboards
6. **AI Integration & Deployment** — MLOps, API integration, cloud-native AI deployment

## Section Structure

```html
<section id="services" class="py-24 sm:py-32 relative">
  <!-- Background decoration -->
  <div class="absolute inset-0 bg-gradient-to-b from-dark-950 via-dark-900/50 to-dark-950"></div>

  <div class="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
    <!-- Section Header -->
    <div class="text-center max-w-3xl mx-auto mb-20">
      <span class="inline-block px-4 py-1.5 text-xs font-semibold tracking-wider text-primary-400 uppercase bg-primary-500/10 rounded-full mb-4">Our Services</span>
      <h2 class="font-display text-4xl sm:text-5xl font-bold text-white mb-6">
        End-to-End <span class="text-gradient">AI Solutions</span>
      </h2>
      <p class="text-lg text-dark-400">
        From strategy to deployment, we provide comprehensive AI services that transform how businesses operate and compete.
      </p>
    </div>

    <!-- Services Grid -->
    <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
      <!-- Service Card Template -->
      <div class="group relative p-8 rounded-2xl glass hover:bg-white/10 transition-all duration-500 hover:-translate-y-2 hover:shadow-2xl hover:shadow-primary-500/10">
        <!-- Icon -->
        <div class="w-14 h-14 bg-gradient-to-br from-primary-500 to-primary-700 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
          <svg class="w-7 h-7 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z"/>
          </svg>
        </div>

        <!-- Content -->
        <h3 class="font-display text-xl font-bold text-white mb-3 group-hover:text-primary-300 transition-colors">
          AI Strategy & Consulting
        </h3>
        <p class="text-dark-400 mb-6 leading-relaxed">
          We develop comprehensive AI roadmaps aligned with your business objectives, ensuring maximum ROI from your AI investments.
        </p>

        <!-- Feature Tags -->
        <div class="flex flex-wrap gap-2">
          <span class="px-3 py-1 text-xs font-medium text-primary-300 bg-primary-500/10 rounded-full">Roadmapping</span>
          <span class="px-3 py-1 text-xs font-medium text-primary-300 bg-primary-500/10 rounded-full">Assessment</span>
          <span class="px-3 py-1 text-xs font-medium text-primary-300 bg-primary-500/10 rounded-full">Tech Selection</span>
        </div>

        <!-- Hover arrow -->
        <div class="absolute top-8 right-8 opacity-0 group-hover:opacity-100 transition-all duration-300 transform translate-x-2 group-hover:translate-x-0">
          <svg class="w-6 h-6 text-primary-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 8l4 4m0 0l-4 4m4-4H3"/>
          </svg>
        </div>
      </div>
      <!-- Repeat for each service... -->
    </div>
  </div>
</section>
```

## Icon Choices (Heroicons / SVG)
- AI Strategy → Lightbulb icon
- Machine Learning → CPU / chip icon
- NLP → Chat bubble / document icon
- Computer Vision → Eye / camera icon
- Data Engineering → Database / chart icon
- AI Deployment → Rocket / cloud icon

## Scroll-Triggered Staggered Animation

```javascript
function initStaggeredCards() {
  const cards = document.querySelectorAll('#services .group');

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry, index) => {
      if (entry.isIntersecting) {
        setTimeout(() => {
          entry.target.classList.add('animate-slide-up');
          entry.target.style.opacity = '1';
        }, index * 100);
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1 });

  cards.forEach(card => {
    card.style.opacity = '0';
    observer.observe(card);
  });
}

document.addEventListener('DOMContentLoaded', initStaggeredCards);
```

## Best Practices
1. **3-column grid on desktop**, 2 on tablet, 1 on mobile — responsive by default.
2. **Hover effects**: Combine translation (`-translate-y-2`), background change, and shadow for depth.
3. **Feature tags**: Small pill-shaped tags make services scannable at a glance.
4. **Consistent iconography**: Use the same icon style (line icons, same stroke width) across all cards.
5. **Staggered reveal**: Cards animate in one-by-one as user scrolls — feels dynamic and premium.
6. **Keep it to 6 services**: Any more overwhelms visitors. Group sub-services under main categories.
