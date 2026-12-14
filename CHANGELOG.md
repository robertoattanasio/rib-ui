# rib-ui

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
