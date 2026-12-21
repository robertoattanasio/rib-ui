# Slider

A native range input that tells CSS where its value sits.

```ts
Slider(props: SliderProps): ReactElement
```

| Prop        | Type               | Required | Default |                                                                    |
| ----------- | ------------------ | -------- | ------- | ------------------------------------------------------------------ |
| `render`    | `ReactElement`     |          |         | the element to render in place of the `<input type="range">`       |
| `clickable` | `boolean`          |          | `true`  | `false` makes it non-interactive and takes it out of the tab order |
| `min`       | `number \| string` |          | `0`     | the native `min`                                                   |
| `max`       | `number \| string` |          | `100`   | the native `max`                                                   |

`value`, `defaultValue`, `step`, `onChange`, `disabled` and every other prop of `<input>` are the native ones. Type: `SliderProps`.

## Behavior

- An `<input type="range">` with `data-slider`. Import `rib-ui/slider.css`.
- `--rib-slider-value` is the value as a percentage of the range, clamped between `0%` and `100%`. A `max` not above `min`, or a `NaN` value, gives `0%`. It is written as inline style at render, from `value` or `defaultValue`, so it is right before hydration, and again on every `input` event. With neither, it starts at the middle, as the native range does.
- CSS can't read `value`: this property is what draws a filled track, such as `background: linear-gradient(to right, fill var(--rib-slider-value), track 0)`.
- Your `onInput` runs after the library's, and a `style` you pass is merged with the property.
- The CSS sets a pointer cursor, no text selection and `touch-action: pan-y`. A disabled or non-clickable slider gets `pointer-events: none`.
- The native look is off (`appearance: none`), and the bare look draws it in `currentColor`: as wide as its container and `1em` tall, a `0.25em` track filled up to `--rib-slider-value` and at 30% after it, mirrored in right-to-left (`::-moz-range-progress` in Firefox), a round `1em` thumb with a `1px` ring on `:focus-visible`, and `opacity: 0.5` when disabled.

## Example

```tsx
import { Slider } from "rib-ui";
import "rib-ui/slider.css";

<Slider
  className="slider"
  value={volume}
  onChange={(event) => setVolume(event.target.valueAsNumber)}
  aria-label="Volume"
/>;
```
