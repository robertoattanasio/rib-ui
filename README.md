# react-rib

Unstyled React building blocks on the native elements. Each component gives the markup, the ARIA, the keyboard and the little JavaScript the browser doesn't, as named parts you compose, and a small CSS file of behaviour rules at zero specificity. The look is yours: a design system dresses the parts with its own classes.

What a component holds is the browser's or yours: react-rib never keeps state.

## Installation

```sh
npm install react-rib
```

React 19 is a peer dependency.

## Usage

```tsx
import { Button } from "react-rib";
import "react-rib/button.css";

<Button className="btn" onClick={save}>
  <Button.Icon>
    <SaveIcon />
  </Button.Icon>
  <Button.Label>Save</Button.Label>
</Button>;
```

Import the CSS of every component you use: `react-rib/<name>.css`.

## Contract

- `render`: the element to render in place of the default one, `render={<a href="/docs" />}`. Props, `className`, `style`, handlers and refs are merged.
- `clickable`: `false` makes the element non-interactive and takes it out of the tab order, with no visual change.
- `disabled`: native. A native control gets the `disabled` attribute and the browser does the rest. An element with no native `disabled`, such as a `div` rendered as a button, gets the same behaviour from the library: `aria-disabled="true"`, `tabindex="-1"`, click and keys blocked.
- Every component carries `data-rib="<name>"` on its root and `data-<part>` on its parts. States are the native ones: `:disabled`, `:checked`, `[open]`, `aria-expanded`, `aria-pressed`.
- Every rule of the CSS sits in `@layer components`, wrapped in `:where()`: any rule of yours wins, whatever its specificity and the order of the stylesheets. No custom properties to learn: override the rule.

## Components

[Button](./docs/components/button.md), [ButtonGroup](./docs/components/button-group.md), [Checkbox](./docs/components/checkbox.md), [Radio](./docs/components/radio.md), [Toggle](./docs/components/toggle.md), [Slider](./docs/components/slider.md), [Progress](./docs/components/progress.md), [Input, TextArea, Select](./docs/components/input-textarea-select.md), [Disclosure](./docs/components/disclosure.md), [Tooltip](./docs/components/tooltip.md), [Popover](./docs/components/popover.md), [Layer](./docs/components/layer.md), [Chevron](./docs/components/chevron.md).

## Docs

- [docs/components/](./docs/components/): one file per component.
- [docs/scripts.md](./docs/scripts.md), [docs/release.md](./docs/release.md).

## License

MIT
