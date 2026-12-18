/**
 * Jest configuration (CommonJS).
 *
 * The previous config used `export default` in a .js file while the package is
 * not marked as `"type": "module"`, so Node/Jest loaded it as CommonJS and the
 * ESM `import` statements in the test suites were never transformed, producing:
 *   SyntaxError: Cannot use import statement outside a module
 *
 * Fixes applied:
 *  - Export the config with `module.exports` (CommonJS) so Jest can read it.
 *  - Removed the invalid `ecmascript` option (not a real Jest option).
 *  - Added a `ts-jest` transform with `allowJs` so plain .js ESM test/source
 *    files are transpiled to CommonJS before running under Jest.
 */
/** @type {import('jest').Config} */
module.exports = {
  testEnvironment: "jsdom",
  moduleFileExtensions: ["js", "jsx", "ts", "tsx", "json"],
  transform: {
    "^.+\\.(t|j)sx?$": [
      "ts-jest",
      {
        useESM: false,
        isolatedModules: true,
        tsconfig: {
          allowJs: true,
          checkJs: false,
          esModuleInterop: true,
          module: "commonjs",
          moduleResolution: "node",
          target: "es2019",
          jsx: "react-jsx",
        },
      },
    ],
  },
  moduleNameMapper: {
    "^@/(.*)$": "<rootDir>/src/$1",
  },
  coverageThreshold: {
    global: {
      branches: 80,
    },
  },
};
