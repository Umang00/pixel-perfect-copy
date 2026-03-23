

## Flexionics EcoSummit 2025 — React Slide Deck

Build a full-screen, dark-themed, image-heavy React presentation app inspired by the reference screenshots. Once polished in-browser, it can be exported to PDF.

### Design Direction

Departing from the white-background brand guidelines to match the reference aesthetic:
- **Dark slate/charcoal backgrounds** (`#1a1f2e`, `#0f1419`)
- **Full-bleed photography** via AI-generated images (data centers, wind farms, grid infrastructure, batteries)
- **Minimal text**: bold white headlines, tiny uppercase teal/cyan labels, short phrases only
- **Accent colors**: Teal `#5eead4` for labels, Emerald `#10b981` for LIVE badges, Orange `#f7941d` for energy accents
- **Typography**: Inter font, tight tracking, dramatic scale contrast

### Slide Structure (9 slides)

1. **Cover** — Full-bleed hero image, logo overlay, single headline
2. **Three Structural Problems** — 3 photo cards (Grid, Wind, Batteries) with minimal labels
3. **Our Response** — 3-column layout: FaaS / Wind+Heating / AI Automation, each with background photo and bold tagline
4. **The Proof** — Dark cards for Boden 12MW and Utansjo 2MW with LIVE indicators
5. **Traction** — 6 large KPI numbers on dark cards, 3x2 grid
6. **Business Model** — Dual revenue split view with unit economics bar
7. **Team** — Name + title cards, minimal
8. **The Ask** — $10M centered, use-of-funds list
9. **Join Us** — Logo + QR code

### Technical Approach

1. **Create `src/components/SlideLayout.tsx`** — Full-viewport wrapper with keyboard navigation (arrow keys), slide counter
2. **Create `src/components/slides/Slide1.tsx` through `Slide9.tsx`** — Individual slide components
3. **Create `src/pages/Index.tsx`** — Presentation controller with state for current slide
4. **Generate hero images** using Nano banana (Gemini) for: cover hero, grid infrastructure, wind turbines, battery farm, data center interior, wind+heating
5. **Copy SVG assets** (logo, QR) into `src/assets/`
6. **Add Inter font** via Google Fonts in `index.html`

### Image Generation Plan

Use AI image generation to create 4-5 cinematic, photorealistic images:
- Nordic data center with wind turbines at dusk
- Power grid/transmission towers (dramatic angle)
- Wind farm on mountain ridge (golden hour)
- Battery storage facility (aerial)
- Data center server room (blue-lit)

### Navigation

- Arrow keys / click to advance
- Dot indicators at bottom
- Fullscreen button
- Smooth transitions between slides

