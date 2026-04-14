---
name: Scroll Animations & Intersection Observer
description: How to implement smooth scroll-triggered animations using Intersection Observer API — fade-ins, slide-ups, staggered reveals, parallax, and scroll progress indicators.
---

# Scroll Animations & Intersection Observer

## Overview
Scroll-driven animations make the website feel alive and premium. This skill uses the Intersection Observer API for performant, buttery-smooth animations triggered when elements enter the viewport.

## Universal Scroll Animation System

### HTML: Data Attributes

Add `data-animate` attributes to any element you want to animate:

```html
<div data-animate="fade-up">Content fades up</div>
<div data-animate="fade-left">Content slides from left</div>
<div data-animate="fade-right">Content slides from right</div>
<div data-animate="scale-in">Content scales in</div>
<div data-animate="fade-in">Simple fade in</div>
<div data-animate="fade-up" data-delay="200">Delayed by 200ms</div>
<div data-animate="fade-up" data-stagger="100">Each child staggers by 100ms</div>
```

### CSS: Animation Classes

```css
/* Initial hidden state */
[data-animate] {
  opacity: 0;
  transition: all 0.8s cubic-bezier(0.16, 1, 0.3, 1);
}

[data-animate="fade-up"] {
  transform: translateY(40px);
}

[data-animate="fade-down"] {
  transform: translateY(-40px);
}

[data-animate="fade-left"] {
  transform: translateX(-40px);
}

[data-animate="fade-right"] {
  transform: translateX(40px);
}

[data-animate="scale-in"] {
  transform: scale(0.9);
}

/* Animated (visible) state */
[data-animate].is-visible {
  opacity: 1;
  transform: translate(0) scale(1);
}
```

### JavaScript: Observer System

```javascript
class ScrollAnimator {
  constructor(options = {}) {
    this.threshold = options.threshold || 0.1;
    this.rootMargin = options.rootMargin || '0px 0px -50px 0px';
    this.init();
  }

  init() {
    const elements = document.querySelectorAll('[data-animate]');

    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const el = entry.target;
          const delay = el.dataset.delay || 0;
          const stagger = el.dataset.stagger;

          if (stagger) {
            // Stagger children
            const children = el.children;
            Array.from(children).forEach((child, i) => {
              child.style.opacity = '0';
              child.style.transform = 'translateY(30px)';
              child.style.transition = 'all 0.6s cubic-bezier(0.16, 1, 0.3, 1)';
              setTimeout(() => {
                child.style.opacity = '1';
                child.style.transform = 'none';
              }, i * parseInt(stagger));
            });
          } else {
            setTimeout(() => {
              el.classList.add('is-visible');
            }, parseInt(delay));
          }

          observer.unobserve(el);
        }
      });
    }, {
      threshold: this.threshold,
      rootMargin: this.rootMargin,
    });

    elements.forEach(el => observer.observe(el));
  }
}

document.addEventListener('DOMContentLoaded', () => new ScrollAnimator());
```

## Scroll Progress Indicator

```html
<div id="scroll-progress" class="fixed top-0 left-0 h-1 bg-gradient-to-r from-primary-500 to-accent-500 z-[60] transition-all duration-100" style="width: 0%"></div>
```

```javascript
function initScrollProgress() {
  const progressBar = document.getElementById('scroll-progress');
  window.addEventListener('scroll', () => {
    const scrollTop = window.scrollY;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const progress = (scrollTop / docHeight) * 100;
    progressBar.style.width = `${progress}%`;
  });
}

document.addEventListener('DOMContentLoaded', initScrollProgress);
```

## Parallax Effect

```javascript
function initParallax() {
  const parallaxElements = document.querySelectorAll('[data-parallax]');

  window.addEventListener('scroll', () => {
    const scrollY = window.scrollY;

    parallaxElements.forEach(el => {
      const speed = parseFloat(el.dataset.parallax) || 0.5;
      const rect = el.getBoundingClientRect();
      const offset = (rect.top + scrollY - window.innerHeight / 2) * speed;
      el.style.transform = `translateY(${offset}px)`;
    });
  });
}
```

Usage:
```html
<div data-parallax="0.3">Moves slowly</div>
<div data-parallax="-0.2">Moves in reverse direction</div>
```

## Smooth Scroll for Anchor Links

```javascript
function initSmoothScroll() {
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', (e) => {
      e.preventDefault();
      const targetId = anchor.getAttribute('href');
      const target = document.querySelector(targetId);
      if (target) {
        const headerOffset = 80; // Account for fixed header
        const elementPosition = target.getBoundingClientRect().top + window.scrollY;
        window.scrollTo({
          top: elementPosition - headerOffset,
          behavior: 'smooth',
        });
      }
    });
  });
}
```

## Best Practices
1. **Use `will-change: transform`** sparingly on frequently animated elements.
2. **Unobserve after triggering**: Each element should animate only once (unless designed to repeat).
3. **Root margin**: Use negative bottom margin (`-50px`) so animations trigger slightly before element is fully visible.
4. **Cubic-bezier easing**: `cubic-bezier(0.16, 1, 0.3, 1)` gives a natural, spring-like feel.
5. **Keep animations subtle**: 30-40px movement max. Over-animation looks cheap.
6. **Performance**: Avoid layout-triggering properties (width, height, top, left). Stick to `transform` and `opacity`.
7. **Respect `prefers-reduced-motion`**: Add `@media (prefers-reduced-motion: reduce)` to disable animations for users who prefer it.

```css
@media (prefers-reduced-motion: reduce) {
  [data-animate] {
    opacity: 1 !important;
    transform: none !important;
    transition: none !important;
  }
}
```
