{
  "root": true,
  "env": {
    "es2022": true,
    "browser": false,
    "node": true
  },
  "parserOptions": {
    "ecmaVersion": "latest",
    "sourceType": "module"
  },
  "extends": [
    "eslint:recommended",
    "prettier"
  ],
  "plugins": [],
  "rules": {
    // Core VectorRen expectations
    "no-unused-vars": ["warn", { "argsIgnorePattern": "^_" }],
    "no-undef": "error",
    "no-var": "error",
    "prefer-const": "error",

    // Clean, predictable imports
    "no-duplicate-imports": "error",

    // Avoid accidental async complexity in tests
    "require-await": "warn",

    // Keep code readable for humans and assistants
    "no-multi-spaces": "warn",
    "no-trailing-spaces": "warn",

    // SVG-heavy tests benefit from explicit returns
    "consistent-return": "warn"
  },
  "overrides": [
    {
      "files": ["**/*.spec.js"],
      "env": {
        "vitest": true
      },
      "rules": {
        // Test files often use unused variables for Given/When/Then structure
        "no-unused-vars": "off"
      }
    }
  ]
}
