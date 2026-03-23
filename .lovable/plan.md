

## Fix Flexionics Deck: Real Content + Add Images

### The Problem

Almost every slide has **invented content** that doesn't match the actual PDF. Here's a summary of what's wrong:

| Slide | Current (Invented) | Real (From PDF) |
|-------|-------------------|-----------------|
| 1 - Cover | "Turning Idle Power Into Grid Revenue", "Berlin June 2025" | "Transforming compute infrastructure into high-value grid flexibility." No location. |
| 2 - Problem | Invented stats: "€1.2B wasted", "87% static" | Real bullets about grid instability, wind strain, battery limits. "42.5% Renewable Energy Target by 2030" (not "curtailed") |
| 3 - Solutions | Short invented taglines | Detailed bullet points per solution with "FOR [audience]" labels |
| 4 - Proof | Invented per-site stats (8,200 activations, €3.8M, 99.97%) | No per-site stats. Origin story (Bitcoin mining 2018, pivot 2020). Execution bullets. |
| 5 - Traction | Wrong metrics, euros instead of dollars, invented "CO2 Avoided" | >$6M, 58%, 229.5 GWh, 26.6 GWh, 11,245 mFRR activations, $712k peak month |
| 6 - Business Model | Invented "65% / 55% gross margins", "Grid Services / Heat Sales" | Compute Revenue + Ancillary Services vs FaaS/Wind/AI Licensing. Unit economics: ~$450k/MW, ~$310k/MW, ~18mo payback, >50% IRR |
| 7 - Team | **Completely fake names** (Philip Holmberg, Erik Lindstrom...) | Bipin Patel (CEO), Amy Shuai (CFO), CTO pending, Giridhar Gandi, Umang Thakkar. Ground: Joel Roden, Craig Taylor, Oskar Tullberg, Vedran Klaic |
| 8 - Ask | "€10M Series A", invented % allocations | "$10M Convertible Preferred Equity", "14 MW to 46 MW", 5 specific use-of-funds items (no percentages) |
| 9 - Join Us | Invented contact details | "Help us build the energy company of the future" tagline |

### Plan

**Step 1: Rewrite all 9 slide components** with exact content from the PDF -- no invented details, no made-up stats, no fake names.

**Step 2: Add background images** to slides that currently lack them (Slides 2, 3, 4, 5, 6, 7, 8). Use the existing generated images (hero-datacenter-dusk, grid-infrastructure, wind-farm-golden, battery-storage, server-room-blue) as subtle dark overlays to maintain the cinematic look while keeping text readable.

**Step 3: Generate 1-2 additional images** if needed (e.g., a team/office shot, AI/automation visual).

### Slide-by-Slide Content (Exact from PDF)

**Slide 1 - Cover**
- Logo top-left, hero image right half
- Headline: "Transforming compute infrastructure into high-value grid flexibility."

**Slide 2 - The Flexibility Gap**
- Super-label: "THE LANDSCAPE"
- Floating stat: "42.5% Renewable Energy Target by 2030" (source: EU RED III)
- 3 cards with real bullet points:
  - "The Grid Is Unstable" (WHO FEELS IT: Grid Operators & TSOs) -- 3 bullets
  - "Wind Industry Is Being Strained" (WHO FEELS IT: Wind Farm Operators) -- 2 bullets
  - "Batteries Solve Only Part of the Problem" (WHO FEELS IT: Asset Owners & Investors) -- 3 bullets
- Background: grid-infrastructure.jpg with dark overlay

**Slide 3 - Our Response: Three Solutions**
- Subline: "All three powered by our proprietary AI powered technology."
- 3 solution cards with full bullet points (FaaS, Wind+Heating, AI Automation)
- Each has audience label and 3-4 real bullets
- Background: server-room-blue.jpg with heavy overlay

**Slide 4 - The Proof**
- Headline: "Before we offer it to others -- we prove the core technology on ourselves."
- 2 site cards: Boden SE1 12MW (FCR-D, mFRR) / Utansjo SE2 2MW (mFRR, FFR), both LIVE
- Origin bullet (Bitcoin mining 2018, pivot 2020)
- Execution bullets (5-6x revenue increase, Edge Controller, Cloud Fleet Manager)
- Background: hero-datacenter-dusk.jpg

**Slide 5 - Traction**
- Headline: "Last 10 months. Real activations. Real revenue."
- 6 metric cards: >$6M Total Revenue, 58% Ancillary Services Share, 229.5 GWh Grid Capacity Committed, 26.6 GWh Real Energy Activation Deliveries, 11,245 mFRR Activations (SE1), $712k Peak Mth Ancillary Rev (June 2025)

**Slide 6 - Business Model**
- Headline: "We earn dual revenue on our assets. And we're opening that to others."
- Left card: Current Revenue (Compute Revenue + Ancillary: Capacity SVK + Energy)
- Right card: Upcoming Client Revenue 2026 (FaaS Service Fee, Wind Farm Partnership, AI Automation Licensing)
- Quote banner: "The AI powered technology business multiplies our revenue without proportional CapEx."
- Unit economics row: ~$450k/MW install, ~$310k/MW annual, ~18 months payback, >50% IRR

**Slide 7 - The Operators**
- Headline: "Who executes this."
- 5 management cards with real credentials:
  - Bipin Patel, CEO & Founder (MSc UPenn, Former CRO HKEX, Deutsche Bank, LCH)
  - Amy Shuai, CFO (ICAEW, 25+ yrs, UBS, Deutsche Bank, RBS)
  - CTO: "Announcement pending" (AI/ML, Quant Finance, Tech Strategy)
  - Giridhar Gandi, Head of Flexibility (MSc KTH, Siemens Energy, Smart Grids, VPP)
  - Umang Thakkar, AI Product & Automation (14+ products, Multi-Agent LLM, Pipeline)
- 4 ground team: Joel Roden (Senior Electrician), Craig Taylor (Team Lead), Oskar Tullberg (Technician), Vedran Klaic (Technician)

**Slide 8 - The Ask**
- "$10M" centered
- "Convertible Preferred Equity"
- "14 MW to 46 MW. One raise. Three times the capacity."
- Use of Funds (no percentages): 5 bullet items exactly as in PDF

**Slide 9 - Join Us**
- Left: Logo
- Right: "Help us build the energy company of the future -- combining physical grid infrastructure with AI-enabled automation and real-world operational expertise." + QR code + "JOIN US"

### Technical Details
- Update all 9 `Slide*.tsx` files with corrected content
- Add background images with dark overlays to slides 2-8 for the cinematic look
- Keep the existing dark theme, navigation, and SlideLayout infrastructure
- No structural changes to Index.tsx or SlideLayout.tsx needed

