# Intentional Error Catalog (100 Test Cases)

This repository contains **100 intentional error test cases** across 10 categories for testing static analyzers, linters, typecheckers, test runners, build pipelines, and CI/CD diagnostics.

## Summary

| No. | Error Category | Test Cases | ID Range |
| --- | --- | ---: | --- |
| 1 | Syntax errors | 10 | `ERR-SYN-01` .. `ERR-SYN-10` |
| 2 | Dependency / package errors | 10 | `ERR-DEP-01` .. `ERR-DEP-10` |
| 3 | Unit test failures | 15 | `ERR-UNIT-01` .. `ERR-UNIT-15` |
| 4 | Build / compilation errors | 10 | `ERR-BLD-01` .. `ERR-BLD-10` |
| 5 | Configuration errors | 10 | `ERR-CFG-01` .. `ERR-CFG-10` |
| 6 | Type errors | 10 | `ERR-TYP-01` .. `ERR-TYP-10` |
| 7 | Runtime errors | 10 | `ERR-RUN-01` .. `ERR-RUN-10` |
| 8 | Integration errors | 10 | `ERR-INT-01` .. `ERR-INT-10` |
| 9 | Linting / formatting errors | 5 | `ERR-LNT-01` .. `ERR-LNT-05` |
| 10 | Environment / CI workflow errors | 10 | `ERR-ENV-01` .. `ERR-ENV-10` |
| | **Total** | **100** | |

---

## 1. Syntax Errors (10)

| ID | File | Description |
| --- | --- | --- |
| `ERR-SYN-01` | `src/syntax/syn01-missing-paren.js` | Missing closing parenthesis in function parameter list |
| `ERR-SYN-02` | `src/syntax/syn02-unterminated-string.js` | Unterminated string literal |
| `ERR-SYN-03` | `src/syntax/syn03-unclosed-brace.js` | Unclosed curly brace in function body |
| `ERR-SYN-04` | `src/syntax/syn04-unexpected-token.js` | Unexpected arithmetic operator token (`+ *`) |
| `ERR-SYN-05` | `src/syntax/syn05-reserved-keyword.js` | Reserved keyword (`class`) used as variable identifier |
| `ERR-SYN-06` | `src/syntax/syn06-invalid-arrow.js` | Malformed arrow function (`=> =>`) |
| `ERR-SYN-07` | `src/syntax/syn07-invalid-jsx.tsx` | Unclosed/mismatched JSX `<span>` tag inside `<div>` |
| `ERR-SYN-08` | `src/syntax/syn08-invalid-json.json` | Unquoted JSON key and trailing comma |
| `ERR-SYN-09` | `src/syntax/syn09-invalid-css.css` | Missing CSS semicolon and unclosed rule block |
| `ERR-SYN-10` | `src/syntax/syn10-duplicate-export.js` | Duplicate `export default` in a single ES module |

## 2. Dependency / Package Errors (10)

| ID | File | Description |
| --- | --- | --- |
| `ERR-DEP-01` | `package.json` | Non-existent npm package (`nonexistent-ghost-pkg-xyz`) |
| `ERR-DEP-02` | `package.json` | Invalid semver range (`"lodash": ">>invalid..semver"`) |
| `ERR-DEP-03` | `package.json` | Peer/major version mismatch (`react-dom@17.0.2` with `react@19.2.3`) |
| `ERR-DEP-04` | `src/dependencies/dep04-uninstalled-pkg.ts` | Importing uninstalled package (`axios`) |
| `ERR-DEP-05` | `src/dependencies/dep05-bad-subpath.ts` | Importing invalid package subpath (`next/nonexistent-subpath`) |
| `ERR-DEP-06` | `package.json` | Missing local `file:` dependency (`file:./packages/does-not-exist`) |
| `ERR-DEP-07` | `package.json` | Unreachable/broken git dependency URL (`broken-git-dep`) |
| `ERR-DEP-08` | `src/dependencies/dep08-missing-named-export.ts` | Importing non-existent named export (`useNonExistentHook`) from `react` |
| `ERR-DEP-09` | `src/dependencies/dep09-missing-postcss-plugin.mjs` | Importing uninstalled PostCSS plugin (`autoprefixer`) |
| `ERR-DEP-10` | `package.json` | `"test": "jest"` script references `jest`, which is missing from `devDependencies` |

## 3. Unit Test Failures (15)

| ID | Test File | Implementation File | Failure Reason |
| --- | --- | --- | --- |
| `ERR-UNIT-01` | `tests/multiply.test.js` | `src/multiply.js` | `multiply(2, 3)` returns `7` (`a * b + 1`) instead of `6` |
| `ERR-UNIT-02` | `tests/unit/math.test.js` | `src/unit/mathUtils.js` | `subtract(10, 4)` returns `14` instead of `6` |
| `ERR-UNIT-03` | `tests/unit/math.test.js` | `src/unit/mathUtils.js` | `divide(10, 2)` returns `0.2` (`b / a`) instead of `5` |
| `ERR-UNIT-04` | `tests/unit/math.test.js` | `src/unit/mathUtils.js` | `isEven(4)` returns `false` instead of `true` |
| `ERR-UNIT-05` | `tests/unit/math.test.js` | `src/unit/mathUtils.js` | `clamp(15, 0, 10)` returns `15` instead of `10` |
| `ERR-UNIT-06` | `tests/unit/string.test.js` | `src/unit/stringUtils.js` | `capitalize("hello")` returns `"hello"` instead of `"Hello"` |
| `ERR-UNIT-07` | `tests/unit/string.test.js` | `src/unit/stringUtils.js` | `reverseString("abc")` returns `"abc"` instead of `"cba"` |
| `ERR-UNIT-08` | `tests/unit/string.test.js` | `src/unit/stringUtils.js` | `truncate("abcdef", 3)` returns `"abcdef"` instead of `"abc..."` |
| `ERR-UNIT-09` | `tests/unit/string.test.js` | `src/unit/stringUtils.js` | `countWords("one two three")` returns `1` instead of `3` |
| `ERR-UNIT-10` | `tests/unit/array.test.js` | `src/unit/arrayUtils.js` | `findMax([1, 9, 3])` returns `1` instead of `9` |
| `ERR-UNIT-11` | `tests/unit/array.test.js` | `src/unit/arrayUtils.js` | `unique([1, 1, 2, 3, 3])` does not deduplicate |
| `ERR-UNIT-12` | `tests/unit/array.test.js` | `src/unit/arrayUtils.js` | `sumArray([2, 4, 6])` returns `13` instead of `12` |
| `ERR-UNIT-13` | `tests/unit/validation.test.js` | `src/unit/validationUtils.js` | `isValidEmail("invalid-email")` returns `true` instead of `false` |
| `ERR-UNIT-14` | `tests/unit/validation.test.js` | `src/unit/validationUtils.js` | `calculateDiscount(100, 20)` returns `120` instead of `80` |
| `ERR-UNIT-15` | `tests/unit/validation.test.js` | `src/unit/validationUtils.js` | `formatCurrency(19.5)` returns `"$19.5"` instead of `"$19.50"` |

## 4. Build / Compilation Errors (10)

| ID | File | Description |
| --- | --- | --- |
| `ERR-BLD-01` | `src/build/bld01-missing-module.ts` | Unresolved local module import (`./nonexistent-helper`) |
| `ERR-BLD-02` | `src/build/bld02-missing-export.ts` | Missing named export (`nonExistentMathOp`) from local module |
| `ERR-BLD-03` | `app/broken-server/page.tsx` | React `useState` hook used in Server Component without `"use client"` |
| `ERR-BLD-04` | `src/build/bld04-server-fs-in-client.tsx` | Node built-in `fs` imported inside `"use client"` component |
| `ERR-BLD-05` | `src/build/bld05-circular-reexport.ts` | Conflicting star re-exports for `sharedValue` |
| `ERR-BLD-06` | `src/build/bld06-missing-css.tsx` | Missing CSS file import (`./missing-styles.css`) |
| `ERR-BLD-07` | `app/broken-ssr-dynamic/page.tsx` | `next/dynamic(..., { ssr: false })` used directly in Server Component |
| `ERR-BLD-08` | `app/api/broken-build/route.ts` | Invalid non-HTTP-method export in App Router `route.ts` |
| `ERR-BLD-09` | `src/build/bld09-isolated-modules-reexport.ts` | Re-exporting interface without `type` modifier under `isolatedModules` |
| `ERR-BLD-10` | `src/build/bld10-broken-css-import.css` | Unresolvable CSS `@import` and unknown `@apply` utility |

## 5. Configuration Errors (10)

| ID | File | Description |
| --- | --- | --- |
| `ERR-CFG-01` | `next.config.ts` | Invalid option types (`reactStrictMode: "yes"`, `images.domains` string), deprecated/unknown keys |
| `ERR-CFG-02` | `tsconfig.json` | Path alias `@missing/*` pointing to non-existent `./src/does-not-exist/*` |
| `ERR-CFG-03` | `.eslintrc.json` | Legacy config conflicting with `eslint.config.mjs` + invalid severity `"invalid-severity-level"` |
| `ERR-CFG-04` | `postcss.config.mjs` | Unknown PostCSS plugin `"postcss-nonexistent-plugin"` |
| `ERR-CFG-05` | `jest.config.js` | Invalid `testEnvironment`, missing `moduleNameMapper` target, `branches: 150` > 100 |
| `ERR-CFG-06` | `config/prettier.config.json` | Invalid Prettier schema values (`tabWidth: "four"`, `trailingComma: "always-invalid"`) |
| `ERR-CFG-07` | `Dockerfile` | Missing `COPY ./dist-missing` source, invalid `EXPOSE notaport`, invalid `CMD` script |
| `ERR-CFG-08` | `config/database.config.ts` | Negative pool/timeout values and invalid `sslMode` |
| `ERR-CFG-09` | `config/cors.config.ts` | Wildcard `origin: "*"` with `credentials: true` and invalid method `"FETCHH"` |
| `ERR-CFG-10` | `config/app.config.json` | Out-of-range TCP `port: 70000`, invalid `logLevel`, negative `apiTimeoutMs` |

## 6. Type Errors (10)

| ID | File | Description |
| --- | --- | --- |
| `ERR-TYP-01` | `src/types/typ01-primitive-mismatch.ts` | Assigning `string` to `number` |
| `ERR-TYP-02` | `src/types/typ02-missing-property.ts` | Missing required `email` property on `UserProfile` |
| `ERR-TYP-03` | `src/types/typ03-excess-property.ts` | Excess property `unknownRole` on `RoleConfig` |
| `ERR-TYP-04` | `src/types/typ04-null-undefined.ts` | Passing `string \| null` to `string` parameter |
| `ERR-TYP-05` | `src/types/typ05-wrong-return-type.ts` | Returning `number` from `Promise<string>` async function |
| `ERR-TYP-06` | `src/types/typ06-readonly-mutation.ts` | Mutating `readonly` interface property `id` |
| `ERR-TYP-07` | `src/types/typ07-generic-constraint.ts` | Violating `<T extends { id: number }>` generic constraint |
| `ERR-TYP-08` | `src/types/typ08-union-narrowing.ts` | Calling `.toUpperCase()` on unnarrowed `string \| number` |
| `ERR-TYP-09` | `src/types/typ09-implicit-any.ts` | Implicit `any` parameter under `strict: true` |
| `ERR-TYP-10` | `src/types/typ10-jsx-props-error.tsx` | Wrong JSX prop type (`count="ten"`) and missing required prop `label` |

## 7. Runtime Errors (10)

| ID | File | Description |
| --- | --- | --- |
| `ERR-RUN-01` | `src/runtime/run01-null-dereference.js` | `TypeError`: reading property of `null` |
| `ERR-RUN-02` | `src/runtime/run02-undefined-fn.js` | `TypeError`: invoking non-function object |
| `ERR-RUN-03` | `src/runtime/run03-reference-error.js` | `ReferenceError`: accessing undeclared identifier |
| `ERR-RUN-04` | `src/runtime/run04-range-error-recursion.js` | `RangeError`: stack overflow via infinite recursion |
| `ERR-RUN-05` | `src/runtime/run05-range-error-array.js` | `RangeError`: invalid negative array length |
| `ERR-RUN-06` | `src/runtime/run06-json-parse-crash.js` | `SyntaxError`: `JSON.parse` on invalid JSON string |
| `ERR-RUN-07` | `src/runtime/run07-unhandled-rejection.js` | Unhandled rejected Promise |
| `ERR-RUN-08` | `src/runtime/run08-const-reassignment.js` | `TypeError`: reassignment to `const` variable |
| `ERR-RUN-09` | `src/runtime/run09-uri-decode-error.js` | `URIError`: malformed percent-encoding in `decodeURIComponent` |
| `ERR-RUN-10` | `src/runtime/run10-missing-file-enoent.js` | `ENOENT`: synchronous read of non-existent file |

## 8. Integration Errors (10)

| ID | File | Description |
| --- | --- | --- |
| `ERR-INT-01` | `src/integration/int01-api-endpoint-mismatch.ts` | Client requests `/api/v1/users` vs server route `/api/users` |
| `ERR-INT-02` | `src/integration/int02-http-method-mismatch.ts` | Client sends `PUT` to `/api/users` which supports `GET`/`POST` |
| `ERR-INT-03` | `src/integration/int03-payload-schema-mismatch.ts` | Client sends `{ fullName }` vs expected `{ firstName, lastName }` |
| `ERR-INT-04` | `src/integration/int04-auth-header-mismatch.ts` | Client sends `X-API-Key` vs expected `Authorization: Bearer` |
| `ERR-INT-05` | `src/integration/int05-response-shape-mismatch.ts` | Client reads `response.results` vs server `{ data: { items } }` |
| `ERR-INT-06` | `src/integration/int06-content-type-mismatch.ts` | Client sends `text/plain` to `application/json` endpoint |
| `ERR-INT-07` | `src/integration/int07-db-column-mismatch.ts` | SQL query selects `user_email` vs schema column `email_address` |
| `ERR-INT-08` | `src/integration/int08-webhook-signature-mismatch.ts` | Compares SHA-256 HMAC against `sha1=` prefix |
| `ERR-INT-09` | `src/integration/int09-cache-serialization-mismatch.ts` | Writes `String(obj)` (`[object Object]`) while reader calls `JSON.parse` |
| `ERR-INT-10` | `src/integration/int10-queue-message-contract.ts` | Producer flat camelCase event vs consumer nested dot-case envelope |

## 9. Linting / Formatting Errors (5)

| ID | File | Description |
| --- | --- | --- |
| `ERR-LNT-01` | `src/add.js` | `no-unused-vars` (`unused` variable) |
| `ERR-LNT-02` | `src/lint/lnt02-prefer-const.js` | `prefer-const` (`let maxRetries` never reassigned) |
| `ERR-LNT-03` | `src/lint/lnt03-no-var-eqeq.js` | `no-var` and `eqeqeq` (`var` + `==`) |
| `ERR-LNT-04` | `src/lint/lnt04-formatting.js` | Inconsistent indentation, mixed quotes, missing semicolons, blank lines |
| `ERR-LNT-05` | `src/lint/lnt05-next-img-alt.tsx` | `@next/next/no-img-element` and `jsx-a11y/alt-text` (`<img>` without `alt`) |

## 10. Environment / CI Workflow Errors (10)

| ID | File | Description |
| --- | --- | --- |
| `ERR-ENV-01` | `.github/workflows/ci.yml` | Unsupported `node-version: 18` for Next.js 16 (requires `>= 20.9`) |
| `ERR-ENV-02` | `.github/workflows/ci.yml` | Runs missing `npm run typecheck` script and uninstalled `npm test` (`jest`) |
| `ERR-ENV-03` | `.github/workflows/ci.yml` | Uses deprecated/EOL `actions/checkout@v2` and `actions/upload-artifact@v2` |
| `ERR-ENV-04` | `.github/workflows/ci.yml` | `build` job depends on non-existent `needs: nonexistent_lint_job` |
| `ERR-ENV-05` | `.github/workflows/deploy.yml` | Invalid runner image `runs-on: ubuntu-99.04` |
| `ERR-ENV-06` | `.github/workflows/deploy.yml` | Runs `npm run build` before `npm ci` and uses unvalidated `MISSING_DEPLOY_TOKEN` |
| `ERR-ENV-07` | `.env.example` | Malformed key with spaces (`BAD ENV KEY`) and missing `DATABASE_URL` / `NEXTAUTH_SECRET` |
| `ERR-ENV-08` | `.env.test` | Conflicting `NODE_ENV=production` in `.env.test` + `ALLOW_PROD_DEBUG=true` |
| `ERR-ENV-09` | `src/env/env09-client-secret-leak.tsx` | Reading server-only `process.env.DATABASE_PASSWORD` in `"use client"` component |
| `ERR-ENV-10` | `src/env/env10-missing-env-check.ts` & `.env.local` | Unvalidated `PAYMENT_API_KEY` + invalid non-numeric `PORT=not-a-number` |
