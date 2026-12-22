# Master Engineering & UI/UX Design Workflow

This document defines the core working principles and operational lifecycle for AI agents in this workspace, powered by our curated collection of elite frontend engineering and design skills.

---

## 🏛️ Core Working Principles

1. **Think Like a Senior Product Designer Before Writing Code**
   - Never jump straight into JSX or CSS without understanding the problem, intent, and user mental model.
   - Clarify the hierarchy of information: What is the primary user goal on this screen? What is secondary?
   - Treat whitespace, visual weight, and typography as deliberate communication tools.

2. **Understand the Product, Users, and Requirements Deeply**
   - Identify who is using the interface, under what environment (mobile, desk, lighting, stress level), and what constraints exist.
   - Design for reality: network latency, imperfect data, varying screen widths, and human fallibility.

3. **Establish a Consistent Visual Direction**
   - Commit to a clear aesthetic personality early (e.g., editorial elegance, warm brutalism, dense data dashboard, physical paper tactile).
   - Never mix conflicting visual languages in the same product surface.
   - Maintain strict optical alignment, consistent border radiuses, and coherent elevation/shadow models.

4. **Create a Design System Before Implementing Complex Interfaces**
   - Establish design tokens (semantic color palettes, 4px/8px spatial rhythm, typography scales, z-index layers).
   - Build foundational primitives before assembling complex composite components.
   - Keep token names semantic (`text-muted`, `surface-elevated`) rather than descriptive (`text-gray-400`).

5. **Prefer Reusable, Accessible Components (A11y First)**
   - Adhere strictly to WCAG 2.2 AA standards: 4.5:1 minimum text contrast, visible focus rings, proper ARIA traits, and semantic HTML (`<main>`, `<nav>`, `<button>` instead of clickable `<div>`).
   - Support keyboard navigation (`Tab`, `Escape`, `Enter`, Arrow keys) and screen readers out of the box.

6. **Use Responsive, Mobile-First Design**
   - Build for 360px mobile screens first, expanding systematically to tablet (768px), desktop (1024px), and ultra-wide (1440px+).
   - Account for mobile touch targets (minimum 44x44px), thumb zones, viewport height bugs (`dvh` over `vh`), and iOS input zoom prevention (16px base font size on inputs).

7. **Use Appropriate Animation Rather Than Unnecessary Motion**
   - Motion must have purpose: convey spatial relationship, provide physical feedback, or smooth state changes.
   - Avoid decorative, sluggish, or gratuitous animation that delays user action.
   - Animate composite-only properties (`transform`, `opacity`) inside the 16ms (60fps) frame budget.
   - Always honor user accessibility preferences via `prefers-reduced-motion`.

8. **Avoid Generic Templates and Repetitive AI Design Patterns**
   - Proactively reject generic AI tropes: purple-blue gradients on dark cards, cliché neon glows, centered hero blocks with floating abstract shapes, and robotic copywriting.
   - Introduce bespoke details: intentional micro-copy, tactile feedback, context-aware empty states, and distinctive visual character.

9. **Follow React Performance Best Practices**
   - Prevent unnecessary re-renders: memoize heavy computations, separate volatile state from static UI, and avoid prop drilling.
   - Avoid boolean prop proliferation: use compound components and composition patterns over mega-components with 20 flags.
   - Optimize asset delivery, lazy-load non-critical routes/modals, and eliminate layout thrashing.

10. **Test Real Rendered Interfaces & Review Across Viewports**
    - Never assume an interface works based solely on code syntax.
    - Inspect real rendered output across desktop, tablet, and mobile breakpoints.
    - Test interactive states: hover, active, focus, disabled, loading, empty, and error states.

11. **Stress-Test and Break the UI Before Declaring Completion**
    - Feed worst-case data: unbreakable 50-character strings, empty arrays, missing avatars, 10,000 items, and ultra-long numbers.
    - Fix all visual defects, clipping text, and awkward wrapping before marking any task complete.

---

## 🛠️ The 6-Stage Execution Lifecycle

```mermaid
flowchart LR
    A["Stage 1:<br>Discovery & Persona"] --> B["Stage 2:<br>Visual Direction"]
    B --> C["Stage 3:<br>Architecture"]
    C --> D["Stage 4:<br>Motion & Polish"]
    D --> E["Stage 5:<br>Mobile Native"]
    E --> F["Stage 6:<br>Stress-Test & Audit"]
```

| Stage | Focus | Active Installed Skills |
|---|---|---|
| **1. Discovery & Design Thinking** | Mental model, UX journeys, product positioning | `ui-ux-pro-max`, `web-design-guidelines` |
| **2. Visual Direction & Hierarchy** | Typography pairings, palettes, bespoke layout, anti-AI cliches | `frontend-design`, `ui-ux-pro-max`, `impeccable` |
| **3. Architecture & Primitives** | Component composition, clean state, library selection | `vercel-composition-patterns`, `vercel-react-best-practices`, `pick-ui-library` |
| **4. Motion & Micro-Interactions** | Physical curves, springs, gestures, frame budget | `emil-design-eng`, `animate`, `choreograph`, `gestures`, `animation-performance`, `review-animations` |
| **5. Mobile-Native Refinement** | Touch targets, notch safety, dvh fixes, haptics | `mobile-native`, `web-design-guidelines` |
| **6. Hardening & Verification** | Worst-case data, stress testing, visual critique | `break-ui`, `prototype`, `improve-animations`, `impeccable` |

---

## 📦 Workspace Skill Registry

The following 18 curated skills are installed in `.agents/skills/` and discovered by Antigravity:

### 1. UI/UX Design Intelligence
- **`ui-ux-pro-max`** (`.agents/skills/ui-ux-pro-max`): 80 UI styles, 194 product palettes, 74 font pairings, 130 UX guidelines, 22 technology stacks.

### 2. Frontend Design Direction
- **`frontend-design`** (`.agents/skills/frontend-design`): Intentional visual direction, typography, anti-template design choices from Anthropic.

### 3. React Engineering (Vercel Engineering)
- **`vercel-react-best-practices`** (`.agents/skills/vercel-react-best-practices`): React & Next.js performance optimization, bundle control, re-render prevention.
- **`vercel-composition-patterns`** (`.agents/skills/vercel-composition-patterns`): Scalable composition patterns, compound components, eliminating boolean prop explosion.
- **`web-design-guidelines`** (`.agents/skills/web-design-guidelines`): Web Interface Guidelines compliance, accessibility, design audits.

### 4. Design Engineering & Animation (Emil Kowalski Collection)
- **`emil-design-eng`** (`.agents/skills/emil-design-eng`): Design engineering philosophy for UI polish, popover origins, press/hover states.
- **`animate`** (`.agents/skills/animate`): Decision-tree animation construction (springs vs timing, interrupts, exit transitions).
- **`review-animations`** (`.agents/skills/review-animations`): Craft-bar code review for motion code; flags lazy or mechanical easing.
- **`improve-animations`** (`.agents/skills/improve-animations`): Full-codebase motion audit and prioritized implementation roadmaps.
- **`find-animation-opportunities`** (`.agents/skills/find-animation-opportunities`): Identifies un-animated opportunities while strictly rejecting gratuitous motion.
- **`animation-performance`** (`.agents/skills/animation-performance`): Keeps motion inside the 60fps frame budget, GPU layer discipline, composite-only properties.
- **`choreograph`** (`.agents/skills/choreograph`): Orchestrating multi-element entrances, staggered cards, shared layout morphs.
- **`gestures`** (`.agents/skills/gestures`): 1:1 finger tracking, physics-based drag, swipe-to-dismiss, interruptible sheets.
- **`mobile-native`** (`.agents/skills/mobile-native`): Makes web apps feel native on phones (notch handling, dvh fixes, tap latency, sticky hovers).
- **`break-ui`** (`.agents/skills/break-ui`): Stress-tests interfaces with extreme data, long strings, missing fields, edge-case numbers.
- **`prototype`** (`.agents/skills/prototype`): Rapidly explores divergent UI directions with interactive visual pickers.
- **`pick-ui-library`** (`.agents/skills/pick-ui-library`): Selects the best battle-tested UI primitives, drawers, toasts, and charts.

### 5. Advanced UI Critique & Refinement
- **`impeccable`** (`.agents/skills/impeccable`): Comprehensive UI critique and hardening by Paul Bakaus: typography, spacing, accessibility, UX copy, and design system alignment.
