# Portfolio Website Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Create a premium, highly-interactive portfolio website with a subtle aesthetic, smooth scrolling, and advanced animations using the user's provided resume and photo.

**Architecture:** Vite + React single-page application. Global providers for Lenis (smooth scroll) and Motion (animations). Component-based architecture with separated sections (Hero, About, Contact) wrapped by a global layout that handles custom cursor and preloader.

**Tech Stack:** React, Tailwind CSS v4, Motion (`motion`), Lenis (`@studio-freight/lenis`), Lucide React.

## User Review Required

> [!IMPORTANT]
> **Design Choices:** I have chosen a refined, sophisticated "Dark Mode" aesthetic (subtle off-black backgrounds `#0A0A0A` with muted cream text `#F5F5F0`). For typography, I propose **Syne** (for bold, distinctive display headers) and **DM Sans** (for highly readable, elegant body text) to avoid generic AI fonts and ensure a premium feel. 
> 
> Let me know if you approve of these font choices and the overall dark minimalist aesthetic, or if you prefer a light theme.

## Open Questions

> [!CAUTION]
> 1. Should the preloader be a text-based reveal, a percentage counter, or a logo animation? (I will default to a percentage counter with a smooth upward reveal if not specified).
> 2. Do you have any specific projects you want to add, or should we just focus on Hero, About (Resume + Photo), and Contact for now?

---

### Task 1: Setup Dependencies and Configuration

**Files:**
- Modify: `c:/Users/sakir/OneDrive/Desktop/data/Portfolio/index.html`
- Modify: `c:/Users/sakir/OneDrive/Desktop/data/Portfolio/src/index.css`

- [ ] **Step 1: Install required packages**
```bash
npm install motion @studio-freight/lenis lucide-react clsx tailwind-merge
```
Expected: PASS

- [ ] **Step 2: Add Font Links to index.html**
Modify `index.html` to include Google Fonts (Syne and DM Sans).
```html
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=DM+Sans:ital,opsz,wght@0,9..40,100..1000;1,9..40,100..1000&family=Syne:wght@400..800&display=swap" rel="stylesheet">
```

- [ ] **Step 3: Define Tailwind CSS Variables and Base Styles**
Modify `src/index.css` to define the subtle color palette and set default font families using Tailwind v4 `@theme` directives.
```css
@import "tailwindcss";

@theme {
  --color-bg-primary: #0a0a0a;
  --color-text-primary: #f5f5f0;
  --color-text-muted: #888888;
  --color-accent: #d4af37;
  --font-display: "Syne", sans-serif;
  --font-body: "DM Sans", sans-serif;
}

@layer base {
  body {
    @apply bg-bg-primary text-text-primary font-body antialiased selection:bg-accent selection:text-bg-primary overflow-x-hidden;
    cursor: none; /* For custom cursor */
  }
  h1, h2, h3, h4, h5, h6 {
    @apply font-display tracking-tight;
  }
}
```

---

### Task 2: Core Global Components (Lenis Scroll, Custom Cursor, Preloader)

**Files:**
- Create: `c:/Users/sakir/OneDrive/Desktop/data/Portfolio/src/components/SmoothScroll.jsx`
- Create: `c:/Users/sakir/OneDrive/Desktop/data/Portfolio/src/components/CustomCursor.jsx`
- Create: `c:/Users/sakir/OneDrive/Desktop/data/Portfolio/src/components/Preloader.jsx`

- [ ] **Step 1: Implement SmoothScroll**
Create a wrapper component using `@studio-freight/lenis` that initializes smooth scrolling on mount.

- [ ] **Step 2: Implement CustomCursor**
Create a component that tracks mouse position and uses `motion.div` to create a smooth, lagging trailing cursor effect with hover states.

- [ ] **Step 3: Implement Preloader**
Create a sick full-screen preloader that counts to 100%, then slides up smoothly to reveal the website using `motion.div`.

---

### Task 3: Building Sections

**Files:**
- Create: `c:/Users/sakir/OneDrive/Desktop/data/Portfolio/src/components/Hero.jsx`
- Create: `c:/Users/sakir/OneDrive/Desktop/data/Portfolio/src/components/About.jsx`
- Create: `c:/Users/sakir/OneDrive/Desktop/data/Portfolio/src/components/Contact.jsx`

- [ ] **Step 1: Implement Hero Section**
Create a full-height landing section with staggered text reveals using `motion`. Include a magnetic button interaction.

- [ ] **Step 2: Implement About Section**
Create a section that displays the user's photo (`WhatsApp Image 2026-05-08 at 10.42.16 PM.jpeg`) with a subtle parallax effect on scroll, and a sleek button to download the resume (`Muhammed_Shaikh_SEO_Resume_Full.pdf`).

- [ ] **Step 3: Implement Contact Section**
Create a minimalist footer/contact section with large typography and hover interactions on links.

---

### Task 4: Assembly & Final Polish

**Files:**
- Modify: `c:/Users/sakir/OneDrive/Desktop/data/Portfolio/src/App.jsx`

- [ ] **Step 1: Assemble the App**
Integrate `Preloader`, `CustomCursor`, `SmoothScroll`, `Hero`, `About`, and `Contact` into `App.jsx`. Manage the loading state so that the main content is only revealed after the preloader finishes.

- [ ] **Step 2: Start Dev Server to Verify**
Run `npm run dev` to ensure everything compiles and visually inspect the design and animations in the browser.

## Verification Plan

### Automated Tests
- Build test: `npm run build` to verify there are no compilation errors.
- Linter: `npm run lint` to check for React best practices.

### Manual Verification
- Verify that scrolling is smooth and frictionless.
- Check that the custom cursor accurately follows the mouse and reacts to clickable elements.
- Ensure the preloader functions smoothly without jank.
- Validate the aesthetic against the "frontend-design" guidelines: checking font rendering, color contrast, and spacing.
