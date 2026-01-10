# MChat

A modern chat application built with the TanStack ecosystem and Convex.

## Tech Stack
- **Runtime**: [Bun](https://bun.sh/)
- **Backend**: [Convex](https://convex.dev/)
- **Frontend Framework**: [React](https://react.dev/) + [Vite](https://vitejs.dev/)
- **Routing**: [TanStack Router](https://tanstack.com/router)
- **Styling**: [Tailwind CSS](https://tailwindcss.com/)
- **Icons**: [Lucide React](https://lucide.dev/)

## Getting Started

### Prerequisites
Make sure you have [Bun](https://bun.sh/) installed.

### Installation
```bash
bun install
```

### Development
Start the Convex backend and the Vite development server:

1. In one terminal, start Convex:
   ```bash
   bun x convex dev
   ```

2. In another terminal, start the frontend:
   ```bash
   bun --bun run dev
   ```

## Project Structure
- `convex/`: Backend schema and functions.
- `src/components/`: Reusable React components.
- `src/routes/`: File-based routes (TanStack Router).
- `.agent-rules/`: Guidelines for AI agents (Golden Rules: Use Bun, Use Tailwind).

## AI Agent Rules
This project has specific rules for AI agents. Please refer to [.agent-rules/README.md](.agent-rules/README.md) for more information.
- **Rule 1**: Always use `bun` instead of `npm`.
- **Rule 2**: Use Tailwind CSS for all styles.

## License
MIT
