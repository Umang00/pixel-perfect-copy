

## Slide 8 Redesign — Option C "Split Focus" with 3x2 Grid

### What Changes

Redesign Slide 8 into a split layout:
- **Left side (~40%)**: $10M in massive type, "THE ASK" label, "Convertible Preferred Equity", and the 14→46 MW tagline — stacked vertically, centered
- **Right side (~60%)**: 3x2 grid of 6 image-backed cards, each with a generated image, number, and short title

### 6 Use of Funds (corrected from reference)

1. **Power Infrastructure** — Hardware procurement + installation / potential site acquisition
2. **Grid Certification** — TSO prequalification for new capacity
3. **FaaS Platform Launch** — Commercial launch and first client acquisition
4. **Wind Farm Partnerships** — Behind-the-meter compute deployment for curtailment absorption
5. **District Heating Pilots** — Co-located heat supply, up to 50% cost reduction for Nordic municipalities
6. **Working Capital** — Buffer for operations and scaling

### Images to Generate

6 small images for each card:
1. Data centre / power infrastructure
2. Electrical grid / certification
3. Cloud platform / SaaS dashboard
4. Wind turbines
5. District heating / municipal pipes
6. Team / office / capital

### Technical

- Rewrite `src/components/slides/Slide8.tsx` with flex split layout
- Generate 6 images as assets
- Each card: image background with gradient overlay, number badge, bold title (2-4 words)
- Keep background image + dark overlay on the slide itself for consistency
- Cards arranged in CSS grid `grid-cols-3 grid-rows-2`

