import { defineConfig } from "vite"
import react from "@vitejs/plugin-react"
import tailwindcss from "@tailwindcss/vite"
import path from "node:path"

export default defineConfig({
  plugins: [react(), tailwindcss()],
  resolve: {
    alias: {
      "@/components/ui/pac-landing": path.resolve(
        __dirname,
        "components/pac-landing/pac-landing.tsx"
      ),
      "@": path.resolve(__dirname, "src"),
    },
  },
})
