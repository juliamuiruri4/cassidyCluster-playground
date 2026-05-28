# cassidyCluster Playground

An interactive web visualizer for the **cassidyCluster** greedy grouping algorithm. Watch the algorithm cluster a shuffled sequence by repeatedly reversing the right span between matching elements, step by step, with the source code highlighted as it runs.

> Inspired by and credited to the [`clustering algorithm for lists by cassidoo.co`](https://cassidoo.co/post/clustering-tiles/).

![Colors mode — the playground showing 22 colorful tiles ready to be clustered](media/playground-colors.png)

---

## What it does

The playground lets you:

- **Visualize the algorithm** on a configurable sequence of tiles, rendered as colors, letters or numbers.
- **Step through** the algorithm one reversal at a time — forward, backward or auto-play at a speed of choice.
- **See the code highlighted live**: the right-hand panel shows the `cassidyCluster` source with the currently executing lines highlighted, so you can map each visual step to the exact branch in the algorithm.
- **Interpret each step at a glance**: an arc connects the two endpoints of the range being reversed, labeled with the target cluster (e.g. *"reverse 'd' cluster"*), and the tiles inside the range are highlighted.
- **Experiment in a sandbox**: manually reverse any range of the input by clicking two tiles, then re-run the algorithm from your modified state.

![Letters mode — mid-run, showing the reversal arc spanning positions 12 to 21 to cluster the letter 'd'](media/playground-letters.png)

---

## Modes

Use the mode switcher at the top of the page to change how tiles are rendered. The underlying sequence and algorithm are identical across modes; only the visual identity of each tile changes.

| Mode        | Tile appearance                          | Best for                              |
|-------------|------------------------------------------|---------------------------------------|
| **Colors**  | Translucent Magna-Tile-style color chips | Quickly spotting clusters by hue      |
| **Letters** | Outlined tiles with a single letter      | Following individual elements         |
| **Numbers** | Outlined tiles with a digit              | Reasoning about value-based grouping  |

---

## Controls

![Playground control options](media/playground-controls.png)

### Sequence

- **Generate ✨** — produces a fresh random sequence at the selected length (4–24 tiles).
- **Load Example** — loads the canonical 22-tile sequence used in the original write-up so you can follow along with a known input.
- **Tiles −/+** — pick the length for the next generated sequence.

### Playback

- **◀ / ▶** — step backward or forward by one algorithm step.
- **Play / Pause** — auto-advance through the remaining steps.
- **Speed (🐢 · · 🐇)** — slow, normal, fast.
- **Reset** — return to the most recently committed initial sequence and step 0.
- **Run from current state** — commit whatever sequence is on screen right now as the new starting point and immediately begin playing the algorithm from there. Useful after a manual edit or after stepping forward partway and wanting to "rewind" with the current view as the new baseline.

### Manual mode (sandbox)

Click any tile, then click another tile to **reverse the range** of tiles between them (inclusive). This mirrors the algorithm's only primitive operation, so anything you can do manually is something the algorithm could have done — you're just choosing a different sequence of reversals.

When the sequence has been manually modified, you can press **Run from current state** to watch the algorithm cluster your edited input.

---

## Reading the visualization

When the algorithm is paused on a step, three things tell you what's happening:

1. **The status line** above the grid describes the step in plain language — for example, *"Reversed [12..21] to cluster 'd'"*.
2. **The arc** above the grid connects the left and right endpoints of the reversal, labeled with the target value being clustered. The numbered badges on each end are the indices.
3. **The code panel** on the right highlights the exact line(s) of `cassidyCluster` that produced the current step, so you can see whether the algorithm took the *tail cluster* branch or the *bridging span* branch.

---

## Getting started

### Prerequisites

- Node.js 20 or newer
- npm (ships with Node)

### Install and run

```bash
npm install
npm run dev
```

Vite will print a local URL (typically `http://localhost:5173`). Open it in any modern browser.

### Other scripts

| Script             | What it does                                          |
|--------------------|-------------------------------------------------------|
| `npm run dev`      | Start the Vite dev server with HMR.                   |
| `npm run build`    | Type-check (`tsc -b`) and produce a production build. |
| `npm run preview`  | Serve the production build locally.                   |
| `npm test`         | Run the Vitest test suite once.                       |
| `npm run test:watch` | Run Vitest in watch mode.                           |
| `npm run test:ui`  | Open the Vitest UI.                                   |
| `npm run lint`     | Run ESLint over the project.                          |

---

## Project structure

```
src/
├── App.tsx                       # Top-level layout: mode switcher, stage, controls, code rail
├── core/
│   ├── cassidyCluster.ts         # The reference algorithm implementation
│   ├── stepper.ts                # Instrumented walker that emits one AlgorithmStep per reversal
│   ├── generator.ts              # Random sequence generation per mode
│   └── types.ts                  # Shared types (TileValue, TileMode, AlgorithmStep, ...)
├── hooks/
│   └── usePlayground.ts          # Single source of truth for playback, sandbox, and mode state
└── components/
    ├── TileGrid/                 # Tile rendering, reversal arc, FLIP-style swap animation
    ├── PlayControls/             # Step/play/pause/speed UI
    ├── GeneratorPanel/           # Length input + Generate / Load Example buttons
    └── CodeViewer/               # Syntax-highlighted source with active-line highlighting
```

---

## Tech stack

- **React 19** + **TypeScript** for the UI
- **Vite** for dev server and bundling
- **Vitest** + **@testing-library/react** for unit and hook tests
- **ESLint** with React Hooks and React Refresh plugins
