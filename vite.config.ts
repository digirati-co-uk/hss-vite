import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import Inspect from "vite-plugin-inspect";
import iiif from "iiif-hss/vite-plugin";

// https://vite.dev/config/
export default defineConfig({
  plugins: [Inspect(), react(), iiif()],
});
