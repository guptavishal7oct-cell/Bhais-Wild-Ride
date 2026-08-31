---
name: Masala Mayhem
colors:
  surface: '#121414'
  surface-dim: '#121414'
  surface-bright: '#38393a'
  surface-container-lowest: '#0c0f0f'
  surface-container-low: '#1a1c1c'
  surface-container: '#1e2020'
  surface-container-high: '#282a2b'
  surface-container-highest: '#333535'
  on-surface: '#e2e2e2'
  on-surface-variant: '#ebbbb4'
  inverse-surface: '#e2e2e2'
  inverse-on-surface: '#2f3131'
  outline: '#b18780'
  outline-variant: '#603e39'
  surface-tint: '#ffb4a8'
  primary: '#ffb4a8'
  on-primary: '#690100'
  primary-container: '#ff5540'
  on-primary-container: '#5c0000'
  inverse-primary: '#c00100'
  secondary: '#fff9ef'
  on-secondary: '#3a3000'
  secondary-container: '#ffdb3c'
  on-secondary-container: '#725f00'
  tertiary: '#c8c6c5'
  on-tertiary: '#313030'
  tertiary-container: '#929090'
  on-tertiary-container: '#2a2a2a'
  error: '#ffb4ab'
  on-error: '#690005'
  error-container: '#93000a'
  on-error-container: '#ffdad6'
  primary-fixed: '#ffdad4'
  primary-fixed-dim: '#ffb4a8'
  on-primary-fixed: '#410000'
  on-primary-fixed-variant: '#930100'
  secondary-fixed: '#ffe16d'
  secondary-fixed-dim: '#e9c400'
  on-secondary-fixed: '#221b00'
  on-secondary-fixed-variant: '#544600'
  tertiary-fixed: '#e5e2e1'
  tertiary-fixed-dim: '#c8c6c5'
  on-tertiary-fixed: '#1c1b1b'
  on-tertiary-fixed-variant: '#474746'
  background: '#121414'
  on-background: '#e2e2e2'
  surface-variant: '#333535'
typography:
  display-hero:
    fontFamily: Anton
    fontSize: 96px
    fontWeight: '400'
    lineHeight: 90px
    letterSpacing: -0.04em
  headline-lg:
    fontFamily: Anton
    fontSize: 48px
    fontWeight: '400'
    lineHeight: 44px
    letterSpacing: 0.02em
  headline-lg-mobile:
    fontFamily: Anton
    fontSize: 32px
    fontWeight: '400'
    lineHeight: 30px
  subheading:
    fontFamily: Space Grotesk
    fontSize: 20px
    fontWeight: '700'
    lineHeight: 24px
  body-lg:
    fontFamily: Archivo Narrow
    fontSize: 18px
    fontWeight: '400'
    lineHeight: 26px
  body-sm:
    fontFamily: Archivo Narrow
    fontSize: 14px
    fontWeight: '400'
    lineHeight: 20px
  label-bold:
    fontFamily: Space Grotesk
    fontSize: 12px
    fontWeight: '700'
    lineHeight: 16px
    letterSpacing: 0.1em
spacing:
  stack-xs: 0.25rem
  stack-sm: 0.5rem
  stack-md: 1rem
  stack-lg: 2rem
  edge-margin: clamp(1rem, 5vw, 4rem)
  gutter: 1.5rem
---

## Brand & Style
The design system embodies the high-octane, maximalist energy of Bollywood action cinema. It targets gamers who crave spectacle, intensity, and hero-centric storytelling. The aesthetic is a hybrid of **High-Contrast / Bold** and **Cinematic Brutalism**, utilizing aggressive scales and raw textures to simulate the feel of a blockbuster movie poster.

The UI should evoke an immediate adrenaline rush. Every element is designed to feel "heavy" and impactful, as if it were forged in a high-speed chase. Expect oversized headlines, dramatic lighting effects, and a relentless sense of forward motion.

## Colors
The palette is built on high-stakes contrast.
- **Primary (Vibrant Red):** Used for critical actions, health bars, and "Danger" states. It represents passion and intensity.
- **Secondary (Gold):** Reserved for achievements, legendary items, and high scores. It provides a premium, "superstar" sheen to the rugged base.
- **Tertiary (Tarmac Grey):** The foundation of the UI. It is dark, gritty, and provides the necessary weight for the vibrant colors to pop.
- **Neutral (Off-White):** Used for maximum legibility in body text against the dark tarmac backgrounds.

All colors should be applied with high saturation. Gradients should mimic the "Golden Hour" lens flares common in action cinematography, transitioning from deep red to burnt orange or gold.

## Typography
Typography is the "Main Character" of this design system. 
- **Display & Headlines:** Use **Anton** for its commanding, condensed presence. Headlines should often be italicized to suggest speed and urgency. Use tight tracking on large display text.
- **Body:** **Archivo Narrow** ensures high information density and maintains the "tall" aesthetic of the headlines while remaining legible during fast gameplay.
- **Labels & System Info:** **Space Grotesk** adds a technical, modern edge to score counters and secondary UI labels, ensuring clarity against complex backgrounds.

## Layout & Spacing
The layout follows a **Fluid Grid** model with an emphasis on "Safe Zones" for gaming peripherals.
- **Margins:** Large horizontal margins (5vw) keep critical HUD elements away from the extreme edges, framing the action like a wide-screen cinematic.
- **Rhythm:** Use an 8px base unit. Components should be tightly packed within their containers to feel dense and "packed with features," but separated by large "stack-lg" gaps between major UI sections to prevent visual clutter.
- **Dynamic Reflow:** On mobile, the HUD collapses into the corners, while the central play area is preserved. Score counters and health bars utilize "Safe Area" offsets to avoid notches and rounded corners.

## Elevation & Depth
Depth is achieved through **Tonal Layers** and **Hard Shadows**. 
- **Surfaces:** Use Tarmac Grey as the base layer. Overlay elements should use a slightly lighter grey or a subtle "noise" texture to mimic asphalt or weathered metal.
- **Shadows:** Avoid soft, ambient shadows. Use sharp, high-opacity directional shadows (often cast at a 45-degree angle) in Primary Red or Gold to make elements look like they are popping off a movie poster.
- **Glows:** Key interactive elements (buttons, active health bars) should feature a subtle outer glow in their respective color to simulate neon or sparks.

## Shapes
The shape language is **Sharp** and aggressive. 
- **Edges:** 0px roundedness is the standard. Use chamfered corners (clipped 45-degree angles) for containers to suggest armor plating or industrial machinery.
- **Slants:** Parallelograms are the preferred shape for buttons and progress bars to reinforce the theme of speed and forward movement.
- **Borders:** Thick, 2px - 4px borders are used for all interactive containers to define them clearly against the dark background.

## Components
- **Buttons:** Large, parallelogram-shaped blocks with a Gold border and Primary Red background. Text must be uppercase Anton, center-aligned. On hover, the button should "shake" slightly or trigger a flare effect.
- **Life Bars:** A segmented horizontal bar. The "empty" state is a dark grey texture; the "full" state is a vibrant red gradient with a 1px Gold stroke. When health is low, the bar should pulse with a red glow.
- **Score Counters:** Use Space Grotesk in a high-contrast Gold. Numbers should be oversized and feature a "roll" animation when updating.
- **Chips / Badges:** Hexagonal or clipped-corner tags used for "Kill Streaks" or "Combo Multipliers." These should use the Gold color for maximum visibility.
- **Input Fields:** Dark grey backgrounds with a 1px Red bottom-border only. Labels should sit above the field in Space Grotesk Bold, 12px.
- **Cards:** Used for character selection or gear. Use a vertical orientation with a large background image, topped with a dramatic gradient overlay (bottom to top) to ensure text legibility at the base.