import { defineConfig } from "vite";
import react from "@vitejs/plugin-react-swc";
import tailwindcss from "@tailwindcss/vite";

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), tailwindcss()],
  resolve: {
    alias: {
      "@components": "/src/components/index",
      "@utils": "/src/utils",
      "@lang": "/src/assets/language/index",
      "@pages": "/src/pages",
      "@router": "/src/router/index",
      "@assets": "/src/assets",
      "@services": "/src/services/http/index",
      "@store": "/src/store/index",
      "@context": "/src/context/index",
      "@hooks": "/src/hooks/index",
    },
  },
});
