import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import seoPlugin from "./scripts/seo-plugin.mjs";

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react(), seoPlugin()],
  // Shim the global variable for browser compatibility
  define: {
    "process.env": {},
    global: {},
    // shown in the settings page
    __BUILD_DATE__: JSON.stringify(new Date().toISOString()),
  },
});
