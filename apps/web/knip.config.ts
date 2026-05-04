import type { KnipConfig } from "knip";

const config: KnipConfig = {
  entry: ["src/main.tsx", "vite.config.ts"],
  project: ["src/**/*.{ts,tsx}"],
  ignoreDependencies: [
    // Used by root-level eslint.config.mjs and stylelint.config.mjs
    "@eslint/js",
    "eslint-plugin-react-hooks",
    "typescript-eslint",
    "stylelint-config-standard",
  ],
};

export default config;
