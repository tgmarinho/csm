import { defineConfig } from "astro/config";

export default defineConfig({
  site: "https://csmpsicologia.com",
  output: "static",
  compressHTML: true,
  build: {
    format: "preserve"
  }
});
