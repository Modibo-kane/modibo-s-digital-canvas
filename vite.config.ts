import { defineConfig } from "vite";
import react from "@vitejs/plugin-react-swc";
import path from "path";
import { componentTagger } from "lovable-tagger";

// https://vitejs.dev/config/
export default defineConfig(({ mode }) => ({
  server: {
    host: "::",
    port: 8080,
    hmr: {
      overlay: false,
    },
  },
  plugins: [react(), mode === "development" && componentTagger()].filter(Boolean),
  resolve: {
    alias: {
      "@": path.resolve(import.meta.dirname, "./src"),
    },
  },
  build: {
    // Mêmes navigateurs que sous Vite 5 (vieux iPhone et Android inclus) : Vite 8 vise par défaut
    // des navigateurs plus récents.
    target: ["es2020", "edge88", "firefox78", "chrome87", "safari14"],
    cssTarget: ["es2020", "edge88", "firefox78", "chrome87", "safari14"],
    rollupOptions: {
      output: {
        // React et Framer Motion changent rarement : dans leurs propres fichiers, ils restent
        // en cache chez le visiteur quand seul le contenu du portfolio est mis à jour.
        manualChunks(id) {
          if (/node_modules\/(react|react-dom|scheduler)\//.test(id)) return "react";
          if (/node_modules\/(framer-motion|motion-dom|motion-utils)\//.test(id)) return "motion";
        },
      },
    },
  },
}));
