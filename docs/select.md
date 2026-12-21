# Select

A native `<select>` in a box, with an icon in place of the native arrow.

```ts
Select(props: SelectProps): ReactElement
Select.Control(props: SelectControlProps): ReactElement
Select.Icon(props: SelectIconProps): ReactElement
```

| Prop        | Type           | Required | Default |                                                                    |
| ----------- | -------------- | -------- | ------- | ------------------------------------------------------------------ |
| `render`    | `ReactElement` |          |         | the element to render in place of the `<div>`                      |
| `clickable` | `boolean`      |          | `true`  | `false` makes it non-interactive and takes it out of the tab order |

Every other prop of `<div>` is passed on. Types: `SelectProps`, `SelectControlProps`, `SelectIconProps`.

## Parts

### Select.Control

The native `<select>`, with `data-select-control`. `value`, `onChange`, `disabled`, the `<option>` children and the rest are the native ones.

| Prop        | Type           | Required | Default |                                                                    |
| ----------- | -------------- | -------- | ------- | ------------------------------------------------------------------ |
| `render`    | `ReactElement` |          |         | the element to render in place of the `<select>`                   |
| `clickable` | `boolean`      |          | `true`  | `false` makes it non-interactive and takes it out of the tab order |

### Select.Icon

A `<span>` with `aria-hidden` and `data-select-icon`.

| Prop        | Type           | Required | Default       |                                                                    |
| ----------- | -------------- | -------- | ------------- | ------------------------------------------------------------------ |
| `render`    | `ReactElement` |          |               | the element to render in place of the `<span>`                     |
| `clickable` | `boolean`      |          | `true`        | `false` makes it non-interactive and takes it out of the tab order |
| `children`  | `ReactNode`    |          | `<Chevron />` | the icon                                                           |

## Behavior

- The root carries `data-select`. Import `rib-ui/select.css`.
- The box is a one-cell grid as wide as its container (`width: 100%`, `box-sizing: border-box`): the control and the icon sit in the same cell, the icon over the control. The border and the focus ring go on the box, the ring through `:has([data-select-control]:focus-visible)`; the bare look gives it a `1px` border in `currentColor` and a `1px` ring.
- The control has no margin, border, background or outline, and inherits the colour and the font. It has a `0.5em 1em` padding, and an option longer than the box ends with an ellipsis.
- `Select.Icon` shows the library's [Chevron](./chevron.md) unless given children. It sits over the end of the control, or over the start when it comes first in the JSX, and lets clicks through to the control. The icon is `1cap` square with a `1em` margin on its sides, and the control's padding on that side grows to `calc(2em + 1cap)` to make room for it.
- With a `Select.Icon` the native arrow is switched off (`appearance: none`). Without one, the native arrow stays.
- Unlike [Input](./input.md) and [TextArea](./text-area.md), a click on the box outside the control doesn't focus it: give the padding to the control, not to the box.
- A disabled or non-clickable control gives the box `pointer-events: none`, and a disabled one dims it to `opacity: 0.5`: style a disabled field through `:has([data-select-control]:disabled)`.

## Example

```tsx
import { Select } from "rib-ui";
import "rib-ui/select.css";

<Select className="field">
  <Select.Control value={size} onChange={(event) => setSize(event.target.value)} aria-label="Size">
    <option value="small">Small</option>
    <option value="large">Large</option>
  </Select.Control>
  <Select.Icon />
</Select>;
```
