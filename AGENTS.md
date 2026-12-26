<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->

<!-- BEGIN:project-frontend-preferences -->

## Shakir Barkati Portfolio — Approved Frontend Architecture

These preferences were explicitly approved by the project owner. Follow them for future frontend work unless the owner changes them.

### 1. Design tokens: Hybrid Architecture
- Use Tailwind CSS v4 `@theme` for primitive tokens that should generate utilities, including brand colors and the shared spacing/typography scales where appropriate.
- Use CSS `:root` custom properties for semantic tokens, runtime/theming values, and values that do not need Tailwind utility generation.
- Keep a layered token model: primitive/brand tokens → semantic tokens → component-level tokens → components.
- Components should consume semantic/component tokens rather than repeating raw brand hex values or recurring arbitrary values.
- Do not mechanically remove every `px` value. Retain justified one-off geometry, borders, and media-query breakpoints; centralize recurring design decisions.

### 2. Component styling: Hybrid
- Use Tailwind utilities for standard layout and styling.
- Use CVA for reusable component variants and states; retain and extend the existing CVA pattern where appropriate.
- Use CSS Modules or scoped/custom CSS for complex layouts and interactions where utility classes become difficult to maintain.
- Reuse the existing `cn()` utility and established component conventions. Avoid adding styling dependencies without a demonstrated need.

### 3. State and data: Hybrid
- Prefer Next.js Server Components and server-side data handling by default.
- Use Server Actions or Route Handlers where appropriate to the operation and security boundary.
- Use local React state for isolated client interactions.
- Introduce Zustand only when genuinely shared client state justifies it.
- Introduce TanStack Query only when client-side server-state caching, synchronization, or refetching requirements justify it. Do not add state libraries pre-emptively.

### 4. Toast and error UI: Hybrid
- Use accessible inline field errors and form-level validation/error/success states for forms.
- Use Sonner for global transient notifications where appropriate.
- Do not rely on toast notifications as the only way to communicate validation errors.
- Preserve consistent visual styling and accessible announcements.

### 5. Refactoring and repository workflow
- Before code changes, inspect the current target branch, repository structure, relevant installed Next.js documentation, existing components, and design system.
- Preserve the existing approved homepage UI, layout, project-list presentation, and working functionality. Refactor architecture without unsolicited redesign.
- Make changes incrementally and verify affected functionality, TypeScript, lint, production build, responsive behavior, and accessibility where tooling permits.
- Keep all portfolio repository changes on `feature/split-layout` by default. Never modify or commit directly to `main` unless the owner explicitly asks and gives permission.
- Do not perform destructive Git operations or remove working features without explicit approval.
- Before starting implementation after an audit, present the migration plan and confirm the concrete implementation scope with the owner.

<!-- END:project-frontend-preferences -->
