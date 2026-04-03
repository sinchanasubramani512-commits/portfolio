# Design System Specification: The Technical Architect

## 1. Overview & Creative North Star
**Creative North Star: "The Neon Laboratory"**

This design system is engineered to move beyond the "template" portfolio. It treats the browser as a high-end IDE—a place of precision, calculation, and depth. We reject the flat, uninspired layouts of traditional resumes in favor of **Intentional Asymmetry** and **Tonal Depth**. By utilizing a "Neon Laboratory" aesthetic, we balance the rigid, mathematical structure of Computer Science (grid overlays, monospace-adjacent headers) with the fluid, organic nature of high-end digital art (glassmorphism, vibrant gradients). 

The goal is to evoke a sense of "Computational Sophistication"—where the user feels they are interacting with a premium piece of software, not just reading a webpage.

---

## 2. Colors
Our palette is anchored in a "Deep Space" environment, using high-contrast vibrants to highlight technical proficiency.

### The Color Palette (Material Convention)
*   **Background / Surface:** `#0e0e0e` (Deep Charcoal)
*   **Primary:** `#b6a0ff` (Electric Purple) | **Primary Dim:** `#7e51ff`
*   **Secondary:** `#00e3fd` (Cyan) | **Secondary Dim:** `#00d4ec`
*   **Tertiary:** `#6e9bff` (Midnight Blue)
*   **Surface Containers:** Range from `#131313` (Low) to `#262626` (Highest)

### The "No-Line" Rule
To maintain a high-end editorial feel, **1px solid borders are prohibited for sectioning.** Boundaries must be defined solely through background color shifts. For example, a project showcase section should transition from `surface` to `surface-container-low` without a stroke line. This creates a seamless, "infinite" canvas feel.

### Surface Hierarchy & Nesting
Treat the UI as a series of physical layers. Use the following logic for nesting:
1.  **Main Page:** `surface` (`#0e0e0e`)
2.  **Section Blocks:** `surface-container-low` (`#131313`)
3.  **Floating Cards/Modules:** `surface-container-high` (`#20201f`)
4.  **Interactive Elements:** `surface-bright` (`#2c2c2c`)

### The "Glass & Gradient" Rule
Floating elements (modals, navigation bars, hover cards) must utilize Glassmorphism. 
*   **Recipe:** Background color at 40-60% opacity + `backdrop-filter: blur(20px)`.
*   **Signature Textures:** Apply a linear gradient from `primary` to `tertiary` at a 135-degree angle for primary CTAs and hero typography masks. This adds "visual soul" and prevents the interface from feeling static.

---

## 3. Typography
We utilize a pairing of **Space Grotesk** (Display/Headlines) and **Inter** (Body/Labels) to bridge the gap between technical "code" aesthetics and professional readability.

*   **Display-LG (3.5rem / Space Grotesk):** Reserved for hero names or massive tech stack acronyms. Use with negative letter-spacing (-0.02em).
*   **Headline-MD (1.75rem / Space Grotesk):** Section titles. Always paired with a `secondary` (Cyan) accent dot or a subtle `outline-variant` grid line.
*   **Body-LG (1rem / Inter):** Main project descriptions. High line-height (1.6) for maximum breathability.
*   **Label-MD (0.75rem / Inter):** For metadata (e.g., "GitHub Repo," "2024"). Always uppercase with 0.05em tracking.

---

## 4. Elevation & Depth
In this system, depth is a function of light and translucency, not shadows.

*   **The Layering Principle:** Stacking `surface-container` tiers is the primary method of elevation. A card does not "sit on" a page; it "emerges from" it.
*   **Ambient Shadows:** If a floating effect is required (e.g., a dropdown), use a shadow with a 40px blur, 0% spread, and color `primary` at 8% opacity. This mimics the glow of a monitor in a dark room.
*   **The "Ghost Border" Fallback:** For accessibility on interactive inputs, use a "Ghost Border." Use the `outline-variant` token at 15% opacity. Never use 100% opaque borders.
*   **Grid Overlays:** To evoke the "Computer Science" feel, use a subtle 20px square grid background (line color: `outline-variant` at 5% opacity) only on the `surface` layer. This provides a mathematical rhythm to the layout.

---

## 5. Components

### Buttons
*   **Primary:** Gradient background (`primary` to `primary-dim`), `full` rounding, white text. No border.
*   **Secondary:** Glassmorphic background with a `Ghost Border`. Text color `secondary`.
*   **Tertiary:** No background. `primary` text with a 1px `primary` underline that expands on hover.

### Cards & Lists
**Forbid divider lines.** Use vertical whitespace (`2rem` or `xl` scale) to separate list items. For cards, use `surface-container-low` with a subtle hover transition to `surface-container-high` and a `primary` glow.

### Interactive Inputs
*   **Input Fields:** `surface-container-highest` background, `sm` rounding. On focus, the ghost border transitions to `secondary` (Cyan) with a 2px outer glow.
*   **Chips:** Use for "Tech Stack" tags. `surface-variant` background, `full` rounding, `label-md` typography.

### Specialized Component: The "Code Snippet" Preview
A custom component for a student portfolio. A window-style container with `surface-container-lowest` background, `md` rounding, and a Glassmorphic header containing three "mac-style" window controls in `error`, `primary`, and `secondary` colors.

---

## 6. Do's and Don'ts

### Do:
*   **Embrace Negative Space:** Allow large gaps between sections to let the high-end typography breathe.
*   **Use Subtle Gradients:** Text should occasionally use a vertical gradient (e.g., `on-surface` to `on-surface-variant`) to mimic studio lighting.
*   **Animate Transitions:** Use "Spring" physics for hover states to reinforce the premium, tactile feel.

### Don't:
*   **Don't use pure black (#000000) for surfaces:** It kills the depth. Always use the `surface` charcoal (`#0e0e0e`).
*   **Don't use heavy shadows:** They feel like 2010-era design. Use tonal layering and blurs instead.
*   **Don't center-align everything:** High-end editorial design often uses "Left-Heavy" or "Staggered" layouts to create visual interest.
*   **Don't use dividers:** If you need a line, use a change in background color or a 4px vertical "accent bar" in `primary`.