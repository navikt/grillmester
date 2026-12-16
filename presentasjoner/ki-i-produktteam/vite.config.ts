import { lysark } from "@navikt/lysark/vite";
import react from "@vitejs/plugin-react";
import { defineConfig } from "vite";

export default defineConfig({
  // Relative asset paths, so the built deck works from any sub-path.
  base: "./",
  plugins: [react(), lysark()],
});
