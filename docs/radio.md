# Radio

A native radio button inside a label, with a dot you draw.

```ts
Radio(props: RadioProps): ReactElement
Radio.Control(props: RadioControlProps): ReactElement
Radio.Indicator(props: RadioIndicatorProps): ReactElement
```

| Prop     | Type           | Required | Default |                                                 |
| -------- | -------------- | -------- | ------- | ----------------------------------------------- |
| `render` | `ReactElement` |          |         | the element to render in place of the `<label>` |

Every other prop of `<label>` is passed on. Types: `RadioProps`, `RadioControlProps`, `RadioIndicatorProps`.

## Parts

### Radio.Control

The native `<input type="radio">`, with `data-control`. `name`, `value`, `checked`, `defaultChecked`, `onChange` and `disabled` are the native ones: the radios of a group share a `name`.

| Prop        | Type           | Required | Default |                                                                    |
| ----------- | -------------- | -------- | ------- | ------------------------------------------------------------------ |
| `render`    | `ReactElement` |          |         | the element to render in place of the `<input>`                    |
| `clickable` | `boolean`      |          | `true`  | `false` makes it non-interactive and takes it out of the tab order |

### Radio.Indicator

A `<span>` with `aria-hidden` and `data-indicator`: the dot you draw. Its children show only when the control is checked.

| Prop     | Type           | Required | Default |                                                |
| -------- | -------------- | -------- | ------- | ---------------------------------------------- |
| `render` | `ReactElement` |          |         | the element to render in place of the `<span>` |

## Behavior

- The root carries `data-rib="radio"`. Import `rib-ui/radio.css`.
- Inside the root the control is visually hidden but still focusable: style the indicator through `:has()` on the root, such as `:has([data-control]:checked)`, `:has([data-control]:focus-visible)` and `:has([data-control]:disabled)`.
- `Radio.Control` used alone is a plain visible input.
- The CSS makes the root an `inline-flex` row with a `0.5em` gap and no text selection. A disabled or non-clickable control gives the root `pointer-events: none`.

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
