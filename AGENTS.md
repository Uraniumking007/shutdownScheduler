## Project overview

This is a Tauri + Vite + React + TypeScript desktop app. The frontend is a React SPA built with Vite, styled with Tailwind CSS (and custom CSS), and uses shadcn-style component patterns. Tauri is used to package and run the application as a native desktop app.

## Setup & install

- **Package manager**: `bun` (use the existing `bun.lock` file).
- **Install dependencies**:
  - `bun install`
- **Node / toolchain expectations**:
  - Recent LTS Node.js.
  - Rust toolchain installed for Tauri (see official Tauri docs if missing).

## Common commands

- **Start frontend dev server only**:
  - `bun run dev`
- **Start full Tauri app in dev**:
  - `bun run dev:tauri`
- **Build frontend only**:
  - `bun run build`
- **Build Tauri bundle**:
  - `bun run build:tauri`
- **Preview built frontend**:
  - `bun run preview`

> When in doubt, prefer `bun` over `npm`, `pnpm`, or `yarn` in this repo.

## Code style & architecture

- **Language**: TypeScript with React functional components.
- **Components**:
  - Prefer **functional components**.
  - Avoid side effects in render; keep components presentational when possible.
  - Keep components and functions **short (< 50 lines ideally)**.
- **State management**:
  - Prefer local component state and simple hooks.
  - Avoid introducing new global state libraries unless explicitly required.
- **Immutability**:
  - Treat state and props as immutable; avoid in-place mutation.
- **File naming**:
  - **Components**: `PascalCase` (e.g. `ShutdownScheduler.tsx`).
  - **Files**: `kebab-case` where possible (e.g. `shutdown-scheduler.tsx`).
  - **Variables**: `camelCase`.
  - **Constants**: `SCREAMING_CASE`.
  - Keep names descriptive; no abbreviations unless domain-standard.
- **Project organization**:
  - Keep files under ~200–300 lines; consider extracting helpers/hooks when larger.
  - Avoid introducing new patterns or tech for an existing, working feature unless necessary; if you do, remove the old implementation to avoid duplication.

## TypeScript guidelines

- **Strictness**:
  - Enable and keep **TypeScript strict mode**.
- **Types vs interfaces**:
  - Prefer **interfaces** for object shapes.
  - Use `type` for unions and utility compositions.
- **`any` and `unknown`**:
  - Avoid `any` and `unknown` unless explicitly justified.
  - Prefer precise literal unions and generics when needed.
- **Enums**:
  - Use enums sparingly; prefer string literal unions.

## Styling & UI

- **Global styles**:
  - Tailwind CSS is available and should be the default for layout and spacing.
  - `globals.css` contains global resets/tokens; keep it cohesive and organized.
- **shadcn / Radix**:
  - Use shadcn-style components and Radix primitives where appropriate instead of re-inventing basic UI primitives.
- **Performance**:
  - Avoid unnecessary re-renders (memoize where it has clear benefit).
  - Lazy-load heavy components and assets when possible.

## Security & reliability

- **Input handling**:
  - Never trust client input; validate and sanitize all user-provided data.
  - Escape/encode any HTML-rendered content to prevent XSS.
- **Errors**:
  - Never swallow exceptions silently.
  - Use centralized error utilities where possible.
  - Always handle **loading** and **error** states for async flows.
- **Secrets & environment**:
  - Use environment variables securely; do **not** commit secrets.
  - Never overwrite `.env` automatically; ask the user before editing it.
- **Stack traces**:
  - Avoid leaking stack traces or sensitive details to end users in production.

## Performance guidelines

- **Rendering**:
  - Avoid heavy work in render; offload to hooks or background tasks where possible.
  - Use memoization (`React.memo`, `useMemo`, `useCallback`) judiciously for expensive computations or props passed deep down.
- **Data & caching**:
  - Cache expensive computations and repeated async calls where it makes sense.
  - For large data, prefer streaming or incremental UI updates over blocking.
- **Dependencies**:
  - Avoid giant dependencies for small tasks; prefer lightweight utilities.

## Error & edge-case handling

- **Async flows**:
  - Always represent `idle / loading / success / error` states in UI where applicable.
- **Centralization**:
  - Where possible, use shared helpers for error formatting, logging, and user-facing messages instead of duplicating logic.
- **Environment awareness**:
  - Code should account for **dev**, **test**, and **prod** environments; avoid dev-only shortcuts leaking into prod.

## Testing

- **General guidance**:
  - Write tests for all major functionality and new features.
  - When fixing bugs, add or update tests to cover the regression.
- **Types & lints as tests**:
  - Treat TypeScript and linting as part of the test suite; keep them passing.
- **E2E / integration**:
  - If/when end-to-end tests are added, update this section with concrete commands and locations.

## Agent workflow tips

- **Scope of changes**:
  - Focus on the areas of code relevant to the requested task.
  - Avoid touching unrelated code or refactoring broadly without need.
- **Patterns**:
  - Before introducing new patterns or technologies, exhaust options consistent with the existing implementation.
- **File size & structure**:
  - If a file grows beyond ~200–300 lines, consider extracting hooks, utilities, or smaller components.
- **Mocking**:
  - Only mock data in tests; never introduce stubs/fakes that affect dev or prod logic.

## How to contribute / finish a change

- **Before considering a change "done"**:
  - Ensure `bun run build` succeeds.
  - If tests are added, ensure all tests pass.
  - Fix any new TypeScript or linter errors you introduced.
- **Documentation**:
  - Update comments or small docs as needed, but avoid redundant narration comments; only document non-obvious intent, trade-offs, or constraints.
