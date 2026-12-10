<div align="center">

  <a href="https://intense-ui.vercel.app">
    <img src="./apps/web/public/repoImage.png" alt="Intense UI" width="1200" height="630" />
  </a>

**Animated React & Tailwind CSS components, micro-interactions, and copy-paste registry primitives for modern web apps.**

[![Next.js](https://img.shields.io/badge/Next.js-0a0a0a?logo=nextdotjs&logoColor=FF0084)](https://nextjs.org/)
[![Tailwind](https://img.shields.io/badge/Tailwind_CSS-0a0a0a?logo=tailwindcss&logoColor=FF0084)](https://tailwindcss.com/)
[![JavaScript](https://img.shields.io/badge/JavaScript-0a0a0a?logo=javascript&logoColor=FF0084)](https://developer.mozilla.org/en-US/docs/Web/JavaScript)
[![TypeScript](https://img.shields.io/badge/TypeScript-0a0a0a?logo=typescript&logoColor=FF0084)](https://www.typescriptlang.org/)
[![Shadcn](https://img.shields.io/badge/shadcn-registry-FF0084?labelColor=0a0a0a)](https://ui.shadcn.com/)
[![License](https://img.shields.io/badge/license-MIT%20%2B%20Commons%20Clause%20%2B%20Attribution-0a0a0a?labelColor=0a0a0a&color=FF0084)](./LICENSE)
[![PRs Welcome](https://img.shields.io/badge/PRs-welcome-brightgreen.svg)](./CONTRIBUTING.md)

[Website](https://intense-ui.vercel.app) · [Components](https://intense-ui.vercel.app/docs/components) · [Installation](https://intense-ui.vercel.app/docs/installation) · [MCP Setup](https://intense-ui.vercel.app/mcp)

</div>

---

## Overview

**Intense UI** is an open-source collection of interactive React components built with **TypeScript**, **Tailwind CSS**, and **Framer Motion**. Every component is designed for Core Web Vitals, strict accessibility, and effortless copy-paste or CLI installation into your codebase.

- **Interactive Playground Studio** — Customize variants, sizes, colors, and micro-interactions live and copy generated TypeScript code.
- **Registry & Package Ready** — Install individual components via the `shadcn` CLI registry or import directly from the `intense-ui` package.
- **MCP Support** — Connect your AI coding assistant directly to the Intense UI registry via `/mcp`.
- **Zero-Bloat Architecture** — Pure presentation components, centralized SVG assets, and strict TypeScript types.

---

## Quick Start

### Install via `shadcn` CLI

Add any component directly into your project from the Intense UI registry:

```bash
npx shadcn@latest add https://intense-ui.vercel.app/registry/button.json
```

Replace `button` with any component slug (e.g. `scratch-card`, `emoji-reaction`, `signature-pad`, `recorder`, `github-activity`).

### Install as a Package

```bash
npm install intense-ui framer-motion lucide-react clsx tailwind-merge
```

```tsx
import { Button } from "intense-ui";

export default function App() {
  return (
    <Button variant="confirmation" confirmAction="delete" confirmType="hold" />
  );
}
```

### AI / MCP Integration

Point your MCP-compatible editor (Cursor, Claude Code, VS Code, Antigravity) to the Intense UI registry endpoint documented at [`intense-ui.vercel.app/mcp`](https://intense-ui.vercel.app/mcp).

---

## Components

| Component | Description | Slug |
| --- | --- | --- |
| **Accordion** | Expandable content sections with smooth spring transitions | `accordion` |
| **Barcode / QR Code** | Built-in encoders for QR, Data Matrix, Code 128, Code 39, and EAN-13 | `barcode` |
| **Breadcrumb** | Collapsible hierarchical navigation trail with icons & dropdowns | `breadcrumb` |
| **Button** | Multi-variant button with Pill, Icon, and Hold-to-Confirm liquid wave modes | `button` |
| **Color Grid** | Interactive palette swatches with custom picker & drag support | `color-grid` |
| **Emoji Reaction** | Floating reaction bar with 1,223-emoji searchable bundle & 3D burst | `emoji-reaction` |
| **Github Activity** | Interactive 2D & 3D GitHub contribution heatmap | `github-activity` |
| **Nav Bar** | Animated navigation bar with shared-element indicator | `nav-bar` |
| **Progress** | Linear and circular progress indicators | `progress` |
| **Recorder** | Dynamic Island-inspired audio/video recorder studio | `recorder` |
| **Scratch Card** | Canvas scratch-to-reveal card (Gift Ribbon, Stitched Gold, Ticket, Holographic) | `scratch-card` |
| **Signature Pad** | Smooth canvas signature capture with export & color presets | `signature-pad` |
| **Slider** | Tactile range slider with live value feedback | `slider` |
| **Step Carousel** | Animated multi-step showcase carousel | `step-carousel` |
| **Switch** | Spring-animated toggle switch with icon & size variants | `switch` |
| **Timer** | Interactive timer & stopwatch with Dynamic Island and contour ring modes | `timer` |
| **Tooltip** | Accessible hover & focus tooltip | `tooltip` |

---

## Local Development

```bash
# 1. Clone the repository
git clone https://github.com/dkhandelwal2/intense-ui.git
cd intense-ui

# 2. Install dependencies
npm install

# 3. Start the web app
npm run dev
```

### Useful Scripts

```bash
npm run build:registry --workspace=intense-ui   # Sync UI components into packages/registry
npm run typecheck                               # Run TypeScript typechecking
npm test                                        # Run Vitest unit tests
npm run lint                                    # Run ESLint
npm run check:imports                           # Check for unused imports
npm run build                                   # Build web app & intense-ui package
```

---

## Contributing

Contributions, bug reports, and new component ideas are always welcome! Please read [CONTRIBUTING.md](./CONTRIBUTING.md) and [ENGINEERING_RULES.md](./ENGINEERING_RULES.md) before opening a pull request.

## License

Licensed under **MIT + Commons Clause v1.0 + Attribution**. See [LICENSE](./LICENSE) for full terms.

## Contact

- Issues & Pull Requests: [GitHub Issues](https://github.com/dkhandelwal2/intense-ui/issues)
- Email: [intenseui.official@gmail.com](mailto:intenseui.official@gmail.com)

---

<div align="center">
  <a href="https://intense-ui.vercel.app">
    <img src="./apps/web/public/logo-icon.png" alt="intense Logo" width="60" />
  </a>
  <br /><br />
  <p>
    Made with ❤️ from India
  </p>
</div>
