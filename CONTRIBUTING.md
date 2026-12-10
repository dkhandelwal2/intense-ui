# Contributing to Intense UI

Thank you for considering contributing to **Intense UI**! Whether you're fixing a bug, improving documentation, or adding a brand-new animated component, your help is appreciated.

Please also review [ENGINEERING_RULES.md](./ENGINEERING_RULES.md) before submitting code.

---

## Repository Structure

```text
intense-ui/
├── apps/web/                         # Next.js 16 documentation, showcase & playground app
│   └── src/
│       ├── assets/svg/               # Centralized SVG icons & animated illustrations
│       ├── components/ui/<slug>/     # Pure UI presentation components
│       ├── components/showcases/     # Interactive previews, code generators & Playground Studio
│       └── config/component-docs/    # Component prop tables, usage & TOC examples
└── packages/registry/                # Published `intense-ui` package & shadcn CLI registry
    ├── registry-config.json          # Enabled/drafted component manifest
    ├── src/index.ts                  # Package barrel exports
    └── __tests__/                    # Vitest component & encoder unit tests
```

---

## Getting Started

1. **Fork & clone** the repository:
   ```bash
   git clone https://github.com/<your-username>/intense-ui.git
   cd intense-ui
   ```
2. **Install dependencies**:
   ```bash
   npm install
   ```
3. **Run the dev server**:
   ```bash
   npm run dev
   ```

---

## Adding a New Component

1. **Create the UI component** under `apps/web/src/components/ui/<slug>/`:
   - `types.ts` — Strict TypeScript interfaces (no `any`).
   - `constants.ts` — Size tokens, presets, and defaults.
   - `<slug>.tsx` — Component implementation (keep files focused and under ~200 lines).
   - `index.tsx` — Barrel exports.
   - Place any custom SVG illustrations or icons in `apps/web/src/assets/svg/` and export from `apps/web/src/assets/svg/index.ts`.
2. **Register the component** in:
   - `packages/registry/registry-config.json` (`"enabled": true`)
   - `packages/registry/src/index.ts`
3. **Add docs, showcase & preview**:
   - `apps/web/src/config/component-docs/<slug>.tsx` + `index.ts`
   - `apps/web/src/config/component-icons.tsx`
   - `apps/web/src/components/showcases/<slug>/` + `showcases/registry.tsx`
   - `apps/web/src/components/showcases/playground-studio/<slug>-playground-studio.tsx` + `index.ts`
   - `apps/web/src/components/component-previews.tsx`
   - `apps/web/src/components/components-showcase/constants.ts`
4. **Add unit tests** in `packages/registry/__tests__/components/<slug>.test.tsx`.
5. **Sync the registry** before running tests:
   ```bash
   npm run build:registry --workspace=intense-ui
   ```

---

## Pull Request Checklist

Before opening a PR, please ensure all checks pass with zero errors:

```bash
npm run build:registry --workspace=intense-ui
npm run typecheck
npm test
npm run lint
npm run build
```

- Keep PRs focused on a single feature or fix.
- Include screenshots or short recordings for visual/motion changes.
- Verify both light/dark themes and mobile/desktop viewports.
