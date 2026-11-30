---
"@toruslabs/torus-embed": major
---

Move to the 2026 Q4 stack.

- `engines` now require Node `>=24.22.0` and npm `>=12`.
- The `types` entry moves from `dist/lib.cjs/types/index.d.ts` to `dist/lib.cjs/index.d.ts`.
- `@web3auth/ws-embed` is raised to `^7.0.0`.
- The build now uses Vite+ (`vp pack`). The ESM and CJS output no longer imports `@babel/runtime`, so the `@babel/runtime` peer dependency is removed.
- The UMD build (`dist/torus.umd.min.js`) and the `Torus` global are removed. The `unpkg` and `jsdelivr` entries now point to the ESM build (`dist/lib.esm/index.js`), which does not bundle `@web3auth/ws-embed`. Script-tag users must move to a bundler or to an ES module import.
