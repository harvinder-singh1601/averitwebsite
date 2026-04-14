---
name: Navigation & Header Design
description: How to build a premium, responsive navigation header with glassmorphism, scroll effects, mobile drawer menu, and active link highlighting for the AI consultancy website.
---

# Navigation & Header Design

## Overview
The navigation header is the backbone of the website. It must look premium, adapt beautifully to all screen sizes, and provide smooth interactions like scroll-triggered transparency changes and a sleek mobile menu.

## Desktop Header Structure

```html
<header id="main-header" class="fixed top-0 left-0 right-0 z-50 transition-all duration-500">
  <nav class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
    <div class="flex items-center justify-between h-20">
      <!-- Logo -->
      <a href="/" class="flex items-center gap-3 group">
        <div class="w-10 h-10 bg-gradient-to-br from-primary-500 to-accent-500 rounded-xl flex items-center justify-center transition-transform group-hover:scale-110">
          <svg class="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"/>
          </svg>
        </div>
        <span class="font-display text-xl font-bold text-white">Averit<span class="text-primary-400">.ai</span></span>
      </a>

      <!-- Desktop Nav Links -->
      <div class="hidden lg:flex items-center gap-1">
        <a href="#services" class="nav-link px-4 py-2 text-dark-300 hover:text-white rounded-lg hover:bg-white/5 transition-all duration-300 text-sm font-medium">Services</a>
        <a href="#solutions" class="nav-link px-4 py-2 text-dark-300 hover:text-white rounded-lg hover:bg-white/5 transition-all duration-300 text-sm font-medium">Solutions</a>
        <a href="#case-studies" class="nav-link px-4 py-2 text-dark-300 hover:text-white rounded-lg hover:bg-white/5 transition-all duration-300 text-sm font-medium">Case Studies</a>
        <a href="#about" class="nav-link px-4 py-2 text-dark-300 hover:text-white rounded-lg hover:bg-white/5 transition-all duration-300 text-sm font-medium">About</a>
        <a href="#blog" class="nav-link px-4 py-2 text-dark-300 hover:text-white rounded-lg hover:bg-white/5 transition-all duration-300 text-sm font-medium">Insights</a>
      </div>

      <!-- CTA + Mobile Toggle -->
      <div class="flex items-center gap-4">
        <a href="#contact" class="hidden sm:inline-flex px-5 py-2.5 bg-primary-600 hover:bg-primary-500 text-white text-sm font-semibold rounded-xl transition-all duration-300 hover:scale-105 glow-primary">
          Book a Call
        </a>
        <button id="mobile-menu-toggle" class="lg:hidden p-2 text-dark-300 hover:text-white transition-colors" aria-label="Toggle menu">
          <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path id="menu-icon-open" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 6h16M4 12h16M4 18h16"/>
            <path id="menu-icon-close" class="hidden" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"/>
          </svg>
        </button>
      </div>
    </div>
  </nav>

  <!-- Mobile Menu Drawer -->
  <div id="mobile-menu" class="lg:hidden hidden">
    <div class="glass-strong mx-4 mb-4 rounded-2xl p-6 space-y-2">
      <a href="#services" class="block px-4 py-3 text-dark-200 hover:text-white hover:bg-white/5 rounded-xl transition-all duration-300 font-medium">Services</a>
      <a href="#solutions" class="block px-4 py-3 text-dark-200 hover:text-white hover:bg-white/5 rounded-xl transition-all duration-300 font-medium">Solutions</a>
      <a href="#case-studies" class="block px-4 py-3 text-dark-200 hover:text-white hover:bg-white/5 rounded-xl transition-all duration-300 font-medium">Case Studies</a>
      <a href="#about" class="block px-4 py-3 text-dark-200 hover:text-white hover:bg-white/5 rounded-xl transition-all duration-300 font-medium">About</a>
      <a href="#blog" class="block px-4 py-3 text-dark-200 hover:text-white hover:bg-white/5 rounded-xl transition-all duration-300 font-medium">Insights</a>
      <div class="pt-4 border-t border-white/10">
        <a href="#contact" class="block w-full px-4 py-3 bg-primary-600 hover:bg-primary-500 text-white text-center font-semibold rounded-xl transition-all duration-300">
          Book a Call
        </a>
      </div>
    </div>
  </div>
</header>
```

## Scroll Effect (JavaScript)

```javascript
function initHeaderScroll() {
  const header = document.getElementById('main-header');
  let lastScroll = 0;

  window.addEventListener('scroll', () => {
    const currentScroll = window.scrollY;

    if (currentScroll > 80) {
      header.classList.add('glass', 'shadow-2xl', 'shadow-dark-950/50');
    } else {
      header.classList.remove('glass', 'shadow-2xl', 'shadow-dark-950/50');
    }

    // Auto-hide on scroll down, show on scroll up
    if (currentScroll > lastScroll && currentScroll > 200) {
      header.style.transform = 'translateY(-100%)';
    } else {
      header.style.transform = 'translateY(0)';
    }

    lastScroll = currentScroll;
  });
}
```

## Mobile Menu Toggle (JavaScript)

```javascript
function initMobileMenu() {
  const toggle = document.getElementById('mobile-menu-toggle');
  const menu = document.getElementById('mobile-menu');
  const iconOpen = document.getElementById('menu-icon-open');
  const iconClose = document.getElementById('menu-icon-close');
  let isOpen = false;

  toggle.addEventListener('click', () => {
    isOpen = !isOpen;
    menu.classList.toggle('hidden');
    iconOpen.classList.toggle('hidden');
    iconClose.classList.toggle('hidden');

    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
  });

  // Close menu when clicking a link
  menu.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
      menu.classList.add('hidden');
      iconOpen.classList.remove('hidden');
      iconClose.classList.add('hidden');
      document.body.style.overflow = '';
      isOpen = false;
    });
  });
}
```

## Active Link Highlighting

```javascript
function initActiveLinks() {
  const sections = document.querySelectorAll('section[id]');
  const navLinks = document.querySelectorAll('.nav-link');

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const id = entry.target.id;
        navLinks.forEach(link => {
          link.classList.remove('text-white', 'bg-white/10');
          link.classList.add('text-dark-300');
          if (link.getAttribute('href') === `#${id}`) {
            link.classList.add('text-white', 'bg-white/10');
            link.classList.remove('text-dark-300');
          }
        });
      }
    });
  }, { rootMargin: '-40% 0px -60% 0px' });

  sections.forEach(section => observer.observe(section));
}
```

## Best Practices
1. **Fixed position**: Nav stays visible while scrolling — essential for long pages.
2. **Auto-hide**: Disappears on scroll down (more content space), reappears on scroll up.
3. **Glassmorphism on scroll**: Transparent at top, becomes glass-like after scrolling.
4. **Mobile-first**: Hamburger menu below `lg` breakpoint with smooth drawer.
5. **Lock body scroll**: When mobile menu is open, prevent background scrolling.
6. **Smooth anchors**: All nav links should use smooth scrolling to sections.
