# rib-ui

## 0.5.1

### Patch Changes

- 592ec51: Not maintained: the README says that rib-ui is no longer developed. The package stays on npm and keeps working as it is.

## 0.5.0

### Minor Changes

- b974dbe: Every component now ships a bare look that shows what it is, all in `currentColor` and at specificity zero: a `1px` border, `em` padding, `1cap` icons, a `1px` ring on `:focus-visible` and `opacity: 0.5` when disabled. Labels end with an ellipsis without cutting the descenders, fields take the width of their container, the slider and the progress bar draw their track, the popover and the tooltip use the system colours. Inside a ButtonGroup the button drops its `max-width`, so a design system can join the borders. The layer stays transparent. The docs write down when the `text-box` trim holds: the label stays a block, an ellipsis needs `overflow-x: clip`, a native field is never trimmed.

## 0.4.3

### Patch Changes

- f5fe2e9: Docs: the rules for agents move to `AGENTS.md`, and the README links the contributing guide.

## 0.4.2

### Patch Changes

- 0c15e0e: Shared tooling: the scripts, the Prettier and ESLint configs and the release workflow now come from `@robertoattanasio/tools`.

## 0.4.1

### Patch Changes

- e6f99b3: Layer: the `::backdrop` has no background, so the browser's dim no longer shows behind a layer that draws its own.

## 0.4.0

### Minor Changes

- 3e4bf57: Breaking: the data attributes are renamed, and closing a `Layer` or a `Popover` waits only for what you declare.

  - No attribute carries the name of the library any more. The root is `data-<name>` instead of `data-rib="<name>"`, and every part, state and variant carries the name of its component: `data-rib="button"` → `data-button`, `data-label` → `data-button-label` or `data-disclosure-label`, `data-control` → `data-input-control`, `data-select-control`…, `data-open` → `data-layer-open` or `data-popover-open`, `data-placement` → `data-popover-placement` or `data-tooltip-placement`, `data-align` → `data-popover-align`, `data-indeterminate` → `data-progress-indeterminate`, `data-item` → `data-button-group-item`. `data-clickable` and `data-chevron` keep their names. Rename them in your selectors.
  - `Layer` and `Popover` no longer wait for every animation inside them before closing: a ripple on the button that closed the layer kept it open, and an endless animation kept it open for good. They now wait only for the elements that carry `data-layer-exit` or `data-popover-exit`. The root carries it, so its own animations, and the `::backdrop` of a layer, are waited for as before; an element inside is waited for only if you write the attribute on it.
  - `Layer`: a `ref`, an `onClick` or an `onCancel` you pass no longer replaces the layer's own, so `showModal()`, Escape and the dismiss on the backdrop keep working.
  - `clickable` now works on every component and every part. Where it was not read (`Button.Icon`, `Button.Label`, `Disclosure.Label`, `Select`, the roots of the fields…) it was passed to the element as it was, and React warned about an unknown attribute; now `clickable={false}` writes `data-clickable="false"` there too, with the same guards, and every CSS file gives `pointer-events: none` to its root and its parts when they are not clickable, so a hover no longer reaches them.
  - `Layer`: closed, the dialog is no longer drawn. It stays in the DOM, but its `display: grid` applies only while it is open, so a closed layer is `display: none`, out of the accessibility tree, and a style on it no longer covers the page. Opening now adds `data-layer-open` one step after `showModal()`: the dialog, its `::backdrop` and its children come in with a plain transition from their closed look, and `@starting-style` is no longer needed.
  - `Popover`: a `ref` you pass no longer replaces the popover's own, so Escape and a pointer down outside keep closing it and its children still unmount.
  - `Checkbox.Control`: a `ref` you pass no longer replaces the control's own, so `indeterminate` keeps working.

## 0.3.1

### Patch Changes

- 57456a5: The docs ship in the package and can be imported: `rib-ui/README.md`, `rib-ui/docs/*`, `rib-ui/package.json`. Each component has its own page in `docs/`, flat and named after it, with `Input`, `TextArea` and `Select` now on separate pages and new pages for `renderElement` and `mergeProps`. Every page lists its props with type, whether it is required and its default, and the behaviour now matches the code. The docs moved to [dev.robertoattanasio.com/en/rib-ui](https://dev.robertoattanasio.com/en/rib-ui).

## 0.3.0

### Minor Changes

- `Toggle.Thumb` moves with `translate` instead of `margin-inline-start: auto`, so a design system can animate it: set `transition-duration` on the thumb. The track is now a size container and needs a width.

## 0.2.0

### Minor Changes

- The CSS moves from `@layer components` to the sub-layer `@layer components.rib`. Your rules still win, unlayered, in `components` or in `utilities`; a design system can now write in its own sub-layer after rib-ui (`@layer components.rib, components.margo;`), so the order of its imports never matters. `DisclosureIconProps` and `DisclosureLabelProps` are now exported.

## 0.1.0

### Minor Changes

- 7db3759: First release: unstyled React building blocks on the native elements, for a design system to dress.

  - The contract: `render` to swap the element with props, handlers and refs merged; `clickable={false}` to make an element non-interactive without changing its look; native `disabled`, emulated with `aria-disabled` only where the element has none; `data-rib="<name>"` on every root and `data-<part>` on every part; no state in the library, the browser's or the consumer's through the native props and events.
  - Components: `Button` (`Icon`, `Label`), `ButtonGroup` (`Item` with `pressed`), `Checkbox`, `Radio` and `Toggle` (`Control`, `Indicator`, `Track` and `Thumb` for Toggle), `Slider` with `--rib-slider-value`, `Progress` (`Indicator`) with `--rib-progress-value`, `Input`, `TextArea` and `Select` (`Control`, `Icon`), `Disclosure` on `<details>` (`Trigger`, `Icon`, `Label`, `Content`), `Tooltip` (`Content`), `Popover` (`Anchor`, `Trigger`, `Content`) and `Layer` on a modal `<dialog>`, both with `open` and `onClose` from the consumer, and `Chevron`, the one icon shipped.
  - One CSS file per component, `rib-ui/<name>.css`, every rule in `@layer components` and `:where()`: behaviour only, zero specificity, no custom properties to learn.
