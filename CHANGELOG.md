# rib-ui

## 0.1.0

### Minor Changes

- 7db3759: First release: unstyled React building blocks on the native elements, for a design system to dress.

  - The contract: `render` to swap the element with props, handlers and refs merged; `clickable={false}` to make an element non-interactive without changing its look; native `disabled`, emulated with `aria-disabled` only where the element has none; `data-rib="<name>"` on every root and `data-<part>` on every part; no state in the library, the browser's or the consumer's through the native props and events.
  - Components: `Button` (`Icon`, `Label`), `ButtonGroup` (`Item` with `pressed`), `Checkbox`, `Radio` and `Toggle` (`Control`, `Indicator`, `Track` and `Thumb` for Toggle), `Slider` with `--rib-slider-value`, `Progress` (`Indicator`) with `--rib-progress-value`, `Input`, `TextArea` and `Select` (`Control`, `Icon`), `Disclosure` on `<details>` (`Trigger`, `Icon`, `Label`, `Content`), `Tooltip` (`Content`), `Popover` (`Anchor`, `Trigger`, `Content`) and `Layer` on a modal `<dialog>`, both with `open` and `onClose` from the consumer, and `Chevron`, the one icon shipped.
  - One CSS file per component, `rib-ui/<name>.css`, every rule in `@layer components` and `:where()`: behaviour only, zero specificity, no custom properties to learn.
