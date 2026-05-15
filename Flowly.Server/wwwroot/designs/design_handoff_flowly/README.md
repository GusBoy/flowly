# Handoff: Flowly — Wireframe Exploration (v0.1)

## Overview
Flowly is an AI-native product analytics platform (positioned vs Mixpanel/Amplitude) for indie iOS/macOS developers. Core differentiators: embedded AI chat, RAG-powered NL→data queries, NL→widget generation, and an MCP server for Claude Desktop / Cursor.

This handoff contains **six wireframe directions for the main analytics surface** plus three supporting flow sketches. The goal of this exploration is to pick a direction (or remix two) before going to hi-fi.

## About the Design Files
The files in this bundle are **design references created in HTML** — low-fidelity prototypes showing intended layout, information hierarchy, and interaction patterns. They are not production code to copy directly.

The task is to **understand the structure and vocabulary these wireframes propose**, then implement the chosen direction in Flowly's real stack (React + TypeScript per the PRD). Use the codebase's existing component library and design tokens once they exist; if starting fresh, pick a sensible base (Tailwind, shadcn/ui, Radix, etc.) — do not port the hand-drawn aesthetic to production.

## Fidelity
**Low-fidelity wireframes.** Hand-drawn feel, Kalam/Caveat fonts, monochrome with one accent color (currently indigo). Shapes, placeholder data, scribbly chart primitives. Use these as:
- Layout & grid guide
- Information density reference
- Interaction model (what clicks what, where state lives)
- Copy & terminology inspiration

Do NOT lift the hand-drawn styling. Apply real typography (e.g. Inter + JetBrains Mono), real charts (Recharts / Visx / uPlot), and real color tokens when implementing.

## The Six Directions

### A · Chat-first (`dir-a-chat-first.jsx`)
AI conversation is the primary surface. Left rail = threads (like ChatGPT), center = conversation with charts rendered inline as responses, right rail = live event ticker. Every answer has "pin to dashboard / open in builder / copy SQL" affordances. Good for: AI-native positioning. Risk: unfamiliar for Mixpanel-trained users.

### B · Split canvas (`dir-b-split-canvas.jsx`)
Classic dashboard (KPI tiles, funnel, retention heatmap, live feed, top events) on the left. **Persistent AI chat rail on the right** (300px wide) — always visible, knows current filters as context. Top nav: dashboard / funnels / retention / events / users. Safest direction; AI is additive, not replacement.

### C · ⌘K command palette (`dir-c-command-palette.jsx`)
Minimal blurred dashboard in the background. ⌘K opens a large centered palette with NL input. Suggestions below (generate widget / query / recent / saved / settings). Shows **live preview of the generated widget inside the palette** before pinning. Good for: power users, developers. Everything flows through NL.

### D · Notebook (`dir-d-notebook.jsx`)
Analytics as a shareable living document (Hex / Observable pattern, original execution). Left = notebook list. Center = the doc: headings, prose, query cells with compile time & cached SQL, inline charts, `+ text / + chart / + NL / + SQL / + filter` drop zones. Good for: team workflows, async sharing, post-mortems.

### E · Ops terminal (`dir-e-command-center.jsx`)
Dense dark-mode monospace command center. Four quadrants: namespaces tree (left), live streaming event feed (center-top), system metrics column (right-top), NL query + chart output (center-bottom), service health (right-bottom). Good for: infra-minded devs, "looks like observability tools they already trust". Risk: alienating for non-engineers.

### F · Flow map (`dir-f-flow-map.jsx`)
**Spatial graph view** — events are nodes (size by volume), transitions are edges (thickness by flow, dashed for drop-off). AI boxes annotate anomalies directly on the map with arrows pointing to the problem edge. Right panel shows selected-node details: 24h volume sparkline, top properties, next events with %. Good for: "see how users actually move" — complements B/D rather than replacing.

## Supporting Flows

### Funnel builder (`sketches-secondary.jsx → SketchFunnelBuilder`)
Left: step list (draggable, per-step property filters, conversion window slider). Right: funnel visualization + AI insight callout highlighting statistical anomalies.

### Connect-app onboarding (`sketches-secondary.jsx → SketchOnboarding`)
Five-step flow: create app → get API key → drop in FlowlyClient → fire first event → verify ingestion. Shows a `FlowlyClient.swift` snippet with `configure()` + `track()` calls, and a "listening..." indicator that flips to green when the first event lands.

### NL → Widget (`sketches-secondary.jsx → SketchNLWidget`)
Three-column loop: **describe** (NL textarea) → **preview** (live widget render + JSON config readout) → **pin** (pick a dashboard / create new).

## Design Tokens (wireframe stage only)
These are placeholders — replace with a real system when going to hi-fi.

| Token | Value (wireframe) |
|---|---|
| `paper` (bg) | `#fafaf7` |
| `ink` (fg) | `#1a1a1a` |
| `line` | `#2a2a2a` |
| `ghost` (subtle) | `#c9c7bf` |
| `accent` | `#4b5ef0` (indigo — user-set via tweaks) |
| `accentSoft` | `#dde1fd` |
| `dark` (for direction E) | `#0f0f0e` |
| `darkInk` | `#e8e6df` |
| Hand font | Kalam 400/700 |
| Mono font | JetBrains Mono 400/500/700 |

## Recommended Next Steps
1. Pick a direction (or explicitly combine, e.g. **B + F** — dashboard with a "Flows" tab that opens the map).
2. Commission hi-fi mockups in the chosen direction with real type + token system.
3. Spec the AI chat contract (SSE streaming, message schema, tool-use for chart rendering).
4. Spec the NL→widget JSON config schema (referenced in PRD §5.5).

## Files in this bundle
- `Flowly Wireframes.html` — main entry (design canvas with all six + three flows)
- `dir-a-chat-first.jsx` — Direction A
- `dir-b-split-canvas.jsx` — Direction B
- `dir-c-command-palette.jsx` — Direction C
- `dir-d-notebook.jsx` — Direction D
- `dir-e-command-center.jsx` — Direction E
- `dir-f-flow-map.jsx` — Direction F (latest)
- `sketches-secondary.jsx` — funnel builder, onboarding, NL→widget
- `wireframe-primitives.jsx` — shared sketch primitives (Box, Sparkline, FunnelViz, RetentionGrid, etc.)
- `design-canvas.jsx`, `tweaks-panel.jsx` — starter scaffolds (can be ignored in implementation)

Open `Flowly Wireframes.html` in a browser — no build step, uses Babel standalone. Keyboard ← / → to navigate, click any artboard to focus.
