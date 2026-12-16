# Kataaksh design system docs

React + Vite + npm, Tailwind v4, shadcn on Base UI, Motion. Reads `../kataaksh-design-system` directly, so there is nothing to sync.

```bash
npm install
npm run dev      # http://localhost:3007
npm run build
```

- **Human** view: live previews and rules. **Agent** view: the raw file an agent reads.
- `/demo` is a sample landing page built from the same components.
- Real components are in `src/components/kataaksh/`.
- `/examples/coldkeep` is a landing page and `/examples/voltyard` an interactive dashboard, both for made-up companies outside task management. They show how to use the system for another product. Code and facts are in `src/examples/`.
