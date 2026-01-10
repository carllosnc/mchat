# Coding Standards

## Tech Stack
- **Runtime**: Bun
- **Framework**: React with Vite
- **Routing**: TanStack Router (File-based)
- **State management**: TanStack Store / React Query
- **Styling**: Tailwind CSS
- **Language**: TypeScript

## Guidelines
1. **Use Bun**: Always use `bun` instead of `npm` or `yarn` for package management and script execution.
2. **Use Tailwind CSS**: Use Tailwind CSS for 100% of the styling. Do not use ad-hoc vanilla CSS files or other styling libraries unless explicitly requested.
3. **File-based Routing**: New routes must be added to `src/routes`.
4. **Components**: Use functional components with hooks.
5. **Typing**: Ensure all new code is properly typed. Avoid `any`.
6. **Consistency**: Follow the existing naming conventions (camelCase for variables, PascalCase for components).
