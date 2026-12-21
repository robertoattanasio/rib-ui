# Toggle

A switch: a native checkbox with `role="switch"` inside a label, with a track and a thumb you draw.

```ts
Toggle(props: ToggleProps): ReactElement
Toggle.Control(props: ToggleControlProps): ReactElement
Toggle.Track(props: ToggleTrackProps): ReactElement
Toggle.Thumb(props: ToggleThumbProps): ReactElement
```

| Prop        | Type           | Required | Default |                                                                    |
| ----------- | -------------- | -------- | ------- | ------------------------------------------------------------------ |
| `render`    | `ReactElement` |          |         | the element to render in place of the `<label>`                    |
| `clickable` | `boolean`      |          | `true`  | `false` makes it non-interactive and takes it out of the tab order |

Every other prop of `<label>` is passed on. Types: `ToggleProps`, `ToggleControlProps`, `ToggleTrackProps`, `ToggleThumbProps`.

## Parts

### Toggle.Control

An `<input type="checkbox" role="switch">`, with `data-toggle-control`. `checked`, `defaultChecked`, `onChange` and `disabled` are the native ones.

| Prop        | Type           | Required | Default |                                                                    |
| ----------- | -------------- | -------- | ------- | ------------------------------------------------------------------ |
| `render`    | `ReactElement` |          |         | the element to render in place of the `<input>`                    |
| `clickable` | `boolean`      |          | `true`  | `false` makes it non-interactive and takes it out of the tab order |

### Toggle.Track

A `<span>` with `aria-hidden` and `data-toggle-track`, which holds the thumb.

| Prop        | Type           | Required | Default |                                                                    |
| ----------- | -------------- | -------- | ------- | ------------------------------------------------------------------ |
| `render`    | `ReactElement` |          |         | the element to render in place of the `<span>`                     |
| `clickable` | `boolean`      |          | `true`  | `false` makes it non-interactive and takes it out of the tab order |

### Toggle.Thumb

A `<span>` with `data-toggle-thumb`, which moves to the end of the track when checked.

| Prop        | Type           | Required | Default |                                                                    |
| ----------- | -------------- | -------- | ------- | ------------------------------------------------------------------ |
| `render`    | `ReactElement` |          |         | the element to render in place of the `<span>`                     |
| `clickable` | `boolean`      |          | `true`  | `false` makes it non-interactive and takes it out of the tab order |

## Behavior

- The root carries `data-toggle`. Import `rib-ui/toggle.css`.
- The same rules as [Checkbox](./checkbox.md): inside the root the control is visually hidden but focusable, alone it is a plain visible input, and the parts are styled through `:has()` on the root.
- The thumb moves with `translate`, by the inner width of the track minus its own: the track is a size container (`container-type: inline-size`) and the checked thumb sits at `calc(100cqi - 100%)`, mirrored in right-to-left. As a container, the track takes no width from its content: the bare look gives it one, and yours replaces it.
- The move is wired as a transition of `translate` with duration `0s`: set `transition-duration` on `Toggle.Thumb` to animate it.
- A disabled or non-clickable control gives the root `pointer-events: none`.
- The bare look, all in `currentColor`: the track is `2em` by `1em`, round, with a `1px` border and a `0.125em` padding; the thumb is a filled circle as tall as the inside of the track. The track gets a `1px` ring while the control has `:focus-visible`, and a disabled control dims the root to `opacity: 0.5`.

## Example

```tsx
import { Toggle } from "rib-ui";
import "rib-ui/toggle.css";

<Toggle className="toggle">
  <Toggle.Control checked={isOn} onChange={(event) => setIsOn(event.target.checked)} />
  <Toggle.Track className="toggle-track">
    <Toggle.Thumb className="toggle-thumb" />
  </Toggle.Track>
  Notifications
</Toggle>;
```
