# Input

A text field: a box that holds a native `<input>` and its icons.

```ts
Input(props: InputProps): ReactElement
Input.Control(props: InputControlProps): ReactElement
Input.Icon(props: InputIconProps): ReactElement
```

| Prop        | Type           | Required | Default |                                                                    |
| ----------- | -------------- | -------- | ------- | ------------------------------------------------------------------ |
| `render`    | `ReactElement` |          |         | the element to render in place of the `<div>`                      |
| `clickable` | `boolean`      |          | `true`  | `false` makes it non-interactive and takes it out of the tab order |

Every other prop of `<div>` is passed on. Types: `InputProps`, `InputControlProps`, `InputIconProps`.

## Parts

### Input.Control

The native `<input>`, with `data-input-control`. `type`, `value`, `onChange`, `placeholder`, `disabled` and the rest are the native ones.

| Prop        | Type           | Required | Default |                                                                    |
| ----------- | -------------- | -------- | ------- | ------------------------------------------------------------------ |
| `render`    | `ReactElement` |          |         | the element to render in place of the `<input>`                    |
| `clickable` | `boolean`      |          | `true`  | `false` makes it non-interactive and takes it out of the tab order |

### Input.Icon

A `<span>` with `aria-hidden` and `data-input-icon`.

| Prop        | Type           | Required | Default |                                                                    |
| ----------- | -------------- | -------- | ------- | ------------------------------------------------------------------ |
| `render`    | `ReactElement` |          |         | the element to render in place of the `<span>`                     |
| `clickable` | `boolean`      |          | `true`  | `false` makes it non-interactive and takes it out of the tab order |

## Behavior

- The root carries `data-input`. Import `rib-ui/input.css`.
- The box is the field: the border, the padding and the focus ring go on it, the ring through `:has([data-input-control]:focus-visible)`. The bare look gives it a `1px` border in `currentColor`, a `0.5em 1em` padding and a `1px` ring. Inside it the control is bare: no margin, border, padding, background or outline, and it inherits the colour and the font. A value longer than the box ends with an ellipsis until the control takes the focus, and the placeholder is `currentColor` at `opacity: 0.5`. The control is not trimmed: a native field clips the glyphs that the trim pushes out of its box.
- The box is a `flex` row as wide as its container (`width: 100%`, `box-sizing: border-box`), with a `0.5em` gap and a text cursor. Icons, `1cap` square, sit in the JSX order, before or after the control. Anything else, such as a clear button, goes in the box as a child.
- A click on the box focuses the control, unless the click lands on the control, a button, a link or a label, or the control is disabled. Passing your own `onClick` to the box replaces this.
- A disabled or non-clickable control gives the box `pointer-events: none` and the default cursor, and dims it to `opacity: 0.5`: style a disabled field through `:has([data-input-control]:disabled)`.

## Example

```tsx
import { Input } from "rib-ui";
import "rib-ui/input.css";

<Input className="field">
  <Input.Icon>
    <SearchIcon />
  </Input.Icon>
  <Input.Control type="search" placeholder="Search" aria-label="Search" />
</Input>;
```
