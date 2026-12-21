# Progress

A progress bar whose fill is a CSS custom property the library writes.

```ts
Progress(props: ProgressProps): ReactElement
Progress.Indicator(props: ProgressIndicatorProps): ReactElement
```

| Prop        | Type           | Required | Default |                                                                      |
| ----------- | -------------- | -------- | ------- | -------------------------------------------------------------------- |
| `render`    | `ReactElement` |          |         | the element to render in place of the `<div>`                        |
| `clickable` | `boolean`      |          | `true`  | `false` makes it non-interactive and takes it out of the tab order   |
| `value`     | `number`       |          |         | the progress, from `0` to `max`; without it the bar is indeterminate |
| `max`       | `number`       |          | `100`   | the value of a full bar                                              |

Every other prop of `<div>` is passed on. Types: `ProgressProps`, `ProgressIndicatorProps`.

## Parts

### Progress.Indicator

A `<div>` with `data-progress-indicator`: the fill.

| Prop        | Type           | Required | Default |                                                                    |
| ----------- | -------------- | -------- | ------- | ------------------------------------------------------------------ |
| `render`    | `ReactElement` |          |         | the element to render in place of the `<div>`                      |
| `clickable` | `boolean`      |          | `true`  | `false` makes it non-interactive and takes it out of the tab order |

## Behavior

- The root is a `<div>` with `role="progressbar"`, `data-progress`, `aria-valuemin="0"`, `aria-valuemax` set to `max` and `aria-valuenow` set to `value`: give it an `aria-label`. Import `rib-ui/progress.css`.
- Without `value` it is indeterminate: no `aria-valuenow`, `data-progress-indeterminate` on the root for you to animate, and `--rib-progress-value` at `0%`.
- `--rib-progress-value` is the value as a percentage of `max`, clamped between `0%` and `100%`, written as inline style at render so it is right before hydration. A `max` of `0` or less, or a `NaN` value, gives `0%`. A `style` you pass is merged with it.
- `Progress.Indicator`, a direct child of the root, is as wide as `--rib-progress-value` and as tall as the root, which clips it. The bare look draws the root `0.25em` tall in `currentColor` at 30% and the indicator in `currentColor`; the rest is yours.
- It isn't the native `<progress>`, whose parts can be styled only through engine-specific pseudo-elements.

## Example

```tsx
import { Progress } from "rib-ui";
import "rib-ui/progress.css";

<Progress className="progress" value={uploaded} max={total} aria-label="Upload">
  <Progress.Indicator className="progress-fill" />
</Progress>;
```
