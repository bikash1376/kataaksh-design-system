import path from "node:path";
import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";

// The skill folder is the single source of truth. The site reads it directly, so edits hot-reload.
const skill = path.resolve(import.meta.dirname, "../kataaksh-design-system");

export default defineConfig({
  plugins: [react(), tailwindcss()],
  resolve: { alias: { "@skill": skill, "@": path.resolve(import.meta.dirname, "src") }, dedupe: ["react", "react-dom", "lucide-react"] },
  server: { port: 3007, strictPort: true, fs: { allow: [import.meta.dirname, skill] } },
  build: { chunkSizeWarningLimit: 1500 },
});
