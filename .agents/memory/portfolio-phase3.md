---
name: Phase 3 Architecture
description: All Phase 3 features and where they live
---

## New files created in Phase 3
- `src/data/knowledge.ts` — AI knowledge base + matchQuery() + suggestedQuestions
- `src/context/SettingsContext.tsx` — reducedMotion, particleDensity, showParticles (localStorage)
- `src/components/ai/AIAssistant.tsx` — floating chatbot, no external APIs, keyword matching
- `src/components/terminal/Terminal.tsx` — developer terminal, arrow-key history, tab completion
- `src/components/background/NeuralBackground.tsx` — replaces ParticleBackground, neural nodes + mouse repulsion
- `src/components/ui/LoadingScreen.tsx` — 2s initial loader with progress bar
- `src/components/ui/SettingsDrawer.tsx` — slide-in settings panel (reducedMotion, particles, density)
- `src/components/ui/GlobalSearch.tsx` — Cmd+K search across all content
- `public/sitemap.xml` — SEO sitemap
- `public/robots.txt` — updated with sitemap URL

## Wiring
- `App.tsx` wraps with `<SettingsProvider>` and shows `<LoadingScreen>` before routing
- `Home.tsx` uses `<NeuralBackground>` (not ParticleBackground), plus all 4 floating UI components
- `index.html` — full SEO: OG tags, Twitter Cards, JSON-LD structured data, JetBrains Mono font

## SettingsContext
- Reads/writes `localStorage` key `kt-settings`
- Adds `reduced-motion` class to `<html>` when enabled
- `NeuralBackground` re-initializes on `particleDensity` change
