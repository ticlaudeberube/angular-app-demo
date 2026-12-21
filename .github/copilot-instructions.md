# Angular 22 Workspace Instructions

## Build & Verification Commands
- Build: `npm run build`
- Test: `npm test`
- Lint: `npm run lint`
- Always run affected tests or `ng build` after generating or refactoring code.

## Architecture & Component Rules
- Use standalone components, directives, and pipes only (do NOT generate `NgModule`).
- Omit `standalone: true` in `@Component` decorators (it is the default).
- Rely on Angular 22's default `OnPush` change detection and zoneless rendering; never add `ChangeDetectionStrategy.Eager` or `zone.js` workarounds.
- Use `input()`, `input.required()`, `output()`, and `model()` instead of `@Input()` / `@Output()` decorators.
- Use `inject()` instead of constructor-based dependency injection.

## State, Templates & Styling
- Manage local state with `signal()`, derived state with `computed()`, and side effects with `effect()`. Never call `.mutate()` on signals.
- Use native control flow (`@if`, `@for` with `track`, `@switch`) instead of `*ngIf` or `*ngFor`.
- Use Signal Forms for new forms; use Angular Material (`@angular/material`) with Material 3 CSS design tokens (`--mat-sys-*`) or Angular Aria (`@angular/aria`) for custom headless controls.
- Keep TypeScript strict: never use `any` (prefer `unknown` or explicit interfaces).
