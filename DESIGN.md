---
name: Longtsubemo Ngullie, portfolio
description: A small gallery of three live AI projects, each hung with a museum wall label.
colors:
  wall-green: "#1f3a32"
  wall-oxblood: "#5b2328"
  wall-prussian: "#22304a"
  vinyl: "#f3f1ea"
  vinyl-soft: "rgba(243, 241, 234, 0.78)"
  stock: "#f7f6f1"
  ink: "#17191b"
  ink-soft: "#4a4d50"
  ink-lift: "#2c3033"
  rule: "#d9d6cc"
  brass: "#b8913a"
  brass-ink: "#7a5d1c"
  brass-lit: "#d4ab52"
  bar-before: "#e4e0d4"
  frame-black: "#121414"
typography:
  display:
    fontFamily: "Archivo, system-ui, sans-serif"
    fontSize: "clamp(3.25rem, 8.4vw, 6rem)"
    fontWeight: 800
    lineHeight: 0.9
    letterSpacing: "-0.01em"
    fontVariation: "'wdth' 72"
  exit-title:
    fontFamily: "Archivo, system-ui, sans-serif"
    fontSize: "clamp(2.5rem, 6vw, 4.5rem)"
    fontWeight: 800
    lineHeight: 0.95
    fontVariation: "'wdth' 72"
  exhibit-number:
    fontFamily: "Archivo, system-ui, sans-serif"
    fontSize: "2.75rem"
    fontWeight: 800
    lineHeight: 1
    fontFeature: "'tnum'"
    fontVariation: "'wdth' 72"
  headline:
    fontFamily: "Archivo, system-ui, sans-serif"
    fontSize: "clamp(1.75rem, 3vw, 2.25rem)"
    fontWeight: 800
    lineHeight: 1.05
    fontVariation: "'wdth' 80"
  statement:
    fontFamily: "Archivo, system-ui, sans-serif"
    fontSize: "clamp(1.35rem, 2.4vw, 1.9rem)"
    fontWeight: 500
    lineHeight: 1.2
  body:
    fontFamily: "Archivo, system-ui, sans-serif"
    fontSize: "1.0625rem"
    fontWeight: 400
    lineHeight: 1.55
  note:
    fontFamily: "Archivo, system-ui, sans-serif"
    fontSize: "0.8125rem"
    fontWeight: 400
  small:
    fontFamily: "Archivo, system-ui, sans-serif"
    fontSize: "0.875rem"
    fontWeight: 400
  figure:
    fontFamily: "Archivo, system-ui, sans-serif"
    fontSize: "1.25rem"
    fontWeight: 800
    fontFeature: "'tnum'"
  label:
    fontFamily: "Archivo, system-ui, sans-serif"
    fontSize: "0.75rem"
    fontWeight: 700
    letterSpacing: "0.06em"
  code:
    fontFamily: "ui-monospace, \"Cascadia Code\", Consolas, monospace"
    fontSize: "0.85em"
    fontWeight: 400
rounded:
  none: "0px"
spacing:
  grid: "8px"
  gutter: "clamp(20px, 4vw, 56px)"
  max: "1240px"
  placard: "32px"
  room: "112px"
components:
  placard:
    backgroundColor: "{colors.stock}"
    textColor: "{colors.ink}"
    rounded: "{rounded.none}"
    padding: "32px"
  plaque-button:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.stock}"
    rounded: "{rounded.none}"
    padding: "14px 20px"
  plaque-button-hover:
    backgroundColor: "{colors.ink-lift}"
  floor-plan:
    backgroundColor: "{colors.stock}"
    textColor: "{colors.ink}"
    rounded: "{rounded.none}"
    padding: "24px"
  measured-bar:
    backgroundColor: "{colors.bar-before}"
    height: "12px"
  demo-frame:
    backgroundColor: "{colors.frame-black}"
    rounded: "{rounded.none}"
---

# Design System: Longtsubemo Ngullie, portfolio

## Overview
**Creative North Star: "The Small Gallery, Switched On"**

The site is a three-room gallery. Each room is painted its own wall colour, each work hangs in a dark frame as a live, running demo, and beside it a matte placard carries the museum label: exhibit number, title, medium, measured results, and what is on view. The floor plan at the entrance is the navigation. A visitor reads the title wall, sees the three rooms, reads one placard's measured bars, and walks through a door to the live work.

The world is built from gallery materials only: painted walls, vinyl lettering, card stock, label ink, aged brass, black frames. There is one surface (the placard stock) and everything else is wall. It refuses the category default of a dark developer hero over a row of rounded cards.

Claims are shown as measurements. A bar's length is the true after/before ratio on one shared scale, and every number carries a line saying how it was measured.

**Key Characteristics:**
- One painted wall per room (green, oxblood, prussian blue), keyed between the floor plan and the room itself.
- Off-white placards are the only surface; square corners, hairline shadow like card on a wall.
- Every placard uses the same fields in the same order.
- Condensed, heavy Archivo for titles and numbers; plain Archivo for reading.
- Brass marks numbers and measurements, never decoration.

## Colors
A dark, painted-wall palette lit by off-white card and aged brass.

### Primary
- **Gallery Green** (#1f3a32): Wall of the entrance and room 1; page ground and `theme-color`.
- **Oxblood** (#5b2328): Wall of room 2, and its room on the floor plan.
- **Prussian Blue** (#22304a): Wall of room 3, and its room on the floor plan.

### Secondary
- **Aged Brass** (#b8913a): The "after" fill of measured bars and its key swatch; focus ring, selection, scrollbar thumb.
- **Brass Ink** (#7a5d1c): Exhibit numbers on placards and the "You are here" marker; the brass dark enough to read on stock.
- **Lit Brass** (#d4ab52): Room numbers on the painted rooms of the floor plan, where brass sits on a dark wall.

### Neutral
- **Vinyl** (#f3f1ea): Lettering painted directly on the walls: title, statement, links, room names.
- **Vinyl Soft** (rgba(243, 241, 234, 0.78)): Secondary wall lettering: intro, captions, "On view" on the plan, room descriptions.
- **Placard Stock** (#f7f6f1): The only surface: placards, floor plan, corridor, skip link.
- **Label Ink** (#17191b): Text on stock, the building outline of the floor plan, plaque buttons, and the exit wall.
- **Ink Soft** (#4a4d50): Field labels, credits, "how it was measured" notes, struck-through "before" figures.
- **Ink Lift** (#2c3033): Plaque button hover.
- **Rule** (#d9d6cc): Hairlines between placard fields; dashed between bars and facts.
- **Bar Before** (#e4e0d4): The full-length "before" track of a measured bar, with a 1px inset ink line at 28%.
- **Frame Black** (#121414): Frame moulding around a live demo; the mat inside is #0d0f10.

### Named Rules
**The One Wall per Room Rule.** Each room owns one wall colour, used both for its section ground and for its room on the floor plan; a new room gets a new wall, never a shared one.

**The Brass Means Measured Rule.** Brass appears only on exhibit/room numbers, measured bars, the "You are here" marker, and focus/selection; if brass is decorating something that is not counted or located, remove it.

**The One Surface Rule.** Placard Stock is the only surface; nothing on a wall is tinted, glassed, or carded except a placard or the floor plan.

## Typography
**Display Font:** Archivo variable (weight 100-900, width 62-125%), self-hosted in two subsets, fallback system-ui, sans-serif. Display roles run condensed (font-stretch 72-80%) at weight 800, like cut vinyl gallery lettering.
**Body Font:** The same Archivo at normal width (font-stretch 100%).
**Mono:** ui-monospace, "Cascadia Code", Consolas, monospace at 0.85em, only for inline `code` such as an endpoint URL.

### Hierarchy
- **Display** (800, clamp(3.25rem, 8.4vw, 6rem), line-height 0.9, -0.01em, width 72%, uppercase): The exhibition title, the name on the entrance wall.
- **Exit Title** (800, clamp(2.5rem, 6vw, 4.5rem), line-height 0.95, width 72%, uppercase): "Get in touch" on the exit wall.
- **Exhibit Number** (800, 2.75rem, line-height 1, width 72%, tabular figures): The large number at the top of each placard; on the floor plan at clamp(1.75rem, 3vw, 2.5rem).
- **Headline** (800, clamp(1.75rem, 3vw, 2.25rem), line-height 1.05, width 80%, balanced wrap): Project title on a placard.
- **Statement** (500, clamp(1.35rem, 2.4vw, 1.9rem), line-height 1.2): The one-line statement under the title.
- **Body** (400, 1.0625rem, line-height 1.55): Reading text; intro capped at 46ch.
- **Note** (400, 0.8125rem to 0.875rem): Scale key, "how" notes, captions, connector instructions, colophon.
- **Label** (700, 0.75rem to 0.8125rem, 0.04em to 0.06em tracking, uppercase): Placard field names (Medium, About, Measured, On view), placard status, floor-plan title, "You are here".

**The Condensed for Naming Rule.** Condensed widths (72-80%) are for names and numbers only; anything read as a sentence stays at 100% width.

## Layout
An 8px module (`--grid`) sets every vertical gap: 8, 12, 16, 20, 24, 32, 56, 64, 72, 80 and 112px are all multiples or half-multiples of it. Content sits in a 1240px container with a fluid gutter (clamp(20px, 4vw, 56px)).

- **Entrance:** two columns at 7fr / 5fr with a 64px gap, bottom-aligned: title wall left, floor plan right. The entrance takes its content height so room 1's frame and placard top show above the fold on a 1440x900 desktop.
- **Rooms:** each exhibit is a full-bleed band in its wall colour, 112px top and bottom (room 1 opens at 64px). Inside, the work and placard sit at 7fr / 5fr with a 56px gap; even rooms mirror to 5fr / 7fr with the placard first. The work column is sticky at 48px from the top while the placard scrolls.
- **Exit:** label-ink wall, 112px top, colophon 96px below the contacts.
- **Breakpoints:** at 900px everything stacks to one column, rooms drop to 72px padding, mirroring and sticky end, and the plan caps at 520px. At 560px the entrance tightens (32px top), placards pad 24px, room descriptions hide on the plan, and frames turn portrait.

## Elevation & Depth
The walls are flat. Depth comes only from things hung on them, with shadows that read as card or frame on a wall: a hairline contact shadow plus a soft ambient drop below.

**Shadow Vocabulary**
- **Card on wall** (`0 1px 2px rgba(0,0,0,.25), 0 16px 36px -16px rgba(0,0,0,.5)`): Placards. The floor plan uses the same pair at `0 12px 32px -12px rgba(0,0,0,.45)`.
- **Hung frame** (`0 2px 3px rgba(0,0,0,.3), 0 30px 60px -24px rgba(0,0,0,.6)`): Demo frames at rest.
- **Lifted frame** (`0 2px 3px rgba(0,0,0,.3), 0 40px 70px -24px rgba(0,0,0,.7)`): Frame on hover, with a 3px rise.
- **Bar track** (`inset 0 0 0 1px rgba(23,25,27,.28)`): Outline of the "before" length.

**The Hung, Not Floating Rule.** Every shadow sits below its object with a short contact line; no glows, no coloured shadows, no hard offset shadows.

## Shapes
Every corner is square (0px): placards, plan, buttons, frames, bars, key swatches. Edges are made with 1px hairlines in Rule on stock, or rgba vinyl at 8-15% on walls. The only angled shape is the brass diamond (an 8px square at 45 degrees) marking "You are here". The floor plan is drawn as architecture: a 4px Label Ink outline around three rooms over a corridor, each room with a doorway gap in its lower wall and the corridor with an entrance gap in the outer wall.

## Components

### Placard (signature)
*A museum wall label, the only card in the world.* Placard Stock, Label Ink, 32px padding (24px on phones), square, card-on-wall shadow. Fixed field order: exhibit number in Brass Ink with the status "On view" as an uppercase label at right; headline title; subtitle (500, 1.0625rem); credit in Ink Soft; then a `dl` of Medium, About, Measured, On view, each field label in the Label role, separated by Rule hairlines.

### Measured Bars (signature)
*Proof drawn to scale.* A key on its own line (18x8px swatches: before in Bar Before with its inset line, after in Aged Brass), then one row per metric: label (600) left, figures right with the struck "before" in Ink Soft and the "after" at 700 tabular. The 12px track is the full "before" length; the brass fill rests at the true ratio (`--r`, min 3px). A "how" note sits under each bar. Facts below a dashed Rule show a bold tabular number (800, 1.25rem) with its "how" note.

### Floor Plan (navigation)
*The building map is the menu.* A stock panel (24px padding, 16px on phones) titled "Floor plan" with place and year at right. Inside, three room links over a corridor, each filled with its room's wall colour, carrying the room number in Lit Brass, "On view" as Vinyl Soft text, room name and a short description. Hover brightens the room (`brightness(1.18)`). The corridor carries "You are here" in Brass Ink with the brass diamond. Below the building, a full-width plaque button.

### Plaque Button
*An engraved plaque you push.* Label Ink ground, Stock text, weight 600, 14px 20px padding, square, followed by a 14x10px arrow drawn as an SVG mask in currentColor. Hover moves the ground to Ink Lift and the arrow 3px right. Used once per placard (the primary "On view" action) and once on the plan. Secondary actions beside it are plain underlined ink links; the GrowthLoop connector instruction is plain Note text on its own line inside the same field.

### Demo Frame
*The work itself, running.* A 16:10 window (9:13 on phones) with a 10px Frame Black moulding (8px on phones) and #0d0f10 mat. The demo iframe is laid out at its real width (`--layout`: 1200 desktop, 390 phones) and scaled to the frame by `--s`, which a ResizeObserver sets to frame width / layout. The iframe is non-interactive and hidden from assistive tech; the whole frame is one link to the live demo, with a Vinyl Soft caption that underlines on hover.

### Experience Wall
Work history lettered straight on the gallery-green wall, with no placard: condensed uppercase title and employer at left (5fr), roles at right (7fr) with Statement titles, Small dates and plain bullets. Approximate results stay as text; bars are only for exact measurements.

### Links and Focus
Links inherit colour with a 1px underline offset 0.22em, thickening to 2px on hover. Focus is a 2px Aged Brass outline offset 3px everywhere. Selection is brass on ink.

### Motion
One shared ease (`cubic-bezier(.16,1,.3,1)`) for all hover transitions (0.2s buttons, 0.25s rooms, 0.35s frames). The one motion moment: when a set of bars first enters the viewport it replays once from full "before" length to its true ratio (1.4s, second bar 0.15s later). Under reduced motion the replay, smooth scrolling and transitions are off and bars simply rest at their ratio.

## Do's and Don'ts

### Do:
- **Do** give each room its own wall colour and use the same colour for that room on the floor plan.
- **Do** keep every placard's fields in the order exhibit number, title, Medium, About, Measured, On view.
- **Do** draw before/after metrics as bars on one shared scale, with the brass fill at the true after/before ratio and a "how" line under each.
- **Do** keep every corner square (0px) and every shadow a contact line plus a soft drop below.
- **Do** run names and numbers in condensed Archivo (width 72-80%, weight 800) and sentences at normal width.
- **Do** show live work at its real layout width (1200 desktop, 390 phones), scaled into the frame.

### Don't:
- **Don't** use rounded cards, glass, gradients, or a dark developer hero over a card row.
- **Don't** use brass for decoration; it marks numbers, measurements, location, and focus only.
- **Don't** add status dots, pills, or badges; "On view" is label text.
- **Don't** nest boxes inside a placard; instructions are plain text inside their field.
- **Don't** add motion beyond the one bar replay and hover responses, and never without the reduced-motion fallback.
- **Don't** add a second surface colour; anything not on a placard or the floor plan sits on the wall.
