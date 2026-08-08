import { defineConfig } from "vite";
import react from "@vitejs/plugin-react-swc";
import tailwindcss from "@tailwindcss/vite";

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), tailwindcss()],
  resolve: {
    dedupe: ["react", "react-dom"],
    alias: {
      "@components": "/src/components/index",
      "@utils": "/src/utils",
      "@lang": "/src/assets/language/index",
      "@pages": "/src/pages",
      "@router": "/src/router/index",
      "@assets": "/src/assets",
      "@services": "/src/services/index",
      "@store": "/src/store/index",
      "@context": "/src/context/index",
      "@hooks": "/src/hooks/index",
      "@types": "/src/types",
      "@shared": "/shared",
    },
  },
  build: {
    rollupOptions: {
      output: {
        manualChunks: {
          react: [
            "react",
            "react-dom",
            "react-router-dom",
            "recoil",
            "recoil-persist",
          ],
          radix: ["@radix-ui/react-slot"],
          utils: [
            "axios",
            "class-variance-authority",
            "input-otp",
            "moment-jalaali",
          ],
          tailwind: ["tailwind-merge", "clsx"],
        },
      },
    },
  },
});
