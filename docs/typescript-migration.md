# ANDI TypeScript Migration Plan

This document outlines the strategy and decisions for migrating ANDI from ES5 JavaScript to TypeScript.

## Browser Compatibility

### Decision: Drop Internet Explorer Support

ANDI currently supports Chrome, Edge (Chromium), Firefox, Safari, and Internet Explorer. The current codebase includes significant IE-specific workarounds (e.g., `oldIE` detection in `andi.js`, IE7/IE8-specific CSS files).

**Going forward, we will target only modern evergreen browsers:**
- Google Chrome (latest 2 versions)
- Microsoft Edge Chromium (latest 2 versions)
- Mozilla Firefox (latest 2 versions)
- Apple Safari (latest 2 versions)

**Rationale:**
- IE has been officially retired by Microsoft as of June 2022
- Dropping IE allows us to target ES2015+ and leverage modern JavaScript features
- This eliminates the need for jQuery 1.9.1 fallback logic and IE-specific CSS (`ie7.css`, `ie8.css`)
- All target browsers have strong ES2015+ support

### Impact
- The `oldIE` detection code in `andi.js` (line 4145) will be removed in a future phase
- IE-specific CSS files (`ie7.css`, `ie8.css`) will be deprecated
- jQuery CDN fallback to version 1.9.1 will be removed

## jQuery Strategy

### Decision: Keep jQuery Initially with @types/jquery

jQuery is deeply embedded throughout ANDI's codebase for DOM manipulation, event handling, and AJAX operations. A phased approach is recommended:

**Phase 1 (current):** Infrastructure setup only. jQuery 3.7.1 is added as an npm dependency alongside `@types/jquery` for TypeScript type support.

**Phase 2 (future):** Begin migrating modules to TypeScript. jQuery remains available but new code should prefer native DOM APIs where practical.

**Phase 3 (future):** Evaluate full jQuery removal. Modern DOM APIs (`querySelector`, `querySelectorAll`, `classList`, `addEventListener`, `fetch`) cover most jQuery use cases. A utility library or thin wrapper could replace remaining jQuery patterns.

**Rationale for keeping jQuery initially:**
- ANDI uses jQuery extensively across all 8+ modules
- `@types/jquery` provides full type coverage for TypeScript
- Attempting to remove jQuery simultaneously with the TypeScript migration would be too risky
- The bookmarklet deployment model means jQuery may still need to be loaded from CDN for the injected context

## Build Tooling

### Bundler: Rollup

**Choice:** Rollup with TypeScript plugin

**Rationale:**
- Rollup produces clean, minimal output ideal for a bookmarklet that must be lightweight
- IIFE output format matches ANDI's requirement to be injected into arbitrary pages without module system dependencies
- Tree-shaking eliminates unused code, critical for keeping the bookmarklet small
- The `@rollup/plugin-terser` provides minification for production builds
- Rollup's ecosystem is mature and well-suited for library/tool bundles

**Alternatives considered:**
- **Webpack:** More complex configuration than needed; better suited for application bundles with code splitting
- **Vite:** Uses Rollup under the hood for production; the dev server features are unnecessary for a bookmarklet

### Build Output

The build produces two artifacts in the `dist/` directory:
- `dist/andi.js` - Unminified IIFE bundle with source maps (for development/debugging)
- `dist/andi.min.js` - Minified IIFE bundle (for production/bookmarklet deployment)

### TypeScript Configuration

- **Target:** ES2015 - Matches our browser support decision
- **Module:** ESNext - Allows Rollup to perform tree-shaking
- **Strict mode:** Enabled - Catches more errors at compile time
- **allowJs:** Enabled - Allows gradual migration of `.js` files to `.ts`
- **checkJs:** Disabled - Existing JS files won't be type-checked until migrated

### Linting

ESLint is configured with:
- `@typescript-eslint/parser` for TypeScript parsing
- `@typescript-eslint/eslint-plugin` for TypeScript-specific rules
- Relaxed rules on existing `.js` files to avoid noise during migration
- Stricter rules will be applied to new `.ts` files

## Bookmarklet Deployment Compatibility

ANDI is deployed as a bookmarklet (favelet) that users drag to their bookmarks bar. The bookmarklet format is:

```
javascript:void((function(){...script injection...})())
```

The build must preserve this deployment model:
- Output must be a single self-contained IIFE
- The `host_url` variable must remain configurable for self-hosting
- Module loading (dynamic script injection) will continue to work during migration
- The minified output can be wrapped in the `javascript:void(...)` bookmarklet format

## Next Steps for Phase 2

1. **Convert `andi.js` entry point to TypeScript** - Rename to `andi.ts` and add type annotations
2. **Define shared interfaces and types** - Create `types/` directory with interfaces for `AndiData`, `TestPageData`, `AndiModule`, etc.
3. **Migrate modules one at a time** - Start with the simplest module and work toward the most complex
4. **Add unit tests** - Introduce a test framework (e.g., Jest or Vitest) alongside the migration
5. **Set up CI/CD** - Add GitHub Actions for automated type-checking, linting, and building
6. **Evaluate jQuery removal** - Once modules are in TypeScript, assess the effort to replace jQuery calls with native DOM APIs
