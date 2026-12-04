---
name: improve-lumus-financas
description: Improve, implement, fix, refactor, review, or document the Lumus Financas app in /programacao/finances-app using the live Arquitetura.md and the Arquitetura/ vault as the source of truth. Use when Codex works on this Expo/React Native/Firebase finance app, especially tasks involving screens, Firebase functions, navigation, monetary logic, recurring expenses/gains, banks, investments, tags, theme/style, notifications, or vault documentation updates.
---

# Improve Lumus Financas

## Goal

Improve the app without drifting from the documented architecture. Treat `/programacao/finances-app/Arquitetura.md` and the `Arquitetura/` vault as live project rules, not as optional context.

## Required Workflow

1. Work from `/programacao/finances-app` unless the user explicitly points elsewhere.
2. Read `/programacao/finances-app/Arquitetura.md` in full before changing code.
3. Use the task map inside `Arquitetura.md` to choose the relevant vault file(s) under `/programacao/finances-app/Arquitetura`.
4. Follow relevant `[[wiki-links]]` from those vault files when they affect the requested behavior.
5. If the requested feature or behavior is not documented, inspect the code and adjacent vault notes, make the smallest compatible decision, and document it. Ask only when a product decision cannot be inferred safely.
6. Inspect the existing code paths before editing; prefer local patterns over new abstractions.
7. Before editing, identify which code files and which vault docs need to change.
8. After editing, update the matching vault doc when behavior, flow, architecture, or business rules changed.
9. Update the `Active Context` section in `Arquitetura.md` with the current work when the change affects code or docs.
10. Run `npm run lint:styles` for every UI change, then the smallest meaningful type/test/build validation. The full gate is `npm run check`; report any platform validation that could not be run.

## Project Shape

- `app/`: Expo Router routes. Keep route files thin and delegate real screen work to `screens/`.
- `screens/`: screen logic and UI composition.
- `functions/`: Firebase/Firestore operations and business persistence.
- `components/ui/`: Gluestack generated primitives. Edit manually only with clear need.
- `design-system/`: canonical visual tokens, Tailwind class contracts, third-party adapters, and registered style exceptions.
- `components/shared/`: platform-neutral implementations shared by the web and native adapters.
- `components/uiverse/`: custom domain UI components.
- `contexts/`: app contexts such as auth, theme, and value visibility.
- `hooks/`: shared hooks such as `useHomeScreenData` and `useScreenStyle`.
- `utils/`: calculations, notifications, navigation helpers, and shared business utilities.
- `types/`: TypeScript declarations.

## Critical Rules

- Store and calculate monetary values in cents as integers. Convert to reais only at display boundaries.
- Do not use floating-point math for financial values.
- Keep `expense` and `gain` as real transactions that enter totals.
- Keep `transfer_out`, `transfer_in`, `investment_deposit`, and `investment_redemption` excluded from gain/expense totals through `shouldIncludeMovementInGainExpenseTotals()` in `utils/monthlyBalance.ts`.
- Use `secondaryApp`/`secondaryAuth` for creating users. Do not create users with the primary Firebase app because it logs out the current user.
- For recurring expenses/gains, use cycle keys in `YYYY-MM` format via `getCycleKeyFromDate()`.
- Marking a recurring item as paid/received must create a real Firestore transaction, not only flip a flag.
- Bank balance comes from the latest `MonthlyBalance` snapshot plus later movements. New banks must get an initial `MonthlyBalance`.
- Tailwind/NativeWind is the mandatory presentation API. Use semantic tokens and reusable variants from `design-system/` or `components/ui/`.
- Do not add inline visual styles, `StyleSheet.create`, component CSS, raw colors, arbitrary values, or Tailwind `!` utilities unless a platform/library API cannot consume `className`. Register every exception in `design-system/style-exceptions.json`.
- `useScreenStyles()` is a compatibility facade for runtime theme, safe area and dimensions. Do not add visual tokens or new consumers to it; import class contracts from `design-system/` in new code.
- Keep the verified NativeWind 4.2.1, Tailwind 3.4.18 and Gluestack 3.0.12 combination. Do not apply Tailwind 4/NativeWind 5 setup guidance without a separate, validated migration because that combination previously caused a blank screen.
- Primary yellow actions always use the dark `lumus-on-accent` foreground. Do not use white text on `lumus-accent`.
- Shared controls use a 44 px minimum touch target, `rounded-control`, a visible `lumus-focus` ring, explicit invalid/disabled states and semantic success/warning/error colors.
- Use `cn()` from `lib/utils.ts` when composing or overriding reusable class sets so `tailwind-merge` resolves conflicts deterministically.
- Add any dynamic Tailwind classes to `tailwind.config.js` safelist when needed.
- Keep custom domain components in `components/uiverse/`, not in generated Gluestack primitives unless the task explicitly requires it.
- For local notifications, respect the documented Expo Go/build limitations, versioned Android channels, concrete Android reminder dates, and `app/_layout.tsx`/`utils/localNotifications.ts` initialization path.

## Design Audit Workflow

For cross-screen visual work, update `Arquitetura/Auditoria de Design.md` after each phase. Inventory routes and both platform variants before editing; record each finding with severity, cause, correction, validation and residual risk. Review normal, loading, empty, error, success, invalid, disabled, focus, hover/pressed and long-content states. Preserve cents, permissions, Firebase contracts and navigation while changing presentation.

The architecture order is: Tailwind tokens, global theme, Gluestack primitives, composed components, shells, finance-domain components, then screens. Fix the earliest shared layer that owns a mismatch. Mantine/Expo DOM, SVG, WebGL, native status bar, animation drivers and runtime data colors may need resolved style values; keep those values in `design-system/tokens.ts`, `design-system/mantine.ts` or `design-system/native-styles.ts`.

## Documentation Rules

Use the vault as part of the deliverable, not as a separate cleanup task.

- If an existing feature changes, update the corresponding file in `Arquitetura/`.
- If a new module or feature is created, create a new vault file using the pattern documented in `Arquitetura.md`.
- If a change makes an existing vault statement false, fix that doc in the same pass.
- Use `[[wiki-links]]` for related vault files.
- Use PascalCase with spaces for new vault filenames when following the project convention.
- Add short code comments only for non-obvious behavior that depends on a vault rule, and reference the relevant vault concept.

## Implementation Guidance

Prefer small, coherent changes. Avoid unrelated refactors. Preserve user changes already present in the worktree. When uncertain whether a behavior is intentional, check the relevant vault file before deleting or rewriting it.

For frontend/UI work, keep the app tool-like and efficient: dense enough for repeated finance workflows, consistent with existing Gluestack/NativeWind patterns, and free of decorative layouts that do not help the task.

For review tasks, lead with bugs, risks, behavioral regressions, and missing tests. Tie findings to both code and vault rules where applicable.
