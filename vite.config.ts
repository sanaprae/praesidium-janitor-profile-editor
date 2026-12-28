import tailwindcss from "@tailwindcss/vite";
import { defineConfig } from "vite";

// Relative base so the built site works from any static path — a GitHub
// Pages project subpath (user.github.io/praesidium-janitor-profile-editor/),
// a plain folder on any static host, or an unlisted private link —
// without rebuilding for the URL it lands on.
export default defineConfig({
  base: "./",
  plugins: [tailwindcss()],
  esbuild: { jsx: "automatic" },
});
