import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// Root user site: https://semuaide.github.io/
export default defineConfig({
  base: "/",
  plugins: [react()],
  build: { assetsInlineLimit: 0 },
});
