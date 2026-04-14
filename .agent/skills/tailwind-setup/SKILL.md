---
name: Tailwind CSS Setup & Configuration
description: How to set up and configure Tailwind CSS v4 via CDN for the AI consultancy website with custom theme, dark mode, and responsive design tokens.
---

# Tailwind CSS Setup & Configuration

## Overview
This skill covers setting up Tailwind CSS v4 using the CDN approach for rapid development, with a custom theme tailored to an AI consultancy brand.

## CDN Setup (Quick Start)

Add the following to the `<head>` of every HTML page:

```html
<script src="https://cdn.tailwindcss.com"></script>
<script>
  tailwind.config = {
    darkMode: 'class',
    theme: {
      extend: {
        colors: {
          primary: {
            50: '#eef2ff',
            100: '#e0e7ff',
            200: '#c7d2fe',
            300: '#a5b4fc',
            400: '#818cf8',
            500: '#6366f1',
            600: '#4f46e5',
            700: '#4338ca',
            800: '#3730a3',
            900: '#312e81',
            950: '#1e1b4e',
          },
          accent: {
            50: '#f0fdfa',
            100: '#ccfbf1',
            200: '#99f6e4',
            300: '#5eead4',
            400: '#2dd4bf',
            500: '#14b8a6',
            600: '#0d9488',
            700: '#0f766e',
            800: '#115e59',
            900: '#134e4a',
          },
          dark: {
            50: '#f8fafc',
            100: '#f1f5f9',
            200: '#e2e8f0',
            300: '#cbd5e1',
            400: '#94a3b8',
            500: '#64748b',
            600: '#475569',
            700: '#334155',
            800: '#1e293b',
            900: '#0f172a',
            950: '#020617',
          },
        },
        fontFamily: {
          sans: ['Inter', 'system-ui', 'sans-serif'],
          display: ['Outfit', 'system-ui', 'sans-serif'],
          mono: ['JetBrains Mono', 'monospace'],
        },
        animation: {
          'fade-in': 'fadeIn 0.6s ease-out forwards',
          'slide-up': 'slideUp 0.6s ease-out forwards',
          'slide-down': 'slideDown 0.5s ease-out forwards',
          'scale-in': 'scaleIn 0.5s ease-out forwards',
          'float': 'float 6s ease-in-out infinite',
          'pulse-glow': 'pulseGlow 2s ease-in-out infinite',
          'gradient-shift': 'gradientShift 8s ease infinite',
        },
        keyframes: {
          fadeIn: {
            '0%': { opacity: '0' },
            '100%': { opacity: '1' },
          },
          slideUp: {
            '0%': { opacity: '0', transform: 'translateY(30px)' },
            '100%': { opacity: '1', transform: 'translateY(0)' },
          },
          slideDown: {
            '0%': { opacity: '0', transform: 'translateY(-20px)' },
            '100%': { opacity: '1', transform: 'translateY(0)' },
          },
          scaleIn: {
            '0%': { opacity: '0', transform: 'scale(0.9)' },
            '100%': { opacity: '1', transform: 'scale(1)' },
          },
          float: {
            '0%, 100%': { transform: 'translateY(0px)' },
            '50%': { transform: 'translateY(-20px)' },
          },
          pulseGlow: {
            '0%, 100%': { boxShadow: '0 0 20px rgba(99, 102, 241, 0.3)' },
            '50%': { boxShadow: '0 0 40px rgba(99, 102, 241, 0.6)' },
          },
          gradientShift: {
            '0%': { backgroundPosition: '0% 50%' },
            '50%': { backgroundPosition: '100% 50%' },
            '100%': { backgroundPosition: '0% 50%' },
          },
        },
        backgroundImage: {
          'gradient-radial': 'radial-gradient(var(--tw-gradient-stops))',
          'hero-pattern': 'linear-gradient(135deg, #1e1b4e 0%, #0f172a 50%, #134e4a 100%)',
        },
      },
    },
  }
</script>
```

## Google Fonts Setup

Add this before the Tailwind script:

```html
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800;900&family=Outfit:wght@300;400;500;600;700;800;900&family=JetBrains+Mono:wght@400;500;600&display=swap" rel="stylesheet">
```

## Custom CSS Layer (add after Tailwind CDN)

```html
<style type="text/tailwindcss">
  @layer base {
    body {
      @apply font-sans antialiased bg-dark-950 text-dark-200;
    }
    h1, h2, h3, h4, h5, h6 {
      @apply font-display;
    }
  }

  @layer utilities {
    .text-gradient {
      @apply bg-clip-text text-transparent bg-gradient-to-r from-primary-400 via-accent-400 to-primary-400;
      background-size: 200% 200%;
    }
    .glass {
      @apply bg-white/5 backdrop-blur-xl border border-white/10;
    }
    .glass-strong {
      @apply bg-white/10 backdrop-blur-2xl border border-white/20;
    }
    .glow-primary {
      box-shadow: 0 0 30px rgba(99, 102, 241, 0.3), 0 0 60px rgba(99, 102, 241, 0.1);
    }
    .glow-accent {
      box-shadow: 0 0 30px rgba(20, 184, 166, 0.3), 0 0 60px rgba(20, 184, 166, 0.1);
    }
  }
</style>
```

## Responsive Breakpoints (Tailwind Defaults)
- `sm`: 640px
- `md`: 768px
- `lg`: 1024px
- `xl`: 1280px
- `2xl`: 1536px

## Best Practices
1. **Mobile-first**: Always design for mobile first, then add responsive classes.
2. **Dark theme by default**: Use the dark color palette as the base — AI websites look best in dark mode.
3. **Consistent spacing**: Use Tailwind spacing scale (4, 6, 8, 12, 16, 20, 24).
4. **Max-width containers**: Use `max-w-7xl mx-auto px-4 sm:px-6 lg:px-8` for content sections.
5. **Glassmorphism**: Use `.glass` class for card backgrounds to create a modern, layered look.
