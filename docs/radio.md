# Radio

A native radio button inside a label, with a dot you draw.

```ts
Radio(props: RadioProps): ReactElement
Radio.Control(props: RadioControlProps): ReactElement
Radio.Indicator(props: RadioIndicatorProps): ReactElement
```

| Prop        | Type           | Required | Default |                                                                    |
| ----------- | -------------- | -------- | ------- | ------------------------------------------------------------------ |
| `render`    | `ReactElement` |          |         | the element to render in place of the `<label>`                    |
| `clickable` | `boolean`      |          | `true`  | `false` makes it non-interactive and takes it out of the tab order |

Every other prop of `<label>` is passed on. Types: `RadioProps`, `RadioControlProps`, `RadioIndicatorProps`.

## Parts

### Radio.Control

The native `<input type="radio">`, with `data-radio-control`. `name`, `value`, `checked`, `defaultChecked`, `onChange` and `disabled` are the native ones: the radios of a group share a `name`.

| Prop        | Type           | Required | Default |                                                                    |
| ----------- | -------------- | -------- | ------- | ------------------------------------------------------------------ |
| `render`    | `ReactElement` |          |         | the element to render in place of the `<input>`                    |
| `clickable` | `boolean`      |          | `true`  | `false` makes it non-interactive and takes it out of the tab order |

### Radio.Indicator

A `<span>` with `aria-hidden` and `data-radio-indicator`: the dot you draw. Its children show only when the control is checked.

| Prop        | Type           | Required | Default |                                                                    |
| ----------- | -------------- | -------- | ------- | ------------------------------------------------------------------ |
| `render`    | `ReactElement` |          |         | the element to render in place of the `<span>`                     |
| `clickable` | `boolean`      |          | `true`  | `false` makes it non-interactive and takes it out of the tab order |

## Behavior

- The root carries `data-radio`. Import `rib-ui/radio.css`.
- Inside the root the control is visually hidden but still focusable: style the indicator through `:has()` on the root, such as `:has([data-radio-control]:checked)`, `:has([data-radio-control]:focus-visible)` and `:has([data-radio-control]:disabled)`.
- `Radio.Control` used alone is a plain visible input.
- The CSS makes the root an `inline-flex` row with a `0.5em` gap and no text selection. A disabled or non-clickable control gives the root `pointer-events: none`.
- The bare look, all in `currentColor`: the indicator is a `1em` circle with a `1px` border and a `0.25em` padding, its `svg` filling it. It gets a `1px` ring while the control has `:focus-visible`, and a disabled control dims the root to `opacity: 0.5`.

## Example

```tsx
import { Radio } from "rib-ui";
import "rib-ui/radio.css";

<Radio className="radio">
  <Radio.Control name="size" value="small" defaultChecked />
  <Radio.Indicator>
    <DotIcon />
  </Radio.Indicator>
  Small
</Radio>;
```
