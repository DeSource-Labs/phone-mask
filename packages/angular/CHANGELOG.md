# @desource/phone-mask-angular

## 2.1.5

### Patch Changes

- Core Upgrades:
  - Sync country masks with google-libphonenumber (🇳🇴 Norway updates)
  - Sync country masks with google-libphonenumber (🇸🇯 Svalbard & Jan Mayen updates)

- Updated dependencies []:
  - @desource/phone-mask@2.1.5

## 2.1.4

### Patch Changes

- Core/Vue/React/Svelte/Angular/Nuxt Upgrades:
  - Fixed paste handling to preserve native browser behavior when clipboard text is empty or unavailable.
  - Added regression tests for missing clipboard data and empty clipboard text.
  - Excluded `devDependencies` and `scripts` from published package manifests.
  - Updated build and framework development dependencies, including Vite 8.4.2, Rolldown 1.5.0, `rolldown-plugin-dts` 0.31.0, and Sass 1.109.0.

- Core Upgrades:
  - Updated `@rollup/plugin-terser` to 1.1.0 for minified UMD builds.

- Angular Upgrades:
  - Updated Angular to 22.3.3 and Angular CLI and build tooling to 22.3.1.
  - Scoped optional peer dependencies to prevent Vue compiler dependencies from affecting Angular builds.

- Updated dependencies []:
  - @desource/phone-mask@2.1.4

## 2.1.3

### Patch Changes

- Core/Vue/React/Svelte/Angular/Nuxt Upgrades:
  - Updated build, lint, test, release, framework development dependencies and pnpm to 12.25.1.
  - Removed obsolete dependency overrides and package extensions.

- Angular Upgrades:
  - Updated development tooling to Angular 22.3.0, TypeScript 6.0.3, and Analog 3.0.1, using caret dependency ranges while retaining Angular 19–22 consumer support.
  - Migrated library builds to `@angular/build:library`, with source entry points declared in `package.json` and build settings in `angular.json`.

- Updated dependencies []:
  - @desource/phone-mask@2.1.3

## 2.1.2

### Patch Changes

- Core Upgrades:
  - Sync country masks with google-libphonenumber (🇳🇴 Norway updates)
  - Sync country masks with google-libphonenumber (🇸🇯 Svalbard & Jan Mayen updates)

- Updated dependencies []:
  - @desource/phone-mask@2.1.2

## 2.1.1

### Patch Changes

- Core/Vue/React/Svelte/Angular/Nuxt Upgrades:
  - Updated build, lint, test, and framework development dependencies.

- Core/Vue/React/Angular Upgrades:
  - Updated TypeScript declaration bundling for the upgraded Rolldown tooling, replacing `dtsInput` with `dtsOnly` and using absolute declaration entry paths.

- Angular Upgrades:
  - Updated `tslib` to `^2.9.1` and aligned compatibility checks with version 2.9.1.
  - Updated `@analogjs/vite-plugin-angular` to 2.9.7 and its TypeScript peer-dependency configuration.

- Updated dependencies []:
  - @desource/phone-mask@2.1.1

## 2.1.0

### Minor Changes

- Core/Vue/React/Svelte/Angular/Nuxt Upgrades:
  - Improved caret placement during digit insertion and selection replacement, including edits beside separators and changes between mask variants.
  - Preserved the insertion position when input exceeds the mask's maximum length.
  - Synced phone masks with Google libphonenumber:
    - removed 🇧🇯 Benin's legacy eight-digit variant;
    - corrected 🇿🇼 Zimbabwe's `+263 ## #####` variant to `+263 ## #######`.
  - Expanded shared unit and end-to-end regression coverage for consecutive insertions, selection replacement, overflow, and caret positioning.

- React Upgrades:
  - Moved caret restoration to a microtask after rendering so subsequent keystrokes use the updated position.

- Core Upgrades:
  - Reduced temporary allocations in country filtering while preserving search ranking.
  - Updated country existence checks to use mask data directly and country lookups to reuse localized country arrays.
  - Improved tree-shaking by marking `MasksFullMapEn` and `MasksFullEn` initialization as pure.
  - Added TypeScript declarations for generated mask data and removed import error suppressions.
  - Simplified formatter digit counting.
  - Expanded tests for missing dropdown elements, case-insensitive country checks, and localized country lookup fallbacks.

### Patch Changes

- Updated dependencies []:
  - @desource/phone-mask@2.1.0

## 2.0.0

### Major Changes

- Angular Upgrades:
  - Added `@desource/phone-mask-angular` with support for Angular 19–22.
  - Added standalone `PhoneInputComponent`, `PhoneMaskDirective`, headless `usePhoneMask()`, and `PhonePipe`.
  - Added signal inputs, two-way binding, reactive and template-driven Forms integration through `ControlValueAccessor`, SSR, hydration, and zoneless support.
  - Added country selection, localization, component themes, copy and clear actions, and validation feedback.

- Svelte Upgrades:
  - Replaced precompiled component bundles with native Svelte components and rune modules, compiled by the consuming application's Svelte tooling.
  - Removed the precompiled CommonJS component entry.

- Vue/React/Svelte/Nuxt Upgrades:
  - Removed the legacy `.phone-input` and `.phone-dropdown` component classes. Use `.desource-phone-input` and `.desource-phone-dropdown`.

- Vue/Nuxt Upgrades:
  - Deferred initial country, phone, validation, and value-normalization callbacks until mount to prevent SSR side effects and hydration mismatches.

- Nuxt Upgrades:
  - Enabled server rendering for the registered `PhoneInput` component instead of registering it as client-only.
  - Declared `@nuxt/kit` versions `^3.13.2 || ^4.0.0` as a peer dependency, accepting compatible Kit versions used by Nuxt 3 and 4.

- Core/Vue/React/Svelte/Angular/Nuxt Upgrades:
  - Complete international pastes beginning with `+` now detect the country, replace the entire input, and apply the detected country's mask before formatting.
  - International paste detection also applies when `country` is supplied or GeoIP detection is disabled.
  - Prioritized mobile mask variants. Default formatting can change where multiple masks support the same digit count; supported mask sets remain unchanged.

### Minor Changes

- Core Upgrades:
  - Added `detectCountryFromPhone()` for complete international numbers, using calling codes, mask shapes, lengths, and default regions for shared matches.
  - Added `formatPhone()` for display formatting, with optional calling-code and flag output.
  - Added minified and unminified UMD kit builds and an unminified root UMD build for browser/CDN use.
  - Updated formatter configuration typings to accept mask-only metadata.

- React Upgrades:
  - Added the `PMaskPhoneNumber` type alias, matching the other framework packages while preserving `PhoneNumber`.
  - Marked the main component and hook entry with `use client`, keeping core utilities in the separate `/core` entry.

- Vue/React/Svelte/Angular Upgrades:
  - Added an accessible country-search clear button.
  - Added framework-specific demo examples and display-formatting examples.

### Patch Changes

- Core/Vue/React/Svelte/Angular/Nuxt Upgrades:
  - Fixed typing over selected digits when the input has reached its maximum length.
  - Fixed caret placement during deletion when the active mask differs from the mask inferred from the caret's digit index.
  - Prevented delayed country detection from overwriting user edits, clearing, pasted countries, or subsequent country selections.
  - Expanded shared input, country-detection, and editing regression coverage.

- Vue/React/Svelte/Angular/Nuxt Upgrades:
  - Improved SSR and hydration handling for browser APIs, dropdown initialization, locale, theme, and custom content.
  - Improved country-selector accessibility with combobox semantics, labeled country lists, calling codes in selector labels, and empty-result announcements.
  - Corrected search-clear button positioning and focus styling.
  - Expanded SSR, hydration, accessibility, and framework integration tests.

- Core/Vue/React Upgrades:
  - Added separate ESM and CommonJS declaration entry points and corrected package export resolution.
  - Preserved readable library output for consumer bundlers and improved tree-shaking.

- Core Upgrades:
  - Improved generated mask-data compression and separated flag conversion from country-data initialization.

- Vue/React/Svelte Upgrades:
  - Marked component CSS as a side effect so bundlers preserve imported styles.

- Vue/React Upgrades:
  - Restored compatibility with the declared Vue 3.4 and React 18 peer ranges.

- Documentation and Tooling:
  - Corrected core validation and backend-payload recipes to preserve compact international numbers, remove only matching calling codes, and retain intentional input truncation.
  - Corrected React type and controlled-input examples.
  - Updated mask-ordering, mask-selection, and UK formatting examples.
  - Updated build, framework, test, and release dependencies and pnpm to 12.16.1.

- Updated dependencies []:
  - @desource/phone-mask@2.0.0

### Migration from 1.7.0

- `@desource/phone-mask-angular` is new in 2.0.0, so no Angular-specific migration is required.
- If you use other Phone Mask packages, update them together to 2.0.0 and follow the [shared migration instructions](https://github.com/DeSource-Labs/phone-mask/blob/main/packages/core/CHANGELOG.md#migration-from-170).
