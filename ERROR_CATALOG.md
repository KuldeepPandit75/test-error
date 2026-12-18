# Intentional Error Catalog (20 Test Cases)

This repository contains **20 intentional errors** matching the recommended distribution across 6 categories.

## Summary

| Error Category | Count | Difficulty | ID Range |
| --- | ---: | --- | --- |
| Syntax errors | 3 | Easy | `ERR-SYN-01` .. `ERR-SYN-03` |
| Type errors | 4 | Easy–Medium | `ERR-TYP-01` .. `ERR-TYP-04` |
| Dependency errors | 3 | Medium | `ERR-DEP-01` .. `ERR-DEP-03` |
| Unit test / Logic errors | 4 | Medium | `ERR-UNIT-01` .. `ERR-UNIT-04` |
| Build / Configuration errors | 3 | Medium–Hard | `ERR-BLD-01` .. `ERR-BLD-03` |
| Runtime errors | 3 | Medium–Hard | `ERR-RUN-01` .. `ERR-RUN-03` |
| **Total** | **20** | | |

---

## 1. Syntax Errors (3 — Easy)

| ID | File | Description |
| --- | --- | --- |
| `ERR-SYN-01` | `src/syntax/syn01-missing-paren.js` | Missing closing parenthesis in function parameter list |
| `ERR-SYN-02` | `src/syntax/syn02-unterminated-string.js` | Unterminated string literal |
| `ERR-SYN-03` | `src/syntax/syn03-unclosed-brace.js` | Unclosed curly brace in function body |

## 2. Type Errors (4 — Easy–Medium)

| ID | File | Description |
| --- | --- | --- |
| `ERR-TYP-01` | `src/types/typ01-primitive-mismatch.ts` | Assigning `string` to `number` |
| `ERR-TYP-02` | `src/types/typ02-missing-property.ts` | Missing required `email` property on `UserProfile` |
| `ERR-TYP-03` | `src/types/typ03-null-undefined.ts` | Passing `string \| null` to `string` parameter under `strict: true` |
| `ERR-TYP-04` | `src/types/typ04-generic-constraint.ts` | Violating `<T extends { id: number }>` generic constraint |

## 3. Dependency Errors (3 — Medium)

| ID | File | Description |
| --- | --- | --- |
| `ERR-DEP-01` | `package.json` | Non-existent npm package (`nonexistent-ghost-pkg-xyz`) in `dependencies` |
| `ERR-DEP-02` | `package.json` | Peer/major version mismatch (`react-dom@17.0.2` with `react@19.2.3` and `next@16.1.6`) |
| `ERR-DEP-03` | `src/dependencies/dep03-uninstalled-pkg.ts` | Importing uninstalled package (`axios`) not declared in `package.json` |

## 4. Unit Test / Logic Errors (4 — Medium)

| ID | Test File | Implementation File | Description |
| --- | --- | --- | --- |
| `ERR-UNIT-01` | `tests/multiply.test.js` | `src/multiply.js` | `multiply(2, 3)` returns `7` (`a * b + 1`) instead of `6` |
| `ERR-UNIT-02` | `tests/unit/math.test.js` | `src/unit/mathUtils.js` | `clamp(15, 0, 10)` ignores upper bound and returns `15` instead of `10` |
| `ERR-UNIT-03` | `tests/unit/array.test.js` | `src/unit/arrayUtils.js` | `sumArray([2, 4, 6])` uses initial accumulator `1` and returns `13` instead of `12` |
| `ERR-UNIT-04` | `tests/unit/validation.test.js` | `src/unit/validationUtils.js` | `calculateDiscount(100, 20)` adds discount (`120`) instead of subtracting (`80`) |

## 5. Build / Configuration Errors (3 — Medium–Hard)

| ID | File | Description |
| --- | --- | --- |
| `ERR-BLD-01` | `app/broken-server/page.tsx` | React `useState` hook used in Server Component without `"use client"` |
| `ERR-BLD-02` | `src/build/bld02-server-fs-in-client.tsx` | Node built-in `fs` imported inside `"use client"` component |
| `ERR-BLD-03` | `next.config.ts` | Invalid Next.js config option types (`reactStrictMode: "yes"`, `images.domains` string, unknown keys) |

## 6. Runtime Errors (3 — Medium–Hard)

| ID | File | Description |
| --- | --- | --- |
| `ERR-RUN-01` | `src/runtime/run01-null-dereference.js` | `TypeError`: reading property of `null` |
| `ERR-RUN-02` | `src/runtime/run02-unhandled-rejection.js` | Unhandled rejected Promise |
| `ERR-RUN-03` | `src/runtime/run03-json-parse-crash.js` | `SyntaxError` thrown at runtime by `JSON.parse` on malformed payload |
