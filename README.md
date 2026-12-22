# Rib UI

> **Not maintained.** `rib-ui` is no longer developed. This package stays on npm and keeps working as it is, but it won't get new features or fixes.

Unstyled React building blocks on the native elements. Each component gives the markup, the ARIA, the keyboard and the little JavaScript the browser doesn't, as named parts you compose, and a small CSS file at zero specificity: the behaviour, and a bare look in `currentColor` that shows what each part is. The look is yours: a design system dresses the parts with its own classes.

What a component holds is the browser's or yours: rib-ui never keeps state.

Package: [npmjs.com/package/rib-ui](https://www.npmjs.com/package/rib-ui)

Documentation: [dev.robertoattanasio.com/en/rib-ui](https://dev.robertoattanasio.com/en/rib-ui)

## Installation

```sh
npm install rib-ui
```

React 19 is a peer dependency.

## Usage

```tsx
import { Button } from "rib-ui";
import "rib-ui/button.css";

<Button className="btn" onClick={save}>
  <Button.Icon>
    <SaveIcon />
  </Button.Icon>
  <Button.Label>Save</Button.Label>
</Button>;
```

Import the CSS of every component you use: `rib-ui/<name>.css`. `ButtonGroup.Item` and `Popover.Trigger` are buttons and need `rib-ui/button.css` too; `Chevron` has no CSS.

## Contract

- `render`: the element to render in place of the default one, `render={<a href="/docs" />}`. Props, `className`, `style`, handlers and refs are merged, and the element's own props win. See [renderElement](./docs/render-element.md).
- `clickable`: `false` keeps the element as it looks and stops it from being used. On the element it is written on, it adds `data-clickable="false"`, takes it out of the tab order and blocks click, pointer down, mouse down, Enter and Space; its CSS file adds `pointer-events: none`, so no hover reaches it either. Every component and every part takes it, except `Layer` and `Chevron`.
- `clickable` acts on its own element, so write it where it is needed: on the control of a field (`Input.Control`, `Select.Control`, `Checkbox.Control`), not on the box around it. On an element that holds others it stops the pointer for everything inside, but an element inside keeps its own place in the tab order and its own keys. It is not `inert`: to switch off a whole subtree, write `inert` yourself.
- `disabled`: native. A native control gets the `disabled` attribute and the browser does the rest. A `Button` rendered as an element with no native `disabled`, such as a `div`, gets the same behaviour from the library: `aria-disabled="true"`, `tabindex="-1"`, click and keys blocked.
- Every component carries `data-<name>` on its root and `data-<name>-<part>` on its parts: `data-button`, `data-button-label`. No attribute carries the name of the library. States are the native ones, `:disabled`, `:checked`, `[open]`, `aria-expanded`, `aria-pressed`, plus `data-popover-open` and `data-layer-open` on an open `Popover` or `Layer`, and `data-progress-indeterminate` on a `Progress` with no value.
- Every rule of the CSS sits in `@layer components.rib`, a sub-layer of `components`, wrapped in `:where()`. Any rule of yours wins, whatever its specificity and the order of the stylesheets: unlayered, in `@layer components` itself, or in Tailwind's `utilities`.
- A design system built on rib-ui writes in its own sub-layer and states the order once, at the top of each stylesheet: `@layer components.rib, components.margo;`. Its rules then always come after rib-ui's, however its stylesheets are imported.

## Components

- [Button](./docs/button.md): a button with an icon and a label, or any element made to act as one
- [ButtonGroup](./docs/button-group.md): a row of buttons that can be pressed
- [Checkbox](./docs/checkbox.md): a native checkbox inside a label, with a box you draw
- [Chevron](./docs/chevron.md): the one icon the library ships
- [Disclosure](./docs/disclosure.md): a native `<details>` with a timed open and close
- [Input](./docs/input.md): a box around a native `<input>` and its icons
- [Layer](./docs/layer.md): a modal `<dialog>` over the whole page
- [Popover](./docs/popover.md): a panel next to its trigger, dismissed on Escape and on a click outside
- [Progress](./docs/progress.md): a progress bar filled by a CSS custom property
- [Radio](./docs/radio.md): a native radio button inside a label, with a dot you draw
- [Select](./docs/select.md): a native `<select>` in a box, with an icon in place of the arrow
- [Slider](./docs/slider.md): a native range input that tells CSS where its value sits
- [TextArea](./docs/text-area.md): a box around a native `<textarea>` that grows with its content
- [Toggle](./docs/toggle.md): a switch with a track and a thumb you draw
- [Tooltip](./docs/tooltip.md): a bubble on hover and keyboard focus, CSS only

## Helpers

- [renderElement](./docs/render-element.md): renders a default element, or the one in `render`, with props merged into it
- [mergeProps](./docs/merge-props.md): merges two sets of props the way `render` does

## Contributing

See the [contributing guide](https://github.com/robertoattanasio/.github/blob/master/CONTRIBUTING.md): how to report a bug, write an issue and submit a pull request.

## License

[MIT](./LICENSE)
