# Stack setup

For a new project only. To update an app that exists, use `existing-app.md`.

React + Vite + TypeScript, npm, Tailwind v4, shadcn on Base UI, Motion. No Next.js.

```bash
npm create vite@latest my-app -- --template react-ts
cd my-app
npm i motion torph lucide-react @base-ui/react class-variance-authority clsx tailwind-merge tw-animate-css
npm i -D tailwindcss @tailwindcss/vite
```

`vite.config.ts`
```ts
import path from "node:path";
import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";

export default defineConfig({
  plugins: [react(), tailwindcss()],
  resolve: { alias: { "@": path.resolve(import.meta.dirname, "src") } },
});
```

Add the same alias to `tsconfig.json` and `tsconfig.app.json` (`"paths": { "@/*": ["./src/*"] }`), then run `npx shadcn@latest init` and add components as you need them.

## Theme
Copy `tokens/`, `assets/` and the two `templates/shadcn-*.css` files into `src/kataaksh/`, keeping the folders side by side so the font paths resolve. Put the templates in `src/kataaksh/templates/`.

`src/index.css`
```css
@import "tailwindcss";
@import "tw-animate-css";
@import "./kataaksh/templates/shadcn-variants.css";
@import "./kataaksh/templates/shadcn-kataaksh.css";
```
Remove the `:root`, `.dark` and `@theme` blocks that shadcn generated. The Kataaksh theme replaces them.

## Both themes
The tokens hold light and dark. Put this in the `<head>` of `index.html`, before anything is drawn:
```html
<script>
  try {
    const t = localStorage.getItem("theme");
    if (t === "dark" || (!t && matchMedia("(prefers-color-scheme: dark)").matches)) document.documentElement.classList.add("dark");
  } catch {}
</script>
```
To switch, toggle `dark` on `<html>` and save the choice. Tailwind's `dark:` works with the same class.

## Motion root
```tsx
import { MotionConfig } from "motion/react";

<MotionConfig reducedMotion="user" transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}>
  <App />
</MotionConfig>
```

## shadcn adjustments
| Component | Change |
|---|---|
| Button | 600 weight. Add `xl`: 52px, radius 15, 18px/650 |
| Switch | 36 by 20 with 2px padding, thumb 16px moving `translate-x-full`. No border |
| Popover, Dropdown menu | `sideOffset={6}` |
| Tooltip | Ink fill |
| Dialog | Radius 20 |
| Badge | Use Status pill, Tag or Badge from the specs instead |

## Pick one library per job
Rich text: Tiptap. Reordering one list: Motion `Reorder`. Large tables: TanStack Table. Highlighted code: Shiki. Changing numbers and short labels: Torph (`import { TextMorph } from "torph/react"`). Toasts: Sonner. Command menu: cmdk. Drag and drop: dnd-kit. Long lists: TanStack Virtual. Charts: plain SVG first, then Recharts.
