import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";
import path from "path";

export default defineConfig({
  plugins: [react(), tailwindcss()],
  // Reuse the repo-root .env (VITE_SUPABASE_URL / VITE_SUPABASE_ANON_KEY).
  envDir: path.resolve(__dirname, "../.."),
  resolve: {
    alias: {
      "@generick/shared": path.resolve(__dirname, "../../packages/shared/src/index.ts"),
    },
  },
  // The kiosk uses 5173, so the website uses 5174.
  server: { host: true, port: 5174, strictPort: true },
});
