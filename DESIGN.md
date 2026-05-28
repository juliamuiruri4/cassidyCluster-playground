# CassidyCluster Playground — Design System & UI Specification

> A web-based interactive visualizer for the CassidyCluster greedy grouping algorithm.
> Personality: **curious, warm, precise**. A toy that also teaches.

---

## 1. Visual Identity & Design Tokens

### Color Palette

#### Magna-Tiles Palette (Tile Colors)

These are the 6 tile identity colors — vibrant, saturated, and joyful like real translucent plastic tiles:

| Token               | Hex       | Usage                    |
|---------------------|-----------|--------------------------|
| `--tile-red`        | `#E63946` | Red tiles                |
| `--tile-blue`       | `#2A7DE1` | Blue tiles               |
| `--tile-green`      | `#2ECC71` | Green tiles              |
| `--tile-yellow`     | `#F4D03F` | Yellow tiles             |
| `--tile-orange`     | `#F39C12` | Orange tiles             |
| `--tile-purple`     | `#8E44AD` | Purple tiles             |

Each tile color also has a `-light` variant (20% lighter, used for gradients) and a `-dark` variant (20% darker, used for shadows/borders):

| Token                   | Hex       |
|-------------------------|-----------|
| `--tile-red-light`      | `#FF6B6B` |
| `--tile-red-dark`       | `#C0392B` |
| `--tile-blue-light`     | `#5DADE2` |
| `--tile-blue-dark`      | `#1A5276` |
| `--tile-green-light`    | `#58D68D` |
| `--tile-green-dark`     | `#1E8449` |
| `--tile-yellow-light`   | `#F7DC6F` |
| `--tile-yellow-dark`    | `#D4AC0D` |
| `--tile-orange-light`   | `#F5B041` |
| `--tile-orange-dark`    | `#D35400` |
| `--tile-purple-light`   | `#BB8FCE` |
| `--tile-purple-dark`    | `#6C3483` |

#### Interface Colors — Light Mode

| Token                    | Hex       | Usage                          |
|--------------------------|-----------|--------------------------------|
| `--bg-primary`           | `#FAFAF8` | Page background (warm white)   |
| `--bg-surface`           | `#FFFFFF` | Cards, panels                  |
| `--bg-surface-elevated`  | `#FFFFFF` | Modals, popovers               |
| `--bg-muted`             | `#F3F2EE` | Subtle backgrounds, code bg    |
| `--border-default`       | `#E8E6E1` | Borders, dividers              |
| `--border-strong`        | `#D1CFC9` | Emphasized borders             |
| `--text-primary`         | `#1A1A1A` | Headings, body text            |
| `--text-secondary`       | `#6B6B6B` | Captions, labels               |
| `--text-muted`           | `#9B9B9B` | Placeholders, disabled         |
| `--accent-primary`       | `#2A7DE1` | Primary action (matches blue)  |
| `--accent-primary-hover` | `#1A5FC8` | Primary action hover           |
| `--accent-warm`          | `#F39C12` | Secondary accent (warmth)      |
| `--accent-success`       | `#2ECC71` | Success states                 |
| `--accent-danger`        | `#E63946` | Destructive actions            |
| `--sandbox-amber`        | `#F59E0B` | Sandbox mode indicator         |

#### Interface Colors — Dark Mode

| Token                    | Hex       |
|--------------------------|-----------|
| `--bg-primary`           | `#141413` |
| `--bg-surface`           | `#1E1E1C` |
| `--bg-surface-elevated`  | `#2A2A27` |
| `--bg-muted`             | `#252523` |
| `--border-default`       | `#333330` |
| `--border-strong`        | `#4A4A45` |
| `--text-primary`         | `#F5F5F3` |
| `--text-secondary`       | `#A1A19B` |
| `--text-muted`           | `#6B6B65` |
| `--accent-primary`       | `#5DADE2` |
| `--accent-primary-hover` | `#85C1E9` |

Dark mode tile colors remain the same — they're vivid enough to work on dark backgrounds.

#### High Contrast Mode

| Token                    | Hex       |
|--------------------------|-----------|
| `--bg-primary`           | `#000000` |
| `--bg-surface`           | `#1A1A1A` |
| `--border-default`       | `#FFFFFF` |
| `--text-primary`         | `#FFFFFF` |
| `--focus-ring`           | `#FFD700` |

---

### Typography

**Heading font**: `"Space Grotesk"` (Google Fonts) — geometric, modern, slightly playful with its quirky letter forms. Gives the "math blog meets design tool" feel.

**Body font**: `"Inter"` (Google Fonts) — excellent legibility, professional, pairs well with Space Grotesk.

**Monospace font**: `"JetBrains Mono"` (Google Fonts) — for code viewer and tile labels in letters/numbers mode. Includes ligatures.

#### Type Scale (base: 16px)

| Token      | Size    | Line Height | Weight         | Usage                        |
|------------|---------|-------------|----------------|------------------------------|
| `--text-xs`   | 0.75rem (12px) | 1.4 | 400        | Tiny labels, badges          |
| `--text-sm`   | 0.875rem (14px)| 1.5 | 400        | Captions, step descriptions  |
| `--text-base` | 1rem (16px)    | 1.6 | 400        | Body text                    |
| `--text-lg`   | 1.125rem (18px)| 1.5 | 500        | Control labels               |
| `--text-xl`   | 1.5rem (24px)  | 1.3 | 600        | Section headings             |
| `--text-2xl`  | 2rem (32px)    | 1.2 | 700        | Page title                   |

**Tile label font**: `"JetBrains Mono"`, 1.25rem (20px), weight 700 — for letters/numbers displayed on tiles.

---

### Spacing Scale

Base unit: 4px

| Token       | Value  |
|-------------|--------|
| `--space-xs`   | 4px    |
| `--space-sm`   | 8px    |
| `--space-md`   | 16px   |
| `--space-lg`   | 24px   |
| `--space-xl`   | 32px   |
| `--space-2xl`  | 48px   |
| `--space-3xl`  | 64px   |
| `--space-4xl`  | 96px   |

---

### Border Radii

| Token          | Value  | Usage               |
|----------------|--------|---------------------|
| `--radius-sm`     | 4px    | Small badges        |
| `--radius-md`     | 8px    | Buttons, inputs     |
| `--radius-lg`     | 12px   | Tiles               |
| `--radius-xl`     | 16px   | Panels, cards       |
| `--radius-2xl`    | 24px   | Modals              |
| `--radius-full`   | 9999px | Pills, toggles      |

---

### Shadow / Elevation

| Token             | Value                                         | Usage           |
|-------------------|-----------------------------------------------|-----------------|
| `--shadow-sm`        | `0 1px 2px rgba(0,0,0,0.05)`                 | Subtle lift     |
| `--shadow-md`        | `0 4px 12px rgba(0,0,0,0.08)`                | Cards, tiles    |
| `--shadow-lg`        | `0 8px 24px rgba(0,0,0,0.12)`                | Popovers        |
| `--shadow-xl`        | `0 16px 48px rgba(0,0,0,0.16)`               | Modals          |
| `--shadow-tile`      | `0 2px 8px rgba(0,0,0,0.1), inset 0 1px 0 rgba(255,255,255,0.2)` | Tiles (3D feel) |
| `--shadow-tile-hover`| `0 4px 16px rgba(0,0,0,0.15)`                | Tile hover      |

In dark mode, shadow opacities increase by 50% (e.g., 0.12 → 0.18).

---

### Motion Tokens

| Token             | Duration | Usage                          |
|-------------------|----------|--------------------------------|
| `--duration-instant` | 0ms      | Immediate changes              |
| `--duration-fast`    | 150ms    | Hover states, micro-feedback   |
| `--duration-normal`  | 300ms    | Standard transitions           |
| `--duration-slow`    | 500ms    | Tile reversals, arc drawing    |
| `--duration-slower`  | 800ms    | Sequence generation reveal     |

| Token             | Curve                            | Usage                |
|-------------------|----------------------------------|----------------------|
| `--ease-out`         | `cubic-bezier(0.16, 1, 0.3, 1)` | Elements entering    |
| `--ease-in`          | `cubic-bezier(0.7, 0, 0.84, 0)` | Elements exiting     |
| `--ease-in-out`      | `cubic-bezier(0.45, 0, 0.55, 1)`| Standard transitions |
| `--ease-spring`      | `cubic-bezier(0.34, 1.56, 0.64, 1)` | Bouncy/playful moves |
| `--ease-settle`      | `cubic-bezier(0.22, 1, 0.36, 1)`| Landing after motion |

---

## 2. Layout

### Desktop Layout (≥1024px)

```
┌─────────────────────────────────────────────────────────────┐
│  Header: Logo/Title ─── Mode Selector ─── 🌙 ─── cassidoo  │
├─────────────────────────────────────────────────────────────┤
│                                                             │
│              ┌─────────────────────────────┐                │
│              │    Reversal Arc Zone         │                │
│              │         ╭─────────╮         │                │
│              │                             │                │
│              │  ┌──┐ ┌──┐ ┌──┐ ┌──┐ ┌──┐  │                │
│              │  │  │ │  │ │  │ │  │ │  │  │  ← Main Stage  │
│              │  └──┘ └──┘ └──┘ └──┘ └──┘  │                │
│              │                             │                │
│              └─────────────────────────────┘                │
│                                                             │
│  ┌─────────────────────────────────────────────────────┐    │
│  │  Step: "Reverse positions 2–5 to cluster 'b'"      │    │
│  └─────────────────────────────────────────────────────┘    │
│                                                             │
│  ┌─ Playback Bar ──────────────────────────────────────┐    │
│  │  ◀  ▶/⏸  ▶▶  │  ────●───── 3/14  │  Speed: ●○○   │    │
│  └─────────────────────────────────────────────────────┘    │
│                                                             │
│  ┌─ Control Bar ───────────────────────────────────────┐    │
│  │  [Length: 12▾]  [Generate ✨]  [Load Example]  [Code]│    │
│  └─────────────────────────────────────────────────────┘    │
│                                                             │
└─────────────────────────────────────────────────────────────┘
```

**Key layout principles:**
- Max content width: `720px`, centered with `margin: 0 auto`
- Page padding: `--space-xl` (32px) on desktop, `--space-md` (16px) on mobile
- The tile grid is the visual hero — vertically centered in the main stage area with generous breathing room (`--space-3xl` above and below)
- The step description sits directly below the tiles, tied to the grid conceptually
- Playback controls are fixed-width, horizontally centered
- Control bar is secondary — below playback, slightly muted

### Tablet (768px–1023px)
- Same vertical layout, reduce max-width to `640px`
- Tiles shrink from 56px to 48px
- Spacing decreases one step

### Mobile (< 768px)
- Full-width tile grid (horizontal scroll if >10 tiles, with subtle scroll indicators)
- Controls stack vertically
- Code viewer becomes a full-screen modal (bottom sheet on iOS)
- Playback bar becomes sticky at the bottom of the viewport

### Header
- Height: 56px
- Left: App title "CassidyCluster" in Space Grotesk, weight 700, `--text-lg`
- Center: Mode selector (segmented control)
- Right: Dark mode toggle icon (sun/moon) + "From cassidoo.co" text link in `--text-xs`
- Bottom border: 1px `--border-default`

---

## 3. Tile Design

### Dimensions

| Breakpoint | Tile Size | Gap     | Border Radius |
|------------|-----------|---------|---------------|
| Desktop    | 56×56px   | 8px     | 12px          |
| Tablet     | 48×48px   | 6px     | 10px          |
| Mobile     | 40×40px   | 4px     | 8px           |

The tile grid uses CSS `display: flex; flex-wrap: wrap; justify-content: center;` with the gap values above.

### Color Blocks Mode (Hero Mode)

Each tile is a square with these visual layers (bottom to top):

1. **Base shadow**: `--shadow-tile`
2. **Background fill**: solid tile color (e.g., `--tile-red`)
3. **Gradient overlay**: `linear-gradient(135deg, var(--tile-red-light) 0%, var(--tile-red) 40%, var(--tile-red-dark) 100%)` — creates a 3D, glossy plastic look
4. **Inner highlight**: `inset 0 1px 0 rgba(255,255,255,0.3)` along the top edge — simulates top-light
5. **Subtle border**: 1px solid with color at 80% opacity for definition
6. **Accessibility symbol** (always visible): A small SVG icon (12×12px) in the bottom-right corner, white at 70% opacity:
   - Red → circle `●`
   - Blue → square `■`
   - Green → triangle `▲`
   - Yellow → diamond `◆`
   - Orange → star `★`
   - Purple → hexagon `⬡`

CSS class: `.tile.tile--color.tile--{color}`

```css
.tile--color {
  background: linear-gradient(135deg, var(--tile-COLOR-light) 0%, var(--tile-COLOR) 40%, var(--tile-COLOR-dark) 100%);
  box-shadow: var(--shadow-tile);
  border: 1px solid color-mix(in srgb, var(--tile-COLOR-dark) 80%, transparent);
  border-radius: var(--radius-lg);
  position: relative;
  transition: transform var(--duration-fast) var(--ease-out),
              box-shadow var(--duration-fast) var(--ease-out);
}
```

### Letters Mode

- Background: `--bg-surface` (white/cream)
- Border: 2px solid, colored with the tile's identity color
- Letter displayed in center: JetBrains Mono, 20px, weight 700, colored with the tile's identity color
- Same shadow system but lighter: `--shadow-sm`
- CSS class: `.tile.tile--letter`

### Numbers Mode

- Identical to letters mode but with digits
- CSS class: `.tile.tile--number`

### Tile States

#### `idle` (default)
- Standard appearance as described above
- `transform: scale(1); opacity: 1;`

#### `selected` (sandbox: user clicked to initiate swap)
- Ring: `0 0 0 3px var(--accent-primary)` (box-shadow ring)
- Subtle pulse animation: scale oscillates between 1.0 and 1.05 over 1.5s, infinite
- `transform: scale(1.05); translateY(-2px);`
- Elevated shadow: `--shadow-tile-hover`
- CSS class: `.tile--selected`
- `animation: tile-pulse 1.5s ease-in-out infinite;`

#### `in-reversal-range` (algorithm step: this tile is in the segment being reversed)
- Background overlay: semi-transparent white (`rgba(255,255,255,0.15)`) on color tiles, or a highlight border on letter/number tiles
- Scale up slightly: `transform: scale(1.08);`
- Elevated shadow: `--shadow-md`
- A subtle glow matching the target color: `box-shadow: 0 0 12px var(--tile-COLOR)`
- CSS class: `.tile--in-range`

#### `being-reversed` (animation in progress)
- The tile participates in a **3D flip animation** (see Section 4)
- `transform: rotateY(180deg)` over `--duration-slow` with `--ease-in-out`
- Slight vertical lift during the flip: `translateY(-8px)` at the midpoint
- CSS class: `.tile--reversing`

#### `just-landed` (settled after reversal)
- Brief scale bounce: `1.0 → 1.12 → 1.0` over 300ms with `--ease-spring`
- Flash of brightness: opacity goes `1 → 0.8 → 1` quickly
- CSS class: `.tile--landed` (removed after animation completes)

#### `sandbox-modified` (user has manually moved this tile)
- Amber bottom border: `border-bottom: 3px solid var(--sandbox-amber)`
- Tiny amber dot (4px circle) in the top-right corner
- CSS class: `.tile--modified`

---

## 4. Reversal Visualization

### The Arc

The reversal arc is drawn as an SVG `<path>` element positioned absolutely above the tile grid.

**Shape**: A smooth cubic Bézier curve connecting the leftmost and rightmost tiles in the reversal range. The arc peaks at `40px` above the tiles (on desktop).

**Drawing animation**:
- The arc draws in using `stroke-dasharray` + `stroke-dashoffset` animation
- Duration: `--duration-slow` (500ms)
- Easing: `--ease-out`
- Stroke width: 3px
- Stroke color: In color mode, matches the "target" tile color being clustered. In letter/number mode, uses `--accent-primary`.
- Fill: none
- Endpoints: small circles (r=4px) at each end of the arc

**Labels**:
- At the midpoint of the arc (the peak), display the reversal description in a small pill badge:
  - Background: `--bg-surface` with `--shadow-sm`
  - Text: `--text-xs`, `--text-secondary`
  - Example: "reverse [2…5]"
  - The pill fades in after the arc finishes drawing (150ms delay)

**Lifecycle**:
1. Arc draws in (500ms)
2. Holds (200ms pause)
3. Tiles flip/reverse (500ms) — arc remains visible
4. Arc fades out (300ms, opacity 0)
5. Total step duration: ~1500ms at normal speed

### Scanning Cursor (Optional Enhancement)

Before the reversal, show a subtle vertical line (2px wide, `--accent-primary` at 50% opacity) that sweeps left-to-right across the tile grid, indicating the algorithm scanning for the next cluster opportunity.

- Duration: proportional to sequence length (about 30ms per tile)
- CSS class: `.scan-cursor`
- Only shown in "slow" speed mode

### Flip Animation Detail

The tiles in the reversal range perform a **positional swap** animation:

1. All tiles in range simultaneously lift: `translateY(-8px)` over 150ms
2. Tiles slide to their new positions: `translateX(Δ)` calculated based on position change, over 350ms with `--ease-in-out`
3. Tiles settle down: `translateY(0)` over 150ms with `--ease-settle`

This is NOT a literal Y-axis flip (too disorienting for many tiles). It's a smooth position exchange that reads as a reversal.

For `prefers-reduced-motion`: tiles crossfade to their new positions (opacity swap, no movement).

---

## 5. Code Viewer

### Appearance

The code viewer is a **slide-in side drawer** on desktop (from the right, 420px wide) and a **full-screen bottom sheet** on mobile.

**Desktop drawer**:
- Width: 420px
- Background: `--bg-muted` (the warm off-white/dark surface)
- Left border: 1px `--border-default`
- Shadow: `--shadow-xl` (cast left)
- Slides in with `--duration-normal` and `--ease-out`
- Header: "Algorithm Steps" in Space Grotesk `--text-lg`, with an ✕ close button (24×24px)
- Close with: Escape key or clicking outside

**Mobile bottom sheet**:
- Full width, 85vh height
- Rounded top corners: `--radius-2xl`
- Drag handle: 36×4px pill at top center, `--border-strong` color
- Can be dragged down to dismiss

### Code Display

- Font: JetBrains Mono, 13px, line-height 1.7
- Background: `#1E1E2E` (a warm dark — Catppuccin Mocha-inspired) regardless of light/dark mode
- Padding: `--space-md` all sides
- Border radius: `--radius-md`
- Line numbers: `--text-muted`, right-aligned, 40px gutter

### Line Highlighting

Two visually distinct highlight types:

**Bridging-span highlight** (the reversal operation):
- Background: `rgba(42, 125, 225, 0.15)` (blue tint)
- Left border: 3px solid `--accent-primary`
- The line number is also highlighted in blue
- CSS class: `.code-line--bridge`

**Tail-cluster highlight** (the recognized cluster at the end):
- Background: `rgba(46, 204, 113, 0.15)` (green tint)
- Left border: 3px solid `--accent-success`
- CSS class: `.code-line--cluster`

**Active step line** (currently executing):
- All of the above, PLUS a subtle left-to-right shimmer animation (a gradient that sweeps across)
- `animation: shimmer 2s ease-in-out infinite`

### Step Description

Below the code block, a panel with:
- Step number: bold, `--text-sm`
- Natural language description: `--text-base`, `--text-primary`
- Example: "**Step 3**: Reverse positions 2 through 5 to bring 'b' adjacent to the existing 'b' cluster at position 6."

---

## 6. Generator Controls

### Mode Selector

A **segmented control** (3 options in a pill-shaped container):

- Container: `--bg-muted` background, `--radius-full` border radius, 1px `--border-default` border, height 36px
- Each segment: padding `8px 16px`
- Active segment: `--bg-surface` background, `--shadow-sm`, `--text-primary` text, `--radius-full`
- Inactive segment: transparent background, `--text-secondary`
- Transition between states: `--duration-fast` with `--ease-out`
- Labels: "Colors", "Letters", "Numbers" — with a tiny icon before each (🟦 Aa 123 or small SVG equivalents)

CSS class: `.segmented-control`

### Length Input

A compact stepper input:
- A number input field (48px wide, centered text) flanked by − and + buttons
- Range: 4 to 24
- Default: 12
- Label above: "Tiles" in `--text-xs`, `--text-secondary`
- CSS class: `.stepper-input`

### Generate Button

The primary CTA:
- Background: `--accent-primary`
- Text: white, "Generate" + subtle sparkle icon (✨)
- Height: 40px, padding: `12px 20px`
- Border radius: `--radius-md`
- Font: Inter, 14px, weight 600
- Hover: darken to `--accent-primary-hover`, `translateY(-1px)`, `--shadow-md`
- Active/pressed: `translateY(0px)`, `--shadow-sm`, darken further
- Disabled: 50% opacity, no hover effects
- Click animation: brief scale pulse `1 → 0.95 → 1` over 150ms

CSS class: `.btn.btn--primary`

### Load Example Button

Secondary button:
- Background: transparent
- Border: 1px `--border-strong`
- Text: `--text-primary`, "Load Example"
- Same height as Generate
- Hover: `--bg-muted` background
- A small "(from cassidoo.co)" label appears on hover, sliding down in `--text-xs`

CSS class: `.btn.btn--secondary`

### Show Code Button

Tertiary/icon button:
- Background: transparent
- Icon: a `</>` code icon, 20px
- Text: "Code" in `--text-sm`
- Hover: `--bg-muted` background, rounded
- Active state (drawer open): `--accent-primary` color, dot indicator below

---

## 7. Play Controls

### Playback Bar

A horizontal bar, centered, 480px max-width:

```
┌──────────────────────────────────────────────────┐
│  ◀prev   ▶ Play   next▶  │  ═══●══  3/14  │ 🐢●🐇 │
└──────────────────────────────────────────────────┘
```

**Container**: `--bg-surface`, `--radius-xl` border radius, `--shadow-sm`, padding `--space-sm --space-md`, border 1px `--border-default`

**Transport buttons** (prev / play-pause / next):
- Icon-only buttons, 36×36px, `--radius-md`
- Play/Pause is slightly larger: 40×40px with `--accent-primary` background, white icon
- Prev/Next: ghost buttons, `--text-secondary` icons, hover → `--bg-muted`
- Disabled state (at start/end): 30% opacity

**Progress indicator**:
- A thin (3px) horizontal bar, `--bg-muted` track, `--accent-primary` fill
- Width: 120px
- Current position shown as a small circle (8px) handle
- Step counter text to the right: "3 / 14" in JetBrains Mono, `--text-sm`
- Clickable — users can jump to any step by clicking on the bar

**Speed control**:
- Three small buttons in a row: 🐢 (slow=2000ms), ● (normal=1200ms), 🐇 (fast=600ms)
- Or use labels: "0.5×", "1×", "2×"
- Active speed has `--accent-primary` underline
- These are the delays between auto-play steps

### Auto-play behavior
- When playing, the Play button becomes a Pause button (icon swap with crossfade)
- Steps advance automatically at the selected speed
- At the final step, playback stops and the Play button shows a "replay" (↻) icon
- A small "Complete!" badge appears briefly (fade in, hold 2s, fade out)

---

## 8. Sandbox Mode

### Entering Sandbox Mode

- Sandbox mode activates automatically when a user clicks/taps any tile while the algorithm is NOT playing
- No explicit "enter sandbox" button — it's direct manipulation
- The first click selects a tile, the second click (on a different tile) swaps them

### Visual Indicators

**Sandbox badge**: When in sandbox mode (at least one tile has been manually moved):
- A floating pill badge appears above the tile grid, right-aligned
- Text: "Sandbox" with a small hand/pointer icon
- Background: `--sandbox-amber` at 15% opacity
- Border: 1px solid `--sandbox-amber`
- Text color: `--sandbox-amber` (dark mode: lighter variant)
- Subtle pulse animation on the badge border (amber glow oscillating)
- CSS class: `.badge.badge--sandbox`

### Swap Animation

When the second tile is clicked:
1. Both tiles lift simultaneously: `translateY(-6px)`, `--duration-fast`
2. They slide past each other (crossing paths): `translateX(Δ)`, `--duration-normal`, `--ease-spring`
3. They settle into their new positions: `translateY(0)`, `--duration-fast`, `--ease-settle`
4. A brief "plink" highlight flash on both tiles (white overlay flashes 0% → 20% → 0% opacity)

Total swap duration: ~450ms

### Controls in Sandbox Mode

Two buttons appear below the badge (animated slide-in from above):

**Reset button**:
- Text: "Reset" with ↺ icon
- Style: ghost button, `--accent-danger` text
- On click: all tiles animate back to their pre-sandbox positions simultaneously (a satisfying "undo sweep" — tiles slide back with staggered 30ms delays, leftmost first)

**"Run from Here" button**:
- Text: "Run Algorithm →"
- Style: `--accent-primary` background (same as Generate)
- On click: begins algorithm execution from the current (manually modified) sequence
- The sandbox badge transitions to an "Algorithm Running" state

---

## 9. Accessibility

### Focus Management

- All interactive elements receive a visible focus ring: `0 0 0 2px var(--bg-primary), 0 0 0 4px var(--accent-primary)`
- In high contrast mode: `0 0 0 2px #000, 0 0 0 4px #FFD700`
- Focus ring uses `outline` (not box-shadow) for proper Windows High Contrast Mode support: `outline: 2px solid var(--accent-primary); outline-offset: 2px;`
- Focus is trapped inside the code viewer drawer when open
- After generating a sequence, focus moves to the first tile
- After a swap in sandbox mode, focus moves to the tile that just arrived at the selected position

### Keyboard Navigation

| Key | Context | Action |
|-----|---------|--------|
| Tab | Global | Cycle through control groups: Header → Mode → Controls → Tiles → Playback |
| Arrow Left/Right | Tile grid | Move focus between tiles |
| Enter / Space | Tile | Select tile (for swap) or confirm swap |
| Escape | Tile selected | Deselect tile |
| Escape | Code viewer open | Close code viewer |
| Space | Playback focused | Toggle play/pause |
| Arrow Left/Right | Playback focused | Prev/Next step |
| 1, 2, 3 | Global | Switch speed (slow, normal, fast) |

### Screen Reader Support

**Tile aria-labels** (examples):
- Color mode: `aria-label="Tile 5 of 12: green. Idle."`
- Color mode, in range: `aria-label="Tile 5 of 12: green. In reversal range, positions 3 through 7."`
- Letter mode: `aria-label="Tile 5 of 12: letter B. Selected for swap."`
- Number mode: `aria-label="Tile 5 of 12: digit 4. Just reversed."`

**Live regions**:
- Step announcements: `<div aria-live="polite" aria-atomic="true">` that announces each step
  - Example: "Step 3 of 14: Reversing positions 2 through 5 to cluster letter B."
- Swap announcements: "Swapped tile 3 (red) with tile 7 (blue)."
- Completion: "Algorithm complete in 14 steps. All tiles are now clustered."

**Structural roles**:
- Tile grid: `role="grid"`, `aria-label="Tile sequence"`
- Each tile: `role="gridcell"`
- Playback: `role="toolbar"`, `aria-label="Playback controls"`
- Code viewer: `role="complementary"`, `aria-label="Algorithm code viewer"`

### Color Blindness Support

In color blocks mode, every tile has:
1. The identity symbol (●■▲◆★⬡) always visible at 70% opacity in the bottom-right corner
2. When focused or hovered, the symbol scales up and a tooltip shows the color name
3. The reversal arc label always names the color textually ("cluster red")

An optional "High visibility" toggle in settings adds:
- Diagonal stripes for red
- Dots for blue
- Crosshatch for green
- Horizontal lines for yellow
- Vertical lines for orange
- Checkerboard for purple

### Reduced Motion

When `prefers-reduced-motion: reduce`:
- All flip/slide animations become instant opacity crossfades (150ms)
- Arc draws instantly (no stroke-dashoffset animation)
- Tile state changes are instant (no scale/translate)
- Auto-play speed minimum increases to 2000ms
- Generate sequence appears all at once (no stagger)
- The only allowed transitions: opacity and color changes

### Zoom / Font Scaling

- All dimensions use `rem` or `em` units (except the tile grid which uses `px` for precise layout)
- At 200% zoom, the layout reflowed to single-column mobile layout
- Minimum tap target: 44×44px on all interactive elements

---

## 10. Micro-interactions & Delight

### Tile Hover (desktop only)

- `transform: translateY(-2px) scale(1.05)` over `--duration-fast`
- Shadow elevates: `--shadow-tile` → `--shadow-tile-hover`
- In color mode: a subtle brightness increase (filter: brightness(1.08))
- Cursor: `pointer` (grab cursor when in sandbox mode with tile selected)

### Button Press Feedback

All buttons:
- On `:active`: `transform: scale(0.96)` instant
- Release: spring back with `--ease-spring` over 200ms

### Generate Animation

When "Generate" is clicked, tiles appear in the grid with a staggered entrance:
- Each tile starts at `opacity: 0; transform: scale(0.5) translateY(10px)`
- They pop in one by one with 40ms stagger delay
- Animation: `opacity: 1; transform: scale(1) translateY(0)` over 300ms with `--ease-spring`
- Total entrance for 12 tiles: ~780ms (feels snappy)

### Algorithm Completion

When the last step completes:
- All tiles do a brief synchronized "bounce": `translateY(0 → -4px → 0)` with 30ms stagger
- A message fades in below the tiles: "✓ Clustered in N steps" in `--accent-success`
- Confetti is deliberately NOT used (too childish for the "warm but precise" vibe)
- Instead: a subtle radial pulse of light emanates from the tile grid center (like a gentle camera flash), opacity 0 → 0.05 → 0, over 600ms

### Dark Mode Toggle

- The icon morphs between sun and moon (SVG path animation, 300ms)
- Background smoothly transitions (all CSS custom properties have 300ms transition)
- Tiles briefly flash (a white overlay pulses once, 0 → 5% → 0 opacity) to draw attention to the new color rendering

### Attribution Easter Egg

The "From cassidoo.co" link in the header:
- Default: `--text-muted`, `--text-xs`
- On hover: transitions to `--accent-warm` color, and a tiny animated Magna-Tile icon (🟦 → 🟥 → 🟩 cycling) appears to the left
- On click: opens cassidoo.co/post/clustering-tiles/ in a new tab

### Sound Design (Optional, Off by Default)

If implemented behind a 🔊 toggle:
- **Tile click**: soft wooden "tok" (like Scrabble tiles)
- **Swap complete**: two-note xylophone "plink-plonk" ascending
- **Step advance**: subtle mechanical "click" (like a View-Master)
- **Algorithm complete**: gentle wind chime chord (C major)
- **Generate**: rapid ascending marimba scale

All sounds should be very short (<200ms), quiet, and feel tactile/physical rather than digital.

---

## 11. Empty / Loading States

### Initial State (Before Any Sequence)

The page loads with:
- All controls visible and functional
- The main stage area shows a **placeholder illustration**:
  - 5 ghost tiles in a row (outlined, dashed borders, `--border-default` color, no fill)
  - Below them, friendly text: "Generate a sequence or load the example to begin" in `--text-secondary`, `--text-base`, centered
  - A subtle animation: the ghost tiles gently bob up and down (2px, staggered, 3s cycle) to suggest they're waiting to be "filled"
- The "Load Example" button has a subtle attention-drawing animation: its border gently pulses with `--accent-warm` once every 4 seconds (to guide first-time users)
- CSS class for ghost tiles: `.tile.tile--ghost`

### Loading State

Generation should be instant (it's client-side), but design it anyway:
- The tiles area shows a brief shimmer/skeleton state
- 12 rectangles with `--bg-muted` background and a CSS shimmer animation (gradient sweep left-to-right, 1.5s, infinite)
- This should only appear if generation somehow takes >100ms

### Edge Cases

**Sequence of length 1**:
- Single tile displayed, centered
- Controls show "Already clustered!" message in `--accent-success`
- Playback controls disabled (greyed out)

**Sequence of length 2**:
- Two tiles displayed
- If already clustered: same as above
- If not: algorithm runs (likely 1 step)

**Already-clustered sequence**:
- Tiles display normally
- Message: "This sequence is already fully clustered! Try generating a new one." in a soft info box (blue-tinted `--bg-muted`, `--accent-primary` left border)
- Playback controls disabled

---

## 12. Component Naming Convention

All CSS classes follow BEM-inspired naming:

```
.tile                    -- block
.tile--color             -- modifier (mode)
.tile--red               -- modifier (identity)
.tile--selected          -- state modifier
.tile__symbol            -- element (the a11y icon)

.playback                -- block
.playback__btn           -- element
.playback__btn--active   -- modifier
.playback__progress      -- element
.playback__speed         -- element

.control-bar             -- block
.control-bar__generate   -- element
.control-bar__stepper    -- element

.code-viewer             -- block
.code-viewer__header     -- element
.code-viewer__line       -- element
.code-viewer__line--bridge   -- modifier
.code-viewer__line--cluster  -- modifier

.arc                     -- block
.arc__path               -- element
.arc__label              -- element

.badge                   -- block
.badge--sandbox          -- modifier
```

---

## 13. Design Token Export Format

Tokens should be exported as CSS custom properties on `:root` (with dark mode overrides on `[data-theme="dark"]`):

```css
:root {
  /* Surfaces */
  --bg-primary: #FAFAF8;
  --bg-surface: #FFFFFF;
  /* ... all tokens ... */
  
  /* Motion */
  --duration-fast: 150ms;
  --ease-spring: cubic-bezier(0.34, 1.56, 0.64, 1);
  /* ... */
}

[data-theme="dark"] {
  --bg-primary: #141413;
  --bg-surface: #1E1E1C;
  /* ... overrides ... */
}

@media (prefers-reduced-motion: reduce) {
  :root {
    --duration-fast: 0ms;
    --duration-normal: 0ms;
    --duration-slow: 150ms;
    --duration-slower: 150ms;
  }
}
```

---

*End of design specification. This document provides everything needed to implement the CassidyCluster Playground UI without further design input.*
