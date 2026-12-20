import { defineConfig } from "astro/config";
import react from "@astrojs/react";
import tailwind from "@astrojs/tailwind";

export default defineConfig({
  site: "https://prashantdev13.github.io",
  base: "/the-prashant-dev",
  integrations: [react(), tailwind()],
});
