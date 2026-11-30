# rib-ui

Unstyled React building blocks on the native elements. Each component gives the markup, the ARIA, the keyboard and the little JavaScript the browser doesn't, as named parts you compose, and a small CSS file of behaviour rules at zero specificity. The look is yours: a design system dresses the parts with its own classes.

What a component holds is the browser's or yours: rib-ui never keeps state.

Package: [npmjs.com/package/rib-ui](https://www.npmjs.com/package/rib-ui)

Documentation: [rib-ui.robertoattanasio.com](https://rib-ui.robertoattanasio.com)

Built on it: [margo-ui](https://github.com/robertoattanasio/margo-ui), the first design system that dresses these parts.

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

Import the CSS of every component you use: `rib-ui/<name>.css`.

## Contract

- `render`: the element to render in place of the default one, `render={<a href="/docs" />}`. Props, `className`, `style`, handlers and refs are merged.
- `clickable`: `false` makes the element non-interactive and takes it out of the tab order, with no visual change.
- `disabled`: native. A native control gets the `disabled` attribute and the browser does the rest. An element with no native `disabled`, such as a `div` rendered as a button, gets the same behaviour from the library: `aria-disabled="true"`, `tabindex="-1"`, click and keys blocked.
- Every component carries `data-rib="<name>"` on its root and `data-<part>` on its parts. States are the native ones: `:disabled`, `:checked`, `[open]`, `aria-expanded`, `aria-pressed`.
- Every rule of the CSS sits in `@layer components.rib`, a sub-layer of `components`, wrapped in `:where()`. Any rule of yours wins, whatever its specificity and the order of the stylesheets: unlayered, in `@layer components` itself, or in Tailwind's `utilities`. No custom properties to learn: override the rule.
- A design system built on rib-ui writes in its own sub-layer and states the order once, at the top of each stylesheet: `@layer components.rib, components.margo;`. Its rules then always come after rib-ui's, however its stylesheets are imported.

## Components

- [Button](./docs/components/button.md)
- [ButtonGroup](./docs/components/button-group.md)
- [Checkbox](./docs/components/checkbox.md)
- [Chevron](./docs/components/chevron.md)
- [Disclosure](./docs/components/disclosure.md)
- [Input, TextArea, Select](./docs/components/input-textarea-select.md)
- [Layer](./docs/components/layer.md)
- [Popover](./docs/components/popover.md)
- [Progress](./docs/components/progress.md)
- [Radio](./docs/components/radio.md)
- [Slider](./docs/components/slider.md)
- [Toggle](./docs/components/toggle.md)
- [Tooltip](./docs/components/tooltip.md)

## Scripts

For the available project scripts and what they do, see [docs/scripts.md](./docs/scripts.md). Releases follow [docs/release.md](./docs/release.md).

## License

[MIT](./LICENSE)
