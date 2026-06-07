import { defineConfig } from "vite";
import { resolve } from "node:path";

export default defineConfig({
  build: {
    lib: {
      entry: resolve(import.meta.dirname, "src/widget.js"),
      name: "AMDChatbotWidget",
      formats: ["iife"],
      fileName: () => "chatbot-widget.js",
    },
    outDir: "dist",
    emptyOutDir: true,
    cssCodeSplit: false,
  },
});

