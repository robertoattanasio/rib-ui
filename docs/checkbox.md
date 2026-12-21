# Checkbox

A native checkbox inside a label, with a box you draw.

```ts
Checkbox(props: CheckboxProps): ReactElement
Checkbox.Control(props: CheckboxControlProps): ReactElement
Checkbox.Indicator(props: CheckboxIndicatorProps): ReactElement
```

| Prop        | Type           | Required | Default |                                                                    |
| ----------- | -------------- | -------- | ------- | ------------------------------------------------------------------ |
| `render`    | `ReactElement` |          |         | the element to render in place of the `<label>`                    |
| `clickable` | `boolean`      |          | `true`  | `false` makes it non-interactive and takes it out of the tab order |

Every other prop of `<label>` is passed on. Types: `CheckboxProps`, `CheckboxControlProps`, `CheckboxIndicatorProps`.

## Parts

### Checkbox.Control

The native `<input type="checkbox">`, with `data-checkbox-control`. `checked`, `defaultChecked`, `onChange`, `name` and `disabled` are the native ones.

| Prop            | Type           | Required | Default |                                                                    |
| --------------- | -------------- | -------- | ------- | ------------------------------------------------------------------ |
| `render`        | `ReactElement` |          |         | the element to render in place of the `<input>`                    |
| `clickable`     | `boolean`      |          | `true`  | `false` makes it non-interactive and takes it out of the tab order |
| `indeterminate` | `boolean`      |          | `false` | the mixed state, written on the element                            |

### Checkbox.Indicator

A `<span>` with `aria-hidden` and `data-checkbox-indicator`: the box you draw. Its children, such as a check mark, show only when the control is checked or indeterminate.

| Prop        | Type           | Required | Default |                                                                    |
| ----------- | -------------- | -------- | ------- | ------------------------------------------------------------------ |
| `render`    | `ReactElement` |          |         | the element to render in place of the `<span>`                     |
| `clickable` | `boolean`      |          | `true`  | `false` makes it non-interactive and takes it out of the tab order |

## Behavior

- The root carries `data-checkbox`. Import `rib-ui/checkbox.css`.
- Inside the root the control is visually hidden but still focusable: style the indicator through `:has()` on the root, such as `:has([data-checkbox-control]:checked)` and `:has([data-checkbox-control]:focus-visible)`.
- `Checkbox.Control` used alone is a plain visible input, for a design system that draws the mark on the input itself.
- `indeterminate` has no HTML attribute: the control sets the `indeterminate` property of the element through a ref. A `ref` you pass is merged with it, not replaced.
- The CSS makes the root an `inline-flex` row with a `0.5em` gap and no text selection. A disabled or non-clickable control gives the root `pointer-events: none`.
- The bare look, all in `currentColor`: the indicator is a `1em` square with a `1px` border and a `0.125em` padding, its `svg` filling it. It gets a `1px` ring while the control has `:focus-visible`, and a disabled control dims the root to `opacity: 0.5`.

## Example

```tsx
import { Checkbox } from "rib-ui";
import "rib-ui/checkbox.css";

<Checkbox className="checkbox">
  <Checkbox.Control checked={isChecked} onChange={(event) => setIsChecked(event.target.checked)} />
  <Checkbox.Indicator>
    <CheckIcon />
  </Checkbox.Indicator>
  Accept the terms
</Checkbox>;
```
