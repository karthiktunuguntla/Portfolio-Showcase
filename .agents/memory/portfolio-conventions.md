---
name: Portfolio Stack & Conventions
description: Key conventions for Karthik's portfolio — what works and what doesn't
---

## Critical: SiLinkedin doesn't exist
`SiLinkedin` from `react-icons/si` does NOT exist in the installed version. Always use `Linkedin` from `lucide-react`. `SiGithub` from `react-icons/si` is fine.

**Why:** React-icons v5 dropped SiLinkedin. Bug caused production break.

## Design tokens (index.css)
- Background: `#050816` (hsl 230 76% 5%)
- Primary: Electric Blue `#3B82F6` (hsl 217 91% 60%)
- Secondary: Purple `#8B5CF6` (hsl 263 70% 64%)
- Muted: `#94A3B8`
- Utilities: `.glass`, `.glow-blue`, `.glow-purple`, `.gradient-text`

## Fonts
- Headings: Space Grotesk (`font-heading`)
- Body: Inter (`font-sans`)  
- Terminal/Mono: JetBrains Mono (added in Phase 3)

## Workflow name
`artifacts/portfolio: web` — restart with this exact name.

## Component locations
- Sections: `src/components/sections/`
- Animations: `src/components/animations/AnimatedSection.tsx`
- Dialog: `src/components/ui/dialog` (for project modals)
- Toast: `src/hooks/use-toast`
