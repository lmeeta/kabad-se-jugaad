# RULES.md: Code Style, Lint and Testing Rules

Companion to `SKILLS.md` (how to build) and `FEATURES.md` (what to build). These rules apply to every file an agent writes. If a rule here conflicts with `SKILLS.md`, **this file wins for style, lint and testing**; `SKILLS.md` wins for security and product rules.

---

## 1. Formatting (Prettier)

Formatting is automatic. Agents never hand-format or argue about style; they run the formatter.

**`.prettierrc`**
```json
{
  "semi": true,
  "singleQuote": false,
  "trailingComma": "all",
  "printWidth": 100,
  "tabWidth": 2,
  "useTabs": false,
  "arrowParens": "always",
  "endOfLine": "lf",
  "plugins": ["prettier-plugin-tailwindcss"]
}
```

Rules:
1. Run `npm run format` before every commit. CI fails on `npm run format:check`.
2. Two-space indent, LF line endings, UTF-8, a single trailing newline.
3. Double quotes in TS/TSX/JSON; no unused blank lines (max one in a row).
4. Tailwind classes are sorted by the Prettier plugin. Do not reorder by hand.
5. Add an `.editorconfig` (indent 2, LF, trim trailing whitespace) and a `.prettierignore` (`.next`, `node_modules`, `supabase/migrations` generated types, `public`).
6. SQL migrations: lowercase keywords, one statement per block, a comment header with purpose, and RLS policies in the same file as the table.
7. Markdown: ATX headings, fenced code blocks with a language tag.

## 2. Lint (ESLint)

Use ESLint flat config (`eslint.config.mjs`) with `eslint-config-next` (core-web-vitals and TypeScript) plus the rules below.

**Required rules (errors, not warnings)**
- `@typescript-eslint/no-explicit-any`: no `any` (use `unknown` and narrow). A single exception needs `// eslint-disable-next-line ... -- reason`.
- `@typescript-eslint/no-unused-vars` (ignore names starting with `_`).
- `@typescript-eslint/consistent-type-imports`: use `import type` for types.
- `@typescript-eslint/no-floating-promises` and `no-misused-promises`: every promise is awaited or handled.
- `eqeqeq`: always `===`.
- `no-console`: only `console.error` and `console.warn` in server code; none in components.
- `no-restricted-syntax` / `no-restricted-imports`:
  - Do not import `lib/supabase/admin` (service role client) from any file with `"use client"` or from `/components`.
  - Do not reference `process.env.SUPABASE_SERVICE_ROLE_KEY`, `RAZORPAY_KEY_SECRET` or `RAZORPAY_WEBHOOK_SECRET` outside `/lib` server modules and `/app/api`.
- `react-hooks/rules-of-hooks` and `react-hooks/exhaustive-deps`.
- `jsx-a11y` recommended set (labels, alt text, no positive tabindex, no click handlers on non-interactive elements).
- `react/no-danger`: no `dangerouslySetInnerHTML` unless the content is sanitised and the line carries a justification comment.
- `import/order` or `simple-import-sort`: external, then `@/` aliases, then relative, then styles.
- `no-restricted-syntax` for hard-coded user-facing strings in JSX (use `next-intl` keys). Where this cannot be enforced, reviewers check it.

**Process**
1. Run `npm run lint` and fix everything. Do not use `--no-verify`, `eslint-disable` for whole files, or `@ts-ignore`. Use `@ts-expect-error` with a reason only when unavoidable.
2. Warnings are treated as errors in CI (`--max-warnings 0`).
3. Never silence a lint rule to make a build pass; fix the cause or ask the human.

## 3. TypeScript

- `strict: true`, `noUncheckedIndexedAccess: true`, `noImplicitOverride: true`, `forceConsistentCasingInFileNames: true`.
- `npm run typecheck` (`tsc --noEmit`) must pass with zero errors.
- Public function and component props have explicit types; return types are explicit on exported functions.
- Prefer `type` for unions and props, `interface` only when extension is needed.
- Validate all external input (forms, webhooks, query strings) with Zod, and derive types from the schemas (`z.infer`).
- Use generated Supabase types; never hand-write table types.

## 4. Naming and structure

- Files and folders: `kebab-case`. React components: `PascalCase` exports, one main component per file.
- Variables and functions: `camelCase`. Constants: `UPPER_SNAKE_CASE` only for true constants.
- Database: tables plural `snake_case`, columns `snake_case`, boolean columns start with `is_` or `has_`.
- Server code in `/lib` and `/app/api`; UI in `/components`. No data fetching inside purely presentational components.
- Keep files focused: aim for under 250 lines per component and under 400 per module. Split before it grows.
- Functions do one thing; avoid deep nesting (max about 3 levels); return early.
- Do not leave dead code, commented-out code, or unused exports.
- No magic numbers or strings; name them as constants (for example donation limits, rate limits).

## 5. Comments and docs

- Comment **why**, not what. Code should read clearly without narration.
- Every `TODO` uses the approved markers: `TODO(CONTENT)`, `TODO(TRANSLATION-REVIEW)`, `TODO(LEGAL-REVIEW)`, `TODO(CA-REVIEW)`, `TODO(DEFINITION)`, `TODO(METHOD)`. No bare `TODO`.
- Exported helpers in `lib/` get a one-line JSDoc stating inputs, output and any side effects.
- Update the relevant file in `/docs` when you add an environment variable, a script or a manual step.

## 6. Git and commits

- Conventional commits: `feat:`, `fix:`, `chore:`, `docs:`, `refactor:`, `style:`, `perf:`. Imperative mood, under 72 characters.
- One feature or fix per commit and per pull request.
- Never commit `.env*` files (except `.env.example`), keys, real donor or beneficiary data, or database dumps.
- Pre-commit hook (Husky + lint-staged): Prettier and ESLint on staged files. Pre-push (or CI): `typecheck` and `build`.

## 7. Required scripts (`package.json`)

```json
{
  "scripts": {
    "dev": "next dev",
    "build": "next build",
    "start": "next start",
    "lint": "eslint . --max-warnings 0",
    "lint:fix": "eslint . --fix",
    "format": "prettier --write .",
    "format:check": "prettier --check .",
    "typecheck": "tsc --noEmit",
    "check": "npm run format:check && npm run lint && npm run typecheck && npm run build"
  }
}
```

**Before saying a task is done, run `npm run check` and fix every failure.**

## 8. Testing policy: no test cases

This project **does not use automated test cases.** The foundation has no developer to maintain them, and the build should stay small and simple.

**Agents must not:**
1. Create test files or folders (`*.test.ts`, `*.spec.ts`, `__tests__`, `/tests`, `/e2e`, `cypress`, `playwright`).
2. Add or configure test frameworks or related packages (Vitest, Jest, Playwright, Cypress, Testing Library, MSW, and similar).
3. Add `test` scripts, test CI jobs, coverage thresholds or snapshot files.
4. Write placeholder or "example" tests to satisfy a checklist.

**Quality is instead ensured by:**
- Strict TypeScript, ESLint, Prettier and a clean production build (`npm run check`).
- Zod validation at every boundary, and database constraints (`not null`, `check`, foreign keys, unique indexes) so bad data is rejected at the source.
- Row Level Security written alongside every table.
- A **manual verification note** in every task summary (section 9).
- Small, reviewable changes.

**Exception:** an agent may propose tests only for the payment webhook, receipt numbering or RLS policies in Phase 4 or Phase 1. It must ask the human first, and may not add tests unless the human explicitly approves in writing.

## 9. Manual verification (replaces tests)

Every task summary includes a short "How to verify" section with exact steps, covering whichever of these apply:

- **Role check (RLS):** try the action as anonymous, volunteer, team and admin; confirm that only the allowed roles succeed and personal data is never visible to anonymous users.
- **Forms:** submit with valid data, invalid data, an empty form, and a double-click on submit; confirm errors are clear and no duplicate records are created.
- **Mobile:** open at 380px width and on a throttled connection; check tap targets, readability and load time.
- **Languages:** switch to English, Hindi and Marathi; confirm no broken layout and that missing strings fall back to English.
- **Dashboard:** compare the displayed totals against a hand-calculated sample from the log; confirm the "last updated" date is correct and empty states look right.
- **Payments (Phase 4, test mode):** successful payment, failed payment, closing the tab before redirect, and a repeated webhook; confirm one receipt number is issued per payment.
- **Accessibility:** tab through the page by keyboard; confirm visible focus, labels and alt text.

For database changes, include the migration name and the exact steps to apply it locally.

## 10. Definition of done (style and checks)

- [ ] `npm run check` passes (format, lint, typecheck, build).
- [ ] No `any`, `@ts-ignore`, disabled lint rules or `console.log` left behind.
- [ ] No test files or test dependencies added.
- [ ] Strings are in the message files; TODO markers use the approved tags.
- [ ] A "How to verify" note is included in the task summary.
- [ ] No secrets, personal data or placeholder numbers shipped as real.
