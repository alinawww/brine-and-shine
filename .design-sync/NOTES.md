## Repo shape

`src/design-system/` is NOT a standalone npm package — no `package.json`, no build step, no `.d.ts`. It's a from-source folder embedded in this app repo (deliberate choice, see project memory `feedback_design_system_scope`). The sync config works around this:

- `cfg.pkg` (`brine-and-shine-design-system`) is a **virtual** package name — `<node-modules>/<pkg>` never exists on disk. This forces `resolveDistEntry` to return null, which triggers the converter's synth-entry path (component names are derived by scanning raw `.tsx` source via ts-morph, not from shipped `.d.ts`).
- `cfg.srcDir` (`../../src/design-system`) is a relative path computed FROM that virtual `node_modules/<pkg>` location back to the real `src/design-system/` folder — pure path arithmetic, doesn't require the virtual dir to exist.
- `--node-modules` at build time is passed as the repo's REAL `node_modules` (needed to resolve `react-router-dom` and the react shim) — unrelated to the virtual `cfg.pkg` path above.

## CSS entry (Tailwind v4 + remote fonts)

Components style with Tailwind utility classes generated from `src/index.css`'s `@theme` block — that file is unprocessed source (`@import "tailwindcss"` is a build-time directive, meaningless to a consumer that doesn't run our Vite/Tailwind pipeline). `cfg.cssEntry` needs a compiled stylesheet — but `cssEntry` is hard-bounded to resolve INSIDE the virtual package dir (`node_modules/brine-and-shine-design-system/`, see "Repo shape" above), no escaping via `../`, so the compiled CSS has to be copied there rather than referenced from `dist/` directly.

**Re-sync must regenerate and re-copy the CSS before rebuilding the DS bundle.** The converter copies `cssEntry` **verbatim** — it does NOT resolve/inline nested `@import`s of local files — so the compiled CSS must be concatenated directly into the file, not referenced via a second `@import`:
```sh
pnpm build   # rewrites dist/assets/<hash>.css — hash changes if styles changed
CSS_FILE=$(ls dist/assets/*.css | xargs -n1 basename)
{
  printf '@import url("https://fonts.googleapis.com/css2?family=Bagel+Fat+One&family=DM+Sans:ital,opsz,wght@0,9..40,300;0,9..40,400;0,9..40,500;0,9..40,600;1,9..40,400&display=swap");\n'
  cat "dist/assets/$CSS_FILE"
} > node_modules/brine-and-shine-design-system/design-system.css
```
The remaining `@import url(...)` is the Google Fonts stylesheet the app normally loads via an HTML `<link>` tag (see `index.html`) — a design rendered from just `styles.css`'s `@import` closure would never see an HTML `<link>`, but a CSS `@import url(...)` of a REMOTE url is fine to leave as-is (this is the `[FONT_REMOTE]` case, not `[FONT_MISSING]` — no local `@font-face` to ship, and that's correct here). Only local/relative `@import`s need inlining — remote ones are safe to leave.

`node_modules/` is gitignored, so none of this is committed — `node_modules/brine-and-shine-design-system/` (the virtual PKG_DIR: a minimal `package.json` with no `main`/`module` fields, so `resolveDistEntry` returns null and the converter falls through to its synth-entry path) must be recreated on every fresh clone before syncing, same as any other `node_modules` content.

## Excluded exports

`componentSrcMap` nulls out the 22 individual per-vegetable icon functions in `icons/VeggieIcons.tsx` (`AsparagusIcon`, `BeetIcon`, …) — they're real exports but implementation detail behind the public `IngredientIcon(name, color?, size?)` lookup component, which IS synced. Also excludes `SvgDefs` (a defs-only, zero-visible-output utility component — installs an SVG filter used elsewhere in the app; not something a design agent would ever compose deliberately, and it would only ever produce a blank/thin render in preview).

## componentSrcMap: all-or-nothing in synth-entry mode

In synth-entry mode (no `dist/`, no `.d.ts` — our case), the base discovered component set from `.d.ts` exports is ALWAYS empty (0 `.d.ts` files parsed). The converter's fallback that scans raw `.tsx` source (`deriveComponentsFromSrc`) only runs `if (!components.length)` — and `components.length` already reflects any POSITIVE `componentSrcMap` pins added before that check. So adding even one positive pin (e.g. to fix grouping for a multi-export file) flips the count non-zero and **silently skips the src-scan fallback for every component not also explicitly pinned** — they vanish from the sync entirely, no warning printed. Learned this the hard way (went from 16 components to 9 after adding grouping pins for only some of them).

**Rule for this repo: if any component gets a positive `componentSrcMap` pin, ALL 16 synced components need one.** That's why every real component below has an explicit `componentSrcMap` entry, not just the ones sharing a multi-export file (`Panel.tsx`, `ProgressMeter.tsx`). The `null` exclusions (icons, `SvgDefs`) are unaffected by this — they only ever delete from the set, which is safe regardless of its size.

## Router provider

`AppHeader`, `LinkCard`, and `NotificationPanel` render react-router-dom's `<Link>` internally, which throws outside a Router context. Fixed via `cfg.extraEntries: ["react-router-dom"]` (merges its exports, including `MemoryRouter`, onto `window.BrineShineDS`) + `cfg.provider: {"component": "MemoryRouter"}` (wraps every preview in it globally — harmless for the other 13 components). This is also documented in `conventions.md` since it's a real constraint for anyone composing apps with these three components, not just a preview-build artifact.

## Known render warns

- `[RENDER_THIN]` on `IngredientIcon` and `StepIllustration` — both are pure-SVG icon components with no text nodes by design (a hand-drawn vegetable/step icon). The render-check's thin-detection heuristic ("mounts have no text and paint nothing") can't distinguish an intentionally graphical component from a genuinely broken one. Screenshots (`_screenshots/review/icons__*.png`) confirmed real icons render correctly at authoring time — safe to keep ignoring on future re-syncs unless the screenshot ever looks different.

## NotificationPanel: overlay preview gotcha

`NotificationPanel`'s dropdown is `right: 0` relative to its trigger wrapper, matching real header placement (flush with a wide header's right edge). Composed in isolation with a narrow, left-anchored wrapper, `right: 0` pushes the ~360px dropdown mostly off-screen to the **left** (negative x) — invisible in preview. Fixed in `.design-sync/previews/NotificationPanel.tsx` via a `HeaderSlot` helper that positions the trigger near the right edge of a fixed-width flex container (mimicking the real header), the same way any future overlay-style component's preview should be composed.

Separately: this capture pipeline's screenshots (both `package-validate.mjs` and `package-capture.mjs`) crop to the page's normal-flow `scrollHeight` — an absolutely-positioned dropdown that extends below the trigger's own flow height gets cut off even when correctly positioned. Fixed by adding a normal-flow spacer (`minHeight` on a wrapping div) that reserves enough vertical space for the dropdown's full extent. Any future overlay/dropdown component needs the same treatment — reserve flow height for the open state, don't rely on the absolutely-positioned content alone.

## Re-sync risks

- **`dist/design-system.css` and the `node_modules/brine-and-shine-design-system/` virtual package dir are not committed** (both gitignored via `node_modules`/`dist`). A fresh clone must recreate `node_modules/brine-and-shine-design-system/package.json` (minimal, no `main`/`module`) and regenerate the CSS copy (see "CSS entry" above) before the first build — otherwise `[NO_DIST]`-adjacent failures or a stale/missing stylesheet.
- **`conventions.md`'s Tailwind-class-vs-`var(--bs-*)`-only table was hand-validated against one specific build** (grepped the compiled `_ds_bundle.css` for each class). Tailwind v4 only generates utilities that are actually used somewhere in the scanned source — if a future app change starts (or stops) using the `lime`/`blush` colors as literal Tailwind background/text/border class names anywhere in the app, the compiled output changes and this table could go stale. Re-grep before trusting it on a re-sync after any non-trivial styling change. **Caution:** don't write those two color names concatenated with a Tailwind prefix (e.g. spelled out as a literal utility class) anywhere in this repo, including in this doc — Tailwind v4's content scanner reads plain text files too, and a class name mentioned in prose here is enough to make the scanner generate it in the compiled CSS even though no real component uses it as a class, silently invalidating the "no Tailwind class" row above on the next build. (Confirmed 2026-07-24: this exact sentence previously tripped that false positive.)
- **The `componentSrcMap`-must-cover-everything rule** (see above) is fragile to future component additions — adding a 17th component to `src/design-system/` without also adding its `componentSrcMap` entry will silently drop it from the sync (or, worse, silently drop OTHER components if it's the first positive pin added to a config that previously had none). Always add the pin in the same edit as the new component.
- **The `react-router-dom` version pin isn't tracked here** — a major-version bump to react-router-dom could change `Link`'s internals enough that the `MemoryRouter` provider fix stops working cleanly. Re-verify the render check after any react-router-dom upgrade.
