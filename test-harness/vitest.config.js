import { defineConfig } from "vitest/config";

export default defineConfig({
  test: {
    environment: "jsdom",

    // Ensures consistent SVG + DOM behavior across platforms
    setupFiles: ["./src/setup/vitest-dom-setup.js"],

    // Clear, readable test output
    reporters: ["default"],

    // Makes Given/When/Then test names easier to scan
    sequence: {
      shuffle: false,
    },

    // Avoids accidental parallelism issues with DOM/SVG tests
    isolate: true,

    // Ensures stable snapshots for SVG-heavy tests
    snapshotFormat: {
      printBasicPrototype: false,
    }
  }
});
