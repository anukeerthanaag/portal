import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
// Removed @tailwindcss/vite - use PostCSS config instead

export default defineConfig({
  plugins: [react()],
  server: {
    proxy: {
      '/api': {
        target: 'http://localhost:5000',
        changeOrigin: true,
      },
    },
  },
});
