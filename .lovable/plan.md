

# Slide 4 — "The Proof" Redesign Plan

## Current Issues
- Background image (`hero-datacenter-dusk.jpg`) is reused across Slides 1, 2, and 9
- Font sizes too small for site cards (region, capacity, services, LIVE badge)
- Execution Highlights section is a plain text box with low visual impact
- Content mentions "Bitcoin mining" which should be reframed

## Proposed Layout: "Split Showcase"

```text
┌──────────────────────────────────────────────────────────────┐
│  THE PROOF (label)                                           │
│  Before we offer it to others —                              │
│  we prove the core technology on ourselves.                  │
│                                                              │
│  (subtitle: 2 hybrid data centre sites in Sweden...)         │
│                                                              │
│  ┌─────────────────────────┐  ┌─────────────────────────┐    │
│  │  [BODEN SITE IMAGE]     │  │  [UTANSJO SITE IMAGE]   │    │
│  │  Boden, SE1, Sweden     │  │  Utansjö, SE2, Sweden   │    │
│  │  12 MW    FCR-D, mFRR   │  │  2 MW     mFRR, FFR     │    │
│  │              ● LIVE     │  │              ● LIVE      │    │
│  └─────────────────────────┘  └─────────────────────────┘    │
│                                                              │
│  ● The Origin: Started in 2018; pivoted in 2020 to energy   │
│    markets, developing sophisticated systems...              │
│  ● The Execution: Servers absorb excess generation,          │
│    increasing baseline site revenues by 5-6x                 │
│  ● Proprietary Edge Controller drives sub-second responses   │
│  ● Cloud Fleet Manager + AI Operations Engine scaling to     │
│    fully automate multi-site dispatch                        │
└──────────────────────────────────────────────────────────────┘
```

## What Changes

### 1. New Background Image
Generate a unique dark-toned data centre or Nordic industrial landscape image (different from the sunset one used elsewhere). Something like server racks in a cold Nordic facility or aerial view of a Swedish industrial site.

### 2. Site Cards as Image-Backed Cards
Generate **2 images** — one for each site:
- **Boden**: Nordic data centre facility, cold climate, industrial
- **Utansjö**: Smaller Nordic site, perhaps riverside industrial setting

Each card becomes an image-backed card (like Slides 2/3 pattern) with gradient overlay, showing:
- Site name in large bold text (e.g. `text-5xl`)
- Region + "Sweden" beside it (e.g. `text-2xl`)
- Capacity in accent color, Services in white — both in `text-3xl`+
- LIVE badge with larger text (`text-lg`) and bigger pulse dot

### 3. Updated Content (from reference image)
- **Headline**: "Before we offer it to others — we prove the core technology on ourselves."
- **Subtitle**: "Flexionics operates two hybrid data centre sites in Sweden, serving as the live proving ground for our proprietary operational stack:"
- **Execution bullets** updated to match reference (no Bitcoin mining mention):
  1. The Origin: Started in 2018; pivoted in 2020 to energy markets, developing sophisticated systems powering today's solutions
  2. The Execution: Our servers absorb excess generation the grid cannot take, increasing baseline site revenues by 5 to 6x
  3. Our proprietary Edge Controller drives sub-second responses live today
  4. Our Cloud Fleet Manager and AI Operations Engine are scaling this to fully automate multi-site dispatch

### 4. Execution Highlights as Styled Bullet List
Instead of a boxed section, use accent-colored bullet dots (matching reference image style) directly below the site cards — larger font (`text-2xl`), no enclosing box, more breathing room.

## Images to Generate (3 total)
1. **Background**: Dark Nordic industrial/tech facility (unique to this slide)
2. **Boden site**: Data centre exterior or interior, cold Nordic setting
3. **Utansjö site**: Smaller industrial facility, Nordic landscape

## Technical Details
- Rewrite `src/components/slides/Slide4.tsx`
- Import 3 new generated images from `src/assets/`
- Site cards use the image-card pattern from Slide 2/3 (full-bleed image + gradient overlay + text)
- Bullet points use simple flex layout with accent-colored dot markers, `text-2xl` font
- All font sizes bumped significantly for readability at distance

