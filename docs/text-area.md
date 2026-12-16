# TextArea

A multi-line field: a box that holds a native `<textarea>` that grows with its content.

```ts
TextArea(props: TextAreaProps): ReactElement
TextArea.Control(props: TextAreaControlProps): ReactElement
```

| Prop        | Type           | Required | Default |                                                                    |
| ----------- | -------------- | -------- | ------- | ------------------------------------------------------------------ |
| `render`    | `ReactElement` |          |         | the element to render in place of the `<div>`                      |
| `clickable` | `boolean`      |          | `true`  | `false` makes it non-interactive and takes it out of the tab order |

Every other prop of `<div>` is passed on. Types: `TextAreaProps`, `TextAreaControlProps`.

## Parts

### TextArea.Control

The native `<textarea>`, with `data-text-area-control`. `value`, `onChange`, `placeholder`, `disabled` and the rest are the native ones.

| Prop        | Type           | Required | Default |                                                                    |
| ----------- | -------------- | -------- | ------- | ------------------------------------------------------------------ |
| `render`    | `ReactElement` |          |         | the element to render in place of the `<textarea>`                 |
| `clickable` | `boolean`      |          | `true`  | `false` makes it non-interactive and takes it out of the tab order |

## Behavior

- The root carries `data-text-area`. Import `rib-ui/text-area.css`.
- The box is the field: give it the border, the padding and the focus ring, through `:has([data-text-area-control]:focus-visible)`. Inside it the control is bare: no margin, border, padding, background or outline, and it inherits the colour and the font.
- The box is an `inline-flex` row that stretches the control to its height, with a text cursor.
- The control grows with its content (`field-sizing: content`): set a `min-height` for the starting size, `rows` doesn't apply. `resize` is yours.
- A click on the box focuses the control, unless the click lands on the control, a button, a link or a label, or the control is disabled. Passing your own `onClick` to the box replaces this.
- A disabled or non-clickable control gives the box `pointer-events: none` and the default cursor: style a disabled field through `:has([data-text-area-control]:disabled)`.

## Example

```tsx
import { TextArea } from "rib-ui";
import "rib-ui/text-area.css";

<TextArea className="field">
  <TextArea.Control placeholder="Your message" aria-label="Message" />
</TextArea>;
```
