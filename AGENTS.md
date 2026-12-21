# Agent Instructions

## Instruction File Boundaries
- Keep `AGENTS.md` and `.github/copilot-instructions.md` separate. Never merge, overwrite, or modify `.github/copilot-instructions.md`.
- Notify the user every time an Angular CLI MCP server (`ng mcp`) tool is invoked.
- Also read and follow all Angular 22 architectural, state, template, and build rules in `.github/copilot-instructions.md`.
- Always enforce this workspace's naming, scaffolding, and comment rules over generic templates or examples from global Agent Skills.

## Tooling & Scaffolding Workflow
- Never create new Angular files manually without confirming first.
- Always suggest the exact Angular CLI scaffolding command first (e.g., `ng generate component user-profile`) and wait for user approval before proceeding.
- Angular CLI is installed globally: always use `ng <command>` directly rather than `npx @angular/cli`.

## Naming Conventions
- Do **not** append `Component` to component class names (use `UserProfile` instead of `UserProfileComponent`).
- Do **not** append `Service` to service class names (use `Auth` instead of `AuthService`).

## Code Comments & Documentation Standards
- Add a concise summary comment explaining the main points for every generated code block.
- Check Angular's official API documentation for stability status: if generated code uses any experimental or developer preview APIs, list them in the comment using `🧪` for experimental features and `👁️` for developer preview features.
- End all code comments with a friendly emoji (such as `🐳` or `🍭`).
