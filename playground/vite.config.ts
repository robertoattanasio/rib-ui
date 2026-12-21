import viteReact from "@vitejs/plugin-react";
import wyw from "@wyw-in-js/vite";
import { defineConfig } from "vite";

export default defineConfig({
  plugins: [wyw({ include: ["playground/**/*.{ts,tsx}"], prefixer: false }), viteReact()],
});
